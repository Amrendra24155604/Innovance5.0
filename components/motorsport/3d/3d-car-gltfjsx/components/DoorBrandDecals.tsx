'use client'

import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { DecalGeometry } from 'three/examples/jsm/geometries/DecalGeometry.js'

interface DoorBrandDecalsProps {
  bodyRef?: React.RefObject<THREE.Mesh | null>
  doorLeftRef: React.RefObject<THREE.Mesh | null>
  doorRightRef: React.RefObject<THREE.Mesh | null>
}

function createDoorBrandTexture(): THREE.CanvasTexture {
  const w = 1024
  const h = 320
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!

  ctx.clearRect(0, 0, w, h)

  ctx.save()
  ctx.translate(w / 2, h / 2)
  ctx.transform(1, 0, -0.2, 1, 0, 0)
  ctx.textBaseline = 'middle'
  ctx.lineJoin = 'round'

  // Upper sub-brand: IOT LABS spanning ~80% of panel width
  const subText = 'IOT LABS'
  ctx.font = '900 40px "Arial Black", Impact, sans-serif'
  const subChars = Array.from(subText)
  const charWidths = subChars.map((ch) => ctx.measureText(ch).width)
  const rawSubCharSum = charWidths.reduce((a, b) => a + b, 0)
  const targetSubW = w * 0.8
  const letterGap = Math.max(12, (targetSubW - rawSubCharSum) / (subChars.length - 1))
  const totalSubW = rawSubCharSum + letterGap * (subChars.length - 1)

  // Restrained red & electric-blue edge accents flanking IOT LABS
  ctx.fillStyle = '#e8173f'
  ctx.fillRect(-486, -88, 486 - totalSubW / 2 - 18, 6)
  ctx.fillStyle = '#00a2ff'
  ctx.fillRect(totalSubW / 2 + 18, -88, 486 - totalSubW / 2 - 18, 6)

  ctx.textAlign = 'left'
  ctx.lineWidth = 9
  ctx.strokeStyle = '#050811'
  ctx.fillStyle = '#f8fafc'
  let cursorX = -totalSubW / 2
  subChars.forEach((ch, idx) => {
    const isRedAccent = ch === 'I' || ch === 'O' || ch === 'T'
    ctx.strokeText(ch, cursorX, -86)
    ctx.fillStyle = isRedAccent ? '#ffffff' : '#e2e8f0'
    ctx.fillText(ch, cursorX, -86)
    cursorX += charWidths[idx] + letterGap
  })

  // Small crimson-red accent bar under IOT of IOT LABS
  ctx.fillStyle = '#e8173f'
  ctx.fillRect(-totalSubW / 2, -62, 118, 4)

  // Main single-line branding: INNOVANCE 5.0 spanning ~95% of panel width
  const mainLeft = 'INNOVANCE'
  const mainRight = '5.0'
  ctx.font = 'italic 900 132px "Arial Black", Impact, sans-serif'
  const leftW = ctx.measureText(mainLeft).width
  const spaceW = 26
  const rightW = ctx.measureText(mainRight).width
  const rawTotalW = leftW + spaceW + rightW
  const targetW = w * 0.945
  const fitScaleX = targetW / rawTotalW

  ctx.save()
  ctx.translate(0, 14)
  ctx.scale(fitScaleX, 1.1)

  ctx.shadowColor = 'rgba(5, 8, 17, 0.92)'
  ctx.shadowBlur = 10
  ctx.shadowOffsetX = 4
  ctx.shadowOffsetY = 5

  const startX = -rawTotalW / 2
  ctx.textAlign = 'left'
  ctx.lineWidth = 17
  ctx.strokeStyle = '#050811'

  ctx.strokeText(mainLeft, startX, 0)
  ctx.fillStyle = '#ffffff'
  ctx.fillText(mainLeft, startX, 0)

  // Electric-blue 5.0 with crisp white top highlight
  const blueGrad = ctx.createLinearGradient(0, -56, 0, 56)
  blueGrad.addColorStop(0, '#e0f4ff')
  blueGrad.addColorStop(0.32, '#1db5ff')
  blueGrad.addColorStop(1, '#0077e6')

  const rightX = startX + leftW + spaceW
  ctx.strokeText(mainRight, rightX, 0)
  ctx.fillStyle = blueGrad
  ctx.fillText(mainRight, rightX, 0)
  ctx.restore()

  // Thin crimson-red racing underline with electric-blue end accent
  ctx.fillStyle = '#e8173f'
  ctx.fillRect(-486, 102, 760, 6)
  ctx.fillStyle = '#00a2ff'
  ctx.fillRect(284, 102, 202, 6)

  ctx.restore()

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  tex.needsUpdate = true
  return tex
}

