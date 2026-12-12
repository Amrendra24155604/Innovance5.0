'use client'

import { useEffect, useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

export default function TextureInspector() {
    const { materials } = useGLTF('/models/scene.glb') as unknown as {
        materials: Record<string, THREE.MeshStandardMaterial>
    }
    const exported = useRef(false)

    useEffect(() => {
        if (exported.current) return

        const exportTexture = (
            material: THREE.Material,
            filename: string
        ) => {
            const mat = material as THREE.MeshStandardMaterial
            const texture = mat.map

            if (!texture?.image) {
                console.error(`Texture missing: ${filename}`)
                return
            }

            const image = texture.image as CanvasImageSource & {
                width?: number
                height?: number
                naturalWidth?: number
                naturalHeight?: number
            }

            const canvas = document.createElement('canvas')
            canvas.width = image.width || image.naturalWidth || 1
            canvas.height = image.height || image.naturalHeight || 1

            const ctx = canvas.getContext('2d')

            if (!ctx) return

            ctx.drawImage(image, 0, 0)

            const link = document.createElement('a')
            link.download = filename
            link.href = canvas.toDataURL('image/png')
            link.click()

            console.log(`Exported: ${filename}`)
        }

        exported.current = true

        exportTexture(
            materials.Vehicle_Exterior_mm_ext,
            'bmw-exterior-atlas.png'
        )

        exportTexture(
            materials.Vehicle_Exterior_mm_chassis,
            'bmw-chassis-atlas.png'
        )
    }, [materials])

    return null
}
