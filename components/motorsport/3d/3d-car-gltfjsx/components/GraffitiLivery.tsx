'use client'

import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

// 60% Red, 30% Electric Blue, 10% White cyberpunk motorsport palette
const CRIMSON = '#B80C2C'
const RED = '#E8173F'
const ELECTRIC_BLUE = '#0088FF'
const DEEP_BLUE = '#0B3A82'
const WHITE = '#F4F7FC'

type MeshRecord = Record<string, THREE.Object3D>

interface CanvasImageLike {
  width?: number
  height?: number
  naturalWidth?: number
  naturalHeight?: number
}

function getUVBounds(mesh: THREE.Mesh, size: number) {
  const uv = mesh.geometry.getAttribute('uv')
  if (!uv) return null

  const bounds = {
    minX: Infinity,
    minY: Infinity,
    maxX: -Infinity,
    maxY: -Infinity,
  }

  for (let i = 0; i < uv.count; i++) {
    const x = uv.getX(i) * size
    const y = (1 - uv.getY(i)) * size
    bounds.minX = Math.min(bounds.minX, x)
    bounds.maxX = Math.max(bounds.maxX, x)
    bounds.minY = Math.min(bounds.minY, y)
    bounds.maxY = Math.max(bounds.maxY, y)
  }

  if (!Number.isFinite(bounds.minX) || !Number.isFinite(bounds.minY)) {
    return null
  }

  return {
    x: bounds.minX,
    y: bounds.minY,
    width: bounds.maxX - bounds.minX,
    height: bounds.maxY - bounds.minY,
  }
}

function clipToUVGeometry(
  ctx: CanvasRenderingContext2D,
  mesh: THREE.Mesh,
  size: number
) {
  const uv = mesh.geometry.getAttribute('uv')
  const index = mesh.geometry.index
  if (!uv) return false

  const count = index ? index.count : uv.count
  ctx.beginPath()

  for (let i = 0; i < count; i += 3) {
    const ids = [
      index ? index.getX(i) : i,
      index ? index.getX(i + 1) : i + 1,
      index ? index.getX(i + 2) : i + 2,
    ]
    ctx.moveTo(uv.getX(ids[0]) * size, (1 - uv.getY(ids[0])) * size)
    ctx.lineTo(uv.getX(ids[1]) * size, (1 - uv.getY(ids[1])) * size)
    ctx.lineTo(uv.getX(ids[2]) * size, (1 - uv.getY(ids[2])) * size)
    ctx.closePath()
  }

  ctx.clip()
  return true
}

function seededRandom(seed: number) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