function buildDoorDecal(
  mesh: THREE.Mesh,
  side: 'left' | 'right',
  targetY: number,
  targetZ: number,
  decalW: number,
  decalH: number
): THREE.BufferGeometry | null {
  mesh.updateMatrixWorld(true)

  const sign = side === 'left' ? -1 : 1
  const rayOrigin = new THREE.Vector3(sign * 3.0, targetY, targetZ)
  const rayTarget = new THREE.Vector3(0, targetY, targetZ)
  const rayDir = rayTarget.sub(rayOrigin).normalize()

  const raycaster = new THREE.Raycaster(rayOrigin, rayDir)
  const hits = raycaster.intersectObject(mesh, false)
  if (!hits.length) return null

  const hit = hits[0]
  const normal = hit.face
    ? hit.face.normal
      .clone()
      .transformDirection(mesh.matrixWorld)
      .normalize()
    : rayDir.clone().negate().normalize()

  if (normal.dot(rayDir) > 0) {
    normal.negate()
  }

  const pos = hit.point.clone().addScaledVector(normal, 0.003)
  const dummy = new THREE.Object3D()
  dummy.position.copy(pos)
  dummy.up.set(0, 1, 0)
  dummy.lookAt(pos.clone().add(normal))

  return new DecalGeometry(
    mesh,
    pos,
    dummy.rotation,
    new THREE.Vector3(decalW, decalH, 0.35)
  )
}

export default function DoorBrandDecals({
  bodyRef,
  doorLeftRef,
  doorRightRef,
}: DoorBrandDecalsProps) {
  const groupRef = useRef<THREE.Group>(null)
  const brandTexture = useMemo(() => createDoorBrandTexture(), [])
  const decalMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: brandTexture,
        emissiveMap: brandTexture,
        emissive: new THREE.Color('#ffffff'),
        emissiveIntensity: 0.22,
        transparent: true,
        alphaTest: 0.02,
        roughness: 0.28,
        metalness: 0.12,
        side: THREE.DoubleSide,
        depthTest: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -10,
      }),
    [brandTexture]
  )

  useEffect(() => {
    const group = groupRef.current
    if (!group) return

    const created: THREE.Mesh[] = []
    const targetMesh = bodyRef?.current ?? doorLeftRef.current
    const rightMesh = bodyRef?.current ?? doorRightRef.current

    if (targetMesh) {
      const geo = buildDoorDecal(targetMesh, 'left', 0.41, -0.3, 0.9, 0.28)
      if (geo) {
        const m = new THREE.Mesh(geo, decalMaterial)
        m.renderOrder = 5
        group.add(m)
        created.push(m)
      }
    }

    if (rightMesh) {
      const geo = buildDoorDecal(rightMesh, 'right', 0.41, -0.3, 0.9, 0.28)
      if (geo) {
        const m = new THREE.Mesh(geo, decalMaterial)
        m.renderOrder = 5
        group.add(m)
        created.push(m)
      }
    }

    return () => {
      created.forEach((m) => {
        group.remove(m)
        m.geometry.dispose()
      })
    }
  }, [bodyRef, doorLeftRef, doorRightRef, decalMaterial])

  useEffect(() => {
    return () => {
      brandTexture.dispose()
      decalMaterial.dispose()
    }
  }, [brandTexture, decalMaterial])

  return <group ref={groupRef} name="door-brand-decals" />
}





