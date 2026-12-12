'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

type MeshEntry = {
    name: string
    mesh: THREE.Mesh
}

const ATLAS_URL = '/textures/bmw-exterior-atlas.png'
const MODEL_URL = '/models/scene.glb'

export default function UVAtlasInspector() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    const [meshes, setMeshes] = useState<MeshEntry[]>([])
    const [selectedName, setSelectedName] = useState('')
    const [atlas, setAtlas] = useState<HTMLImageElement | null>(null)
    const [error, setError] = useState('')

    // Load original atlas.
    useEffect(() => {
        const image = new Image()

        image.onload = () => setAtlas(image)
        image.onerror = () => {
            setError(`Could not load texture: ${ATLAS_URL}`)
        }

        image.src = ATLAS_URL
    }, [])

    // Load GLB independently of the R3F Canvas.
    useEffect(() => {
        const loader = new GLTFLoader()

        loader.load(
            MODEL_URL,
            (gltf) => {
                const entries: MeshEntry[] = []

                gltf.scene.traverse((object) => {
                    if (!(object instanceof THREE.Mesh)) return

                    if (!object.geometry.getAttribute('uv')) return

                    entries.push({
                        name: object.name,
                        mesh: object,
                    })
                })

                entries.sort((a, b) =>
                    a.name.localeCompare(b.name)
                )

                setMeshes(entries)

                const firstBody = entries.find((entry) =>
                    entry.name.includes('DOOR_LEFT_mm_ext')
                )

                setSelectedName(
                    firstBody?.name || entries[0]?.name || ''
                )
            },
            undefined,
            () => setError('Could not load the BMW GLB model.')
        )
    }, [])

    const selectedMesh = useMemo(
        () => meshes.find((entry) => entry.name === selectedName)?.mesh,
        [meshes, selectedName]
    )

    // Draw atlas and selected mesh UV triangles.
    useEffect(() => {
        const canvas = canvasRef.current

        if (!canvas || !atlas || !selectedMesh) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const width = atlas.naturalWidth
        const height = atlas.naturalHeight

        canvas.width = width
        canvas.height = height

        ctx.clearRect(0, 0, width, height)
        ctx.drawImage(atlas, 0, 0, width, height)

        const uv = selectedMesh.geometry.getAttribute('uv')
        const index = selectedMesh.geometry.index

        if (!uv) return

        const triangleCount = index
            ? index.count / 3
            : uv.count / 3

        // Group triangles into connected UV islands
        const getIdx = (k: number) => (index ? index.getX(k) : k)
        const vKey = (vi: number) =>
            `${uv.getX(vi).toFixed(4)},${uv.getY(vi).toFixed(4)}`
        const adj = new Map<string, number[]>()
        const tris: [number, number, number][] = []

        for (let t = 0; t < triangleCount; t++) {
            const a = getIdx(t * 3)
            const b = getIdx(t * 3 + 1)
            const c = getIdx(t * 3 + 2)
            tris.push([a, b, c])
            for (const id of [a, b, c]) {
                const k = vKey(id)
                let list = adj.get(k)
                if (!list) {
                    list = []
                    adj.set(k, list)
                }
                list.push(t)
            }
        }

        const visited = new Uint8Array(triangleCount)
        const islands: {
            id: number
            area: number
            cx: number
            cy: number
            tris: number[]
        }[] = []

        for (let t = 0; t < triangleCount; t++) {
            if (visited[t]) continue
            const q = [t]
            visited[t] = 1
            let area = 0
            let wx = 0
            let wy = 0
            const islandTris: number[] = []

            while (q.length > 0) {
                const cur = q.pop()!
                islandTris.push(cur)
                const [a, b, c] = tris[cur]
                const ax = uv.getX(a) * width
                const ay = (1 - uv.getY(a)) * height
                const bx = uv.getX(b) * width
                const by = (1 - uv.getY(b)) * height
                const cx = uv.getX(c) * width
                const cy = (1 - uv.getY(c)) * height

                const triArea =
                    0.5 * Math.abs((bx - ax) * (cy - ay) - (cx - ax) * (by - ay))
                area += triArea
                wx += triArea * ((ax + bx + cx) / 3)
                wy += triArea * ((ay + by + cy) / 3)

                for (const id of [a, b, c]) {
                    for (const nb of adj.get(vKey(id)) || []) {
                        if (!visited[nb]) {
                            visited[nb] = 1
                            q.push(nb)
                        }
                    }
                }
            }

            islands.push({
                id: islands.length,
                area,
                cx: area > 0 ? wx / area : uv.getX(tris[islandTris[0]][0]) * width,
                cy: area > 0 ? wy / area : (1 - uv.getY(tris[islandTris[0]][0])) * height,
                tris: islandTris,
            })
        }

        islands.sort((a, b) => b.area - a.area)
        const palette = ['#00ffb4', '#ff3b6b', '#ffd400', '#38bdf8', '#c084fc']

        islands.forEach((island, idx) => {
            const col = palette[idx % palette.length]
            ctx.fillStyle = idx === 0 ? 'rgba(0, 255, 180, 0.45)' : `${col}55`
            ctx.strokeStyle = col
            ctx.lineWidth = idx === 0 ? Math.max(3, width / 250) : 1.5

            for (const t of island.tris) {
                const [a, b, c] = tris[t]
                ctx.beginPath()
                ctx.moveTo(uv.getX(a) * width, (1 - uv.getY(a)) * height)
                ctx.lineTo(uv.getX(b) * width, (1 - uv.getY(b)) * height)
                ctx.lineTo(uv.getX(c) * width, (1 - uv.getY(c)) * height)
                ctx.closePath()
                ctx.fill()
                ctx.stroke()
            }

            // Label each island
            ctx.fillStyle = '#ffffff'
            ctx.font = `bold ${Math.max(14, width / 50)}px monospace`
            ctx.fillText(`#${island.id}`, island.cx + 8, island.cy - 8)
        })

        // Draw visible crosshair (+) at the selected branding island center
        if (islands[0]) {
            const { cx, cy } = islands[0]
            ctx.strokeStyle = '#ff1744'
            ctx.lineWidth = Math.max(3, width / 220)
            const arm = Math.max(18, width / 40)
            ctx.beginPath()
            ctx.moveTo(cx - arm, cy)
            ctx.lineTo(cx + arm, cy)
            ctx.moveTo(cx, cy - arm)
            ctx.lineTo(cx, cy + arm)
            ctx.stroke()
        }
    }, [atlas, selectedMesh])

    return (
        <div className="min-h-screen bg-[#090b12] p-6 text-white">

            <div className="mx-auto max-w-7xl">

                <div className="mb-6">
                    <p className="text-sm uppercase tracking-[0.3em] text-red-400">
                        Innovance 5.0
                    </p>

                    <h1 className="mt-2 text-3xl font-bold">
                        BMW UV Atlas Inspector
                    </h1>

                    <p className="mt-2 text-sm text-gray-400">
                        Select a mesh to inspect its UV coordinates
                        on the original BMW texture.
                    </p>
                </div>

                <div className="mb-5 rounded-xl border border-white/10 bg-white/5 p-4">

                    <label
                        htmlFor="bmw-mesh-select"
                        className="mb-2 block text-sm text-gray-300"
                    >
                        Select BMW mesh
                    </label>

                    <select
                        id="bmw-mesh-select"
                        value={selectedName}
                        onChange={(event) =>
                            setSelectedName(event.target.value)
                        }
                        className="w-full rounded-lg border border-white/10 bg-[#151925] p-3 text-white"
                    >
                        {meshes.map((entry) => (
                            <option
                                key={entry.name}
                                value={entry.name}
                            >
                                {entry.name}
                            </option>
                        ))}
                    </select>

                    <p className="mt-3 break-all text-xs text-gray-400">
                        {selectedName || 'Loading mesh...'}
                    </p>

                    <p className="mt-2 text-xs text-gray-500">
                        {meshes.length} UV-enabled meshes detected
                    </p>
                </div>

                {error && (
                    <div className="mb-4 rounded-lg bg-red-500/10 p-4 text-red-300">
                        {error}
                    </div>
                )}

                <div className="overflow-auto rounded-xl border border-white/10 bg-[#11141d] p-3">
                    {atlas ? (
                        <canvas
                            ref={canvasRef}
                            className="mx-auto block h-auto max-w-full"
                        />
                    ) : (
                        <div className="p-10 text-center text-gray-400">
                            Loading BMW texture atlas...
                        </div>
                    )}
                </div>

                <div className="mt-4 flex items-center gap-3 text-sm text-gray-400">
                    <span className="h-3 w-3 rounded-sm bg-red-500" />
                    Selected mesh UV triangles
                </div>

            </div>
        </div>
    )
}