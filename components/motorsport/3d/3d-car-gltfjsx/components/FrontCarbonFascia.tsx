'use client'

import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

interface FrontCarbonShieldsProps {
  frontBumperRef: React.RefObject<THREE.Mesh | null>
  frontBumperMiscRef: React.RefObject<THREE.Mesh | null>
}

function createCarbonTwillMaps() {
  const size = 256
  const colorCanvas = document.createElement('canvas')
  colorCanvas.width = size
  colorCanvas.height = size
  const cCtx = colorCanvas.getContext('2d')!

  const bumpCanvas = document.createElement('canvas')
  bumpCanvas.width = size
  bumpCanvas.height = size
  const bCtx = bumpCanvas.getContext('2d')!

  const cell = 16 // 2x2 twill unit block

  for (let y = 0; y < size; y += cell) {
    for (let x = 0; x < size; x += cell) {
      const ix = Math.trunc(x / cell)
      const iy = Math.trunc(y / cell)
      const phase = (ix + iy) % 4
      const isWarp = phase < 2

      const grad = isWarp
        ? cCtx.createLinearGradient(x, y, x + cell, y)
        : cCtx.createLinearGradient(x, y, x, y + cell)

      if (isWarp) {
        grad.addColorStop(0, '#090b0f')
        grad.addColorStop(0.5, '#2b3240')
        grad.addColorStop(1, '#0b0e13')
      } else {
        grad.addColorStop(0, '#080a0d')
        grad.addColorStop(0.5, '#191f29')
        grad.addColorStop(1, '#080a0d')
      }
      cCtx.fillStyle = grad
      cCtx.fillRect(x, y, cell, cell)

      const bGrad = isWarp
        ? bCtx.createLinearGradient(x, y, x + cell, y)
        : bCtx.createLinearGradient(x, y, x, y + cell)
      bGrad.addColorStop(0, '#383838')
      bGrad.addColorStop(0.5, isWarp ? '#d8d8d8' : '#a8a8a8')
      bGrad.addColorStop(1, '#383838')
      bCtx.fillStyle = bGrad
      bCtx.fillRect(x, y, cell, cell)
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.wrapS = THREE.RepeatWrapping
  map.wrapT = THREE.RepeatWrapping
  map.repeat.set(8, 8)
  map.anisotropy = 8
  map.needsUpdate = true

  const bumpMap = new THREE.CanvasTexture(bumpCanvas)
  bumpMap.wrapS = THREE.RepeatWrapping
  bumpMap.wrapT = THREE.RepeatWrapping
  bumpMap.repeat.set(8, 8)
  bumpMap.anisotropy = 8
  bumpMap.needsUpdate = true

  return { map, bumpMap }
}

function buildKidneyShieldGeometry(
  side: 'left' | 'right',
  targets: THREE.Mesh[]
): THREE.BufferGeometry | null {
  if (!targets.length) return null
  targets.forEach((m) => m.updateMatrixWorld(true))

  const sign = side === 'left' ? -1 : 1
  const xMin = side === 'left' ? -0.56 : 0.03
  const xMax = side === 'left' ? -0.03 : 0.56
  const yMin = 0.155
  const yMax = 0.375
  const cols = 42
  const rows = 20

  const rc = new THREE.Raycaster()
  const dir = new THREE.Vector3(0, 0, 1)

  const openGrid: boolean[][] = []
  const zGrid: number[][] = []

  for (let r = 0; r <= rows; r++) {
    const y = yMin + (yMax - yMin) * (r / rows)
    const openRow: boolean[] = []
    const zRow: number[] = []

    for (let c = 0; c <= cols; c++) {
      const x = xMin + (xMax - xMin) * (c / cols)
      rc.set(new THREE.Vector3(x, y, -3.5), dir)
      const hit = rc.intersectObjects(targets, false)[0]
      const isOpen = !hit || hit.point.z > -2.18
      openRow.push(isOpen)

      // Smoothly follow BMW nose sweep from center (-2.38) toward outer flank (-2.23)
      const absX = Math.abs(x)
      const baseNoseZ = -2.385 + absX * absX * 0.44 + (y - 0.16) * 0.08
      const recessedZ = baseNoseZ + 0.022

      // Tuck behind painted bumper frame at perimeter so there is zero z-fighting or overhang
      const finalZ =
        hit && hit.point.z <= -2.18
          ? Math.max(recessedZ, hit.point.z + 0.012)
          : recessedZ

      zRow.push(finalZ)
    }

    openGrid.push(openRow)
    zGrid.push(zRow)
  }

  // Dilate open mask by 1 cell so shield edges tuck cleanly behind the bumper surround
  const keepCell: boolean[][] = []
  for (let r = 0; r < rows; r++) {
    const rowKeep: boolean[] = []
    for (let c = 0; c < cols; c++) {
      let hasOpen = false
      for (let dr = -1; dr <= 1 && !hasOpen; dr++) {
        for (let dc = -1; dc <= 1 && !hasOpen; dc++) {
          const rr = r + dr
          const cc = c + dc
          if (rr >= 0 && rr <= rows && cc >= 0 && cc <= cols && openGrid[rr][cc]) {
            hasOpen = true
          }
        }
      }
      rowKeep.push(hasOpen)
    }
    keepCell.push(rowKeep)
  }

  const positions: number[] = []
  const uvs: number[] = []
  const indices: number[] = []
  const vertIndex = new Map<string, number>()

  const getVert = (r: number, c: number) => {
    const key = `${r}_${c}`
    const existing = vertIndex.get(key)
    if (existing !== undefined) return existing

    const x = xMin + (xMax - xMin) * (c / cols)
    const y = yMin + (yMax - yMin) * (r / rows)
    const z = zGrid[r][c]

    const idx = positions.length / 3
    positions.push(x, y, z)
    uvs.push((x * sign + 0.6) * 1.8, y * 1.8)
    vertIndex.set(key, idx)
    return idx
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!keepCell[r][c]) continue
      const a = getVert(r, c)
      const b = getVert(r, c + 1)
      const d = getVert(r + 1, c)
      const e = getVert(r + 1, c + 1)
      // Outward normal facing -Z (front of car)
      indices.push(a, d, b, b, d, e)
    }
  }

  if (indices.length === 0) return null

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

export default function FrontCarbonShields({
  frontBumperRef,
  frontBumperMiscRef,
}: FrontCarbonShieldsProps) {
  const groupRef = useRef<THREE.Group>(null)
  const { map, bumpMap } = useMemo(() => createCarbonTwillMaps(), [])

  const carbonMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map,
        bumpMap,
        bumpScale: 0.0035,
        roughnessMap: bumpMap,
        color: new THREE.Color('#dde2eb'),
        metalness: 0.16,
        roughness: 0.36,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
        envMapIntensity: 1.05,
        side: THREE.DoubleSide,
      }),
    [map, bumpMap]
  )

  useEffect(() => {
    const group = groupRef.current
    if (!group) return

    const targets = [
      frontBumperRef.current,
      frontBumperMiscRef.current,
    ].filter((m): m is THREE.Mesh => Boolean(m))

    if (!targets.length) return

    const created: THREE.Mesh[] = []

    for (const side of ['left', 'right'] as const) {
      const geo = buildKidneyShieldGeometry(side, targets)
      if (geo) {
        const mesh = new THREE.Mesh(geo, carbonMaterial)
        mesh.name = `front-carbon-shield-${side}`
        mesh.castShadow = true
        mesh.receiveShadow = true
        group.add(mesh)
        created.push(mesh)
      }
    }

    return () => {
      created.forEach((m) => {
        group.remove(m)
        m.geometry.dispose()
      })
    }
  }, [frontBumperRef, frontBumperMiscRef, carbonMaterial])

  useEffect(() => {
    return () => {
      map.dispose()
      bumpMap.dispose()
      carbonMaterial.dispose()
    }
  }, [map, bumpMap, carbonMaterial])

  return <group ref={groupRef} name="front-carbon-shields" />
}