// 'use client'

// import { useEffect, useMemo, useRef } from 'react'
// import * as THREE from 'three'
// import { DecalGeometry } from 'three/examples/jsm/geometries/DecalGeometry.js'

// interface DoorBrandDecalsProps {
//   bodyRef?: React.RefObject<THREE.Mesh | null>
//   doorLeftRef: React.RefObject<THREE.Mesh | null>
//   doorRightRef: React.RefObject<THREE.Mesh | null>
// }

// function createDoorBrandTexture(): THREE.CanvasTexture {
//   const w = 1024
//   const h = 320
//   const canvas = document.createElement('canvas')
//   canvas.width = w
//   canvas.height = h
//   const ctx = canvas.getContext('2d')!

//   ctx.clearRect(0, 0, w, h)

//   ctx.save()
//   ctx.translate(w / 2, h / 2)
//   ctx.transform(1, 0, -0.2, 1, 0, 0)
//   // Subtle motorsport forward slant matching BMW factory sponsor decals
//   ctx.transform(1, 0, -0.14, 1, 0, 0)
//   ctx.textBaseline = 'middle'
//   ctx.lineJoin = 'round'

//   // Upper sub-brand: IOT LABS spanning ~80% of panel width
//   // Upper secondary sponsor line: IOT LABS (clean tracked uppercase, no box/bars)
//   const subText = 'IOT LABS'
//   ctx.font = '900 40px "Arial Black", Impact, sans-serif'
//   ctx.font = '700 32px "Segoe UI", "Helvetica Neue", Arial, sans-serif'
//   const subChars = Array.from(subText)
//   const charWidths = subChars.map((ch) => ctx.measureText(ch).width)
//   const rawSubCharSum = charWidths.reduce((a, b) => a + b, 0)
//   const targetSubW = w * 0.8
//   const letterGap = Math.max(12, (targetSubW - rawSubCharSum) / (subChars.length - 1))
//   const totalSubW = rawSubCharSum + letterGap * (subChars.length - 1)
//   const rawSubSum = charWidths.reduce((a, b) => a + b, 0)
//   const targetSubW = w * 0.56
//   const letterGap = Math.max(10, (targetSubW - rawSubSum) / (subChars.length - 1))
//   const totalSubW = rawSubSum + letterGap * (subChars.length - 1)

//   // Restrained red & electric-blue edge accents flanking IOT LABS
//   ctx.fillStyle = '#e8173f'
//   ctx.fillRect(-486, -88, 486 - totalSubW / 2 - 18, 6)
//   ctx.fillStyle = '#00a2ff'
//   ctx.fillRect(totalSubW / 2 + 18, -88, 486 - totalSubW / 2 - 18, 6)
//   // Compact BMW M-inspired tri-color angled slash left of IOT LABS
//   const slashX = -totalSubW / 2 - 54
//   const slashW = 10
//   const slashH = 26
//   const mColors = ['#1f8fe5', '#0e2d6d', '#d61f2c']
//   mColors.forEach((col, i) => {
//     ctx.fillStyle = col
//     ctx.fillRect(slashX + i * (slashW + 4), -82 - slashH / 2, slashW, slashH)
//   })