function drawGraffitiStrokes(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  seed: number
) {
  const random = seededRandom(seed)
  ctx.save()

  // 60% Red: Aggressive angular crimson & scarlet graffiti slashes
  ctx.globalAlpha = 0.88
  ctx.fillStyle = CRIMSON
  ctx.beginPath()
  ctx.moveTo(x, y + height * 0.12)
  ctx.lineTo(x + width * 0.56, y)
  ctx.lineTo(x + width * 0.72, y + height * 0.24)
  ctx.lineTo(x + width * 0.14, y + height * 0.52)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = RED
  ctx.globalAlpha = 0.85
  ctx.beginPath()
  ctx.moveTo(x + width * 0.18, y + height * 0.55)
  ctx.lineTo(x + width * 0.82, y + height * 0.28)
  ctx.lineTo(x + width * 0.94, y + height * 0.44)
  ctx.lineTo(x + width * 0.34, y + height * 0.78)
  ctx.closePath()
  ctx.fill()

  // 30% Electric Blue: Deep & electric blue angular racing graphics
  ctx.globalAlpha = 0.86
  ctx.fillStyle = DEEP_BLUE
  ctx.beginPath()
  ctx.moveTo(x + width * 0.42, y + height * 0.82)
  ctx.lineTo(x + width, y + height * 0.36)
  ctx.lineTo(x + width * 0.96, y + height * 0.76)
  ctx.lineTo(x + width * 0.55, y + height)
  ctx.closePath()
  ctx.fill()

  ctx.strokeStyle = ELECTRIC_BLUE
  ctx.lineWidth = Math.max(3, height * 0.032)
  ctx.beginPath()
  ctx.moveTo(x + width * 0.08, y + height * 0.68)
  ctx.lineTo(x + width * 0.88, y + height * 0.24)
  ctx.stroke()

  // 10% White: Crisp racing stripes & diagonal speed strokes
  ctx.globalAlpha = 0.92
  ctx.strokeStyle = WHITE
  ctx.lineWidth = Math.max(2, height * 0.018)
  ctx.beginPath()
  ctx.moveTo(x + width * 0.04, y + height * 0.38)
  ctx.lineTo(x + width * 0.92, y + height * 0.08)
  ctx.stroke()

  for (let i = 0; i < 7; i++) {
    const startX = x + width * random()
    const startY = y + height * random()
    ctx.strokeStyle = i % 3 === 0 ? WHITE : i % 2 === 0 ? RED : ELECTRIC_BLUE
    ctx.lineWidth = Math.max(2, height * (0.014 + random() * 0.02))
    ctx.beginPath()
    ctx.moveTo(startX, startY)
    ctx.lineTo(startX + width * (0.14 + random() * 0.14), startY - height * 0.14)
    ctx.stroke()
  }

  for (let i = 0; i < 45; i++) {
    const px = x + width * random()
    const py = y + height * random()
    const radius = 1.5 + random() * Math.max(2.5, height * 0.022)
    ctx.globalAlpha = 0.4 + random() * 0.5
    ctx.fillStyle =
      i % 5 === 0 ? WHITE : i % 3 === 0 ? ELECTRIC_BLUE : RED
    ctx.beginPath()
    ctx.arc(px, py, radius, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.restore()
}

function createLiveryTexture(
  originalTexture: THREE.Texture | null,
  baseColor: THREE.Color,
  nodes: MeshRecord
) {
  const img = (originalTexture?.image ?? null) as CanvasImageLike | null
  const width = img?.width || img?.naturalWidth || 1024
  const height = img?.height || img?.naturalHeight || 1024

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Could not create graffiti texture canvas')
  }

  // Preserve original BMW base texture
  if (originalTexture && img) {
    ctx.drawImage(img as CanvasImageSource, 0, 0, width, height)
  } else {
    ctx.fillStyle = `#${baseColor.getHexString()}`
    ctx.fillRect(0, 0, width, height)
  }

  const exteriorMeshes = Object.entries(nodes).filter(([name, node]) => {
    return (
      name.includes('_mm_ext_') &&
      !name.includes('MIRROR') &&
      (name.includes('BODY') ||
        name.includes('DOOR') ||
        name.includes('BOOT') ||
        name.includes('FRONTBUMPER') ||
        name.includes('REARBUMPER')) &&
      (node as THREE.Mesh).isMesh
    )
  })

  exteriorMeshes.forEach(([, node], index) => {
    const mesh = node as THREE.Mesh
    const bounds = getUVBounds(mesh, width)
    if (!bounds) return

    const { x, y, width: w, height: h } = bounds
    if (w < 4 || h < 4) return

    ctx.save()
    if (!clipToUVGeometry(ctx, mesh, width)) {
      ctx.restore()
      return
    }
    drawGraffitiStrokes(ctx, x, y, w, h, index + 100)
    ctx.restore()
  })

  const texture = originalTexture
    ? originalTexture.clone()
    : new THREE.CanvasTexture(canvas)

  texture.image = canvas
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true

  return texture
}

export function useGraffitiLivery(
  originalMaterial: THREE.MeshPhysicalMaterial,
  nodes: MeshRecord
) {
  const material = useMemo(() => {
    const mat = originalMaterial.clone()

    mat.color.multiplyScalar(0.78)

    mat.map = createLiveryTexture(
      originalMaterial.map ?? null,
      originalMaterial.color,
      nodes
    )
    mat.needsUpdate = true

    return mat
  }, [originalMaterial, nodes])

  useEffect(() => {
    return () => {
      material.map?.dispose()
      material.dispose()
    }
  }, [material])

  return material
}