//   ctx.textAlign = 'left'
//   ctx.lineWidth = 9
//   ctx.strokeStyle = '#050811'
//   ctx.fillStyle = '#f8fafc'
//   ctx.lineWidth = 4
//   ctx.strokeStyle = 'rgba(10, 14, 22, 0.75)'
//   ctx.fillStyle = '#edf2f7'
//   let cursorX = -totalSubW / 2
//   subChars.forEach((ch, idx) => {
//     const isRedAccent = ch === 'I' || ch === 'O' || ch === 'T'
//     ctx.strokeText(ch, cursorX, -86)
//     ctx.fillStyle = isRedAccent ? '#ffffff' : '#e2e8f0'
//     ctx.fillText(ch, cursorX, -86)
//     ctx.strokeText(ch, cursorX, -82)
//     ctx.fillText(ch, cursorX, -82)
//     cursorX += charWidths[idx] + letterGap
//   })

//   // Small crimson-red accent bar under IOT of IOT LABS
//   ctx.fillStyle = '#e8173f'
//   ctx.fillRect(-totalSubW / 2, -62, 118, 4)

//   // Main single-line branding: INNOVANCE 5.0 spanning ~95% of panel width
//   // Primary single-line sponsor wordmark: INNOVANCE 5.0
//   const mainLeft = 'INNOVANCE'
//   const mainRight = '5.0'
//   ctx.font = 'italic 900 132px "Arial Black", Impact, sans-serif'
//   ctx.font = 'italic 800 110px "Segoe UI", "Helvetica Neue", Arial, sans-serif'
//   const leftW = ctx.measureText(mainLeft).width
//   const spaceW = 26
//   const spaceW = 24
//   const rightW = ctx.measureText(mainRight).width
//   const rawTotalW = leftW + spaceW + rightW
//   const targetW = w * 0.945
//   const targetW = w * 0.86
//   const fitScaleX = targetW / rawTotalW

//   ctx.save()
//   ctx.translate(0, 14)
//   ctx.scale(fitScaleX, 1.1)
//   ctx.translate(0, 10)
//   ctx.scale(fitScaleX, 1.02)

//   ctx.shadowColor = 'rgba(5, 8, 17, 0.92)'
//   ctx.shadowBlur = 10
//   ctx.shadowOffsetX = 4
//   ctx.shadowOffsetY = 5

//   const startX = -rawTotalW / 2
//   ctx.textAlign = 'left'
//   ctx.lineWidth = 17
//   ctx.strokeStyle = '#050811'
//   ctx.lineWidth = 5
//   ctx.strokeStyle = 'rgba(10, 14, 22, 0.75)'

//   ctx.strokeText(mainLeft, startX, 0)
//   ctx.fillStyle = '#ffffff'
//   ctx.fillStyle = '#f2f5f9'
//   ctx.fillText(mainLeft, startX, 0)

//   // Electric-blue 5.0 with crisp white top highlight
//   const blueGrad = ctx.createLinearGradient(0, -56, 0, 56)
//   blueGrad.addColorStop(0, '#e0f4ff')
//   blueGrad.addColorStop(0.32, '#1db5ff')
//   blueGrad.addColorStop(1, '#0077e6')

//   const rightX = startX + leftW + spaceW
//   ctx.strokeText(mainRight, rightX, 0)
//   ctx.fillStyle = blueGrad
//   ctx.fillStyle = '#1f8fe5'
//   ctx.fillText(mainRight, rightX, 0)
//   ctx.restore()

//   // Thin crimson-red racing underline with electric-blue end accent
//   ctx.fillStyle = '#e8173f'
//   ctx.fillRect(-486, 102, 760, 6)
//   ctx.fillStyle = '#00a2ff'
//   ctx.fillRect(284, 102, 202, 6)

//   ctx.restore()

//   const tex = new THREE.CanvasTexture(canvas)
//   tex.colorSpace = THREE.SRGBColorSpace
//   tex.anisotropy = 8
//   tex.needsUpdate = true
//   return tex
// }

// function buildDoorDecal(
//   mesh: THREE.Mesh,
//   side: 'left' | 'right',
//   targetY: number,
//   targetZ: number,
//   decalW: number,
//   decalH: number
// ): THREE.BufferGeometry | null {
//   mesh.updateMatrixWorld(true)

//   const sign = side === 'left' ? -1 : 1
//   const rayOrigin = new THREE.Vector3(sign * 3.0, targetY, targetZ)
//   const rayTarget = new THREE.Vector3(0, targetY, targetZ)
//   const rayDir = rayTarget.sub(rayOrigin).normalize()

//   const raycaster = new THREE.Raycaster(rayOrigin, rayDir)
//   const hits = raycaster.intersectObject(mesh, false)
//   if (!hits.length) return null

//   const hit = hits[0]
//   const normal = hit.face
//     ? hit.face.normal
//         .clone()
//         .transformDirection(mesh.matrixWorld)
//         .normalize()
//     : rayDir.clone().negate().normalize()

//   if (normal.dot(rayDir) > 0) {
//     normal.negate()
//   }

//   const pos = hit.point.clone().addScaledVector(normal, 0.003)
//   const dummy = new THREE.Object3D()
//   dummy.position.copy(pos)
//   dummy.up.set(0, 1, 0)
//   dummy.lookAt(pos.clone().add(normal))

//   return new DecalGeometry(
//     mesh,
//     pos,
//     dummy.rotation,
//     new THREE.Vector3(decalW, decalH, 0.35)
//   )
// }

// export default function DoorBrandDecals({
//   bodyRef,
//   doorLeftRef,
//   doorRightRef,
// }: DoorBrandDecalsProps) {
//   const groupRef = useRef<THREE.Group>(null)
//   const brandTexture = useMemo(() => createDoorBrandTexture(), [])
//   const decalMaterial = useMemo(
//     () =>
//       new THREE.MeshStandardMaterial({
//       new THREE.MeshPhysicalMaterial({
//         map: brandTexture,
//         emissiveMap: brandTexture,
//         emissive: new THREE.Color('#ffffff'),
//         emissiveIntensity: 0.22,
//         color: new THREE.Color('#aeb5bf'),
//         transparent: true,
//         alphaTest: 0.02,
//         roughness: 0.28,
//         metalness: 0.12,
//         metalness: 0,
//         roughness: 0.6,
//         clearcoat: 1,
//         clearcoatRoughness: 0.04,
//         envMapIntensity: 1,
//         side: THREE.DoubleSide,
//         depthTest: true,
//         depthWrite: false,
//         polygonOffset: true,
//         polygonOffsetFactor: -10,
//       }),
//     [brandTexture]
//   )

//   useEffect(() => {
//     const group = groupRef.current
//     if (!group) return

//     const created: THREE.Mesh[] = []
//     const targetMesh = bodyRef?.current ?? doorLeftRef.current
//     const rightMesh = bodyRef?.current ?? doorRightRef.current

//     if (targetMesh) {
//       const geo = buildDoorDecal(targetMesh, 'left', 0.41, -0.3, 0.9, 0.28)
//       if (geo) {
//         const m = new THREE.Mesh(geo, decalMaterial)
//         m.renderOrder = 5
//         group.add(m)
//         created.push(m)
//       }
//     }

//     if (rightMesh) {
//       const geo = buildDoorDecal(rightMesh, 'right', 0.41, -0.3, 0.9, 0.28)
//       if (geo) {
//         const m = new THREE.Mesh(geo, decalMaterial)
//         m.renderOrder = 5
//         group.add(m)
//         created.push(m)
//       }
//     }

//     return () => {
//       created.forEach((m) => {
//         group.remove(m)
//         m.geometry.dispose()
//       })
//     }
//   }, [bodyRef, doorLeftRef, doorRightRef, decalMaterial])

//   useEffect(() => {
//     return () => {
//       brandTexture.dispose()
//       decalMaterial.dispose()
//     }
//   }, [brandTexture, decalMaterial])

//   return <group ref={groupRef} name="door-brand-decals" />
// }
