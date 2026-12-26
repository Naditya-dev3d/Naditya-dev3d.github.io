import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import {
  getClientGuarantees,
  getFreelanceTiers,
  getTechStackGroups,
  getWorkflowSteps,
} from '../../data/services'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { BRANCH_CHAMBERS } from '../CameraRig'
import { SpatialPortalNode } from '../components/SpatialPortalNode'
import { ZoneKineticProps } from '../components/ZoneKineticProps'

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const test = current ? `${current} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = test
    }
  }
  if (current) lines.push(current)
  return lines
}

function FloatingTextBlock({
  texture,
  position,
  rotationY,
  phase,
  size = [4.6, 3.8],
}: {
  texture: THREE.CanvasTexture
  position: [number, number, number]
  rotationY: number
  phase: number
  size?: [number, number]
}) {
  const ref = useRef<THREE.Group>(null)

  useEffect(() => {
    return () => texture.dispose()
  }, [texture])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.position.y =
      position[1] + Math.sin(state.clock.getElapsedTime() * 0.65 + phase) * 0.14
  })

  return (
    <group ref={ref} position={position} rotation={[0, rotationY, 0]}>
      <mesh>
        <planeGeometry args={size} />
        <meshBasicMaterial
          map={texture}
          transparent
          alphaTest={0.01}
          side={THREE.FrontSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

function createTechGroupTexture(
  code: string,
  category: string,
  description: string,
  items: string[],
  isLight: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 1240
  canvas.height = 900
  const ctx = canvas.getContext('2d')

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    const accent = isLight ? '#0284C7' : '#22D3EE'
    const secondary = isLight ? '#06B6D4' : '#38BDF8'
    const ink = isLight ? '#0F172A' : '#F0F9FF'
    const sub = isLight ? '#334155' : '#CBD5E1'
    const muted = isLight ? '#475569' : '#94A3B8'

    ctx.fillStyle = accent
    ctx.fillRect(36, 42, 7, 108)

    ctx.font = '700 24px "JetBrains Mono", monospace'
    ctx.fillStyle = accent
    ctx.fillText(`${code} // CORE TECH STACK`, 68, 72)

    ctx.font = '700 58px "Space Grotesk", sans-serif'
    ctx.fillStyle = ink
    ctx.fillText(category, 68, 140)

    ctx.strokeStyle = isLight
      ? 'rgba(2, 132, 199, 0.32)'
      : 'rgba(34, 211, 238, 0.35)'
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(68, 174)
    ctx.lineTo(1188, 174)
    ctx.stroke()

    // Expanded Architectural Description
    ctx.font = '500 27px "Inter", sans-serif'
    ctx.fillStyle = muted
    const descLines = wrapLines(ctx, description, 1120)
    let y = 228
    descLines.slice(0, 3).forEach((line) => {
      ctx.fillText(line, 68, y)
      y += 40
    })

    y += 32
    items.forEach((item) => {
      ctx.fillStyle = secondary
      ctx.save()
      ctx.translate(80, y - 10)
      ctx.rotate(Math.PI / 4)
      ctx.fillRect(-6, -6, 12, 12)
      ctx.restore()

      ctx.font = '600 30px "Space Grotesk", sans-serif'
      ctx.fillStyle = sub
      const itemLines = wrapLines(ctx, item, 1070)
      itemLines.slice(0, 2).forEach((line, idx) => {
        ctx.fillText(line, 114, y + idx * 40)
      })
      y += itemLines.slice(0, 2).length * 40 + 34
    })
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

function createServiceTierTexture(
  tierLabel: string,
  name: string,
  subtitle: string,
  price: string,
  complexity: string,
  timeline: string,
  features: string[],
  isLight: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 1180
  canvas.height = 1060
  const ctx = canvas.getContext('2d')

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    const accent = isLight ? '#0284C7' : '#22D3EE'
    const secondary = isLight ? '#06B6D4' : '#38BDF8'
    const ink = isLight ? '#0F172A' : '#F0F9FF'
    const sub = isLight ? '#334155' : '#CBD5E1'
    const muted = isLight ? '#475569' : '#94A3B8'

    ctx.fillStyle = accent
    ctx.fillRect(36, 42, 7, 162)

    ctx.font = '700 22px "JetBrains Mono", monospace'
    ctx.fillStyle = secondary
    ctx.fillText(
      `${tierLabel}  •  ${timeline.toUpperCase()}  •  ${complexity.toUpperCase()}`,
      68,
      72
    )

    ctx.font = '700 56px "Space Grotesk", sans-serif'
    ctx.fillStyle = ink
    ctx.fillText(name, 68, 138)

    ctx.font = '700 42px "JetBrains Mono", monospace'
    ctx.fillStyle = accent
    ctx.fillText(price, 68, 198)

    ctx.strokeStyle = isLight
      ? 'rgba(2, 132, 199, 0.32)'
      : 'rgba(34, 211, 238, 0.35)'
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(68, 234)
    ctx.lineTo(1124, 234)
    ctx.stroke()

    ctx.font = '500 28px "Inter", sans-serif'
    ctx.fillStyle = muted
    const subLines = wrapLines(ctx, subtitle, 1040)
    let y = 286
    subLines.forEach((line) => {
      ctx.fillText(line, 68, y)
      y += 40
    })

    y += 30
    features.forEach((feat) => {
      ctx.fillStyle = accent
      ctx.save()
      ctx.translate(80, y - 10)
      ctx.rotate(Math.PI / 4)
      ctx.fillRect(-6, -6, 12, 12)
      ctx.restore()

      ctx.font = '500 30px "Inter", sans-serif'
      ctx.fillStyle = sub
      const fLines = wrapLines(ctx, feat, 1000)
      fLines.forEach((line, idx) => {
        ctx.fillText(line, 114, y + idx * 42)
      })
      y += fLines.length * 42 + 32
    })
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

function createInfoClusterTexture(
  tag: string,
  title: string,
  items: { heading: string; desc: string }[],
  isLight: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 1180
  canvas.height = 1080
  const ctx = canvas.getContext('2d')

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    const accent = isLight ? '#0284C7' : '#22D3EE'
    const secondary = isLight ? '#06B6D4' : '#38BDF8'
    const ink = isLight ? '#0F172A' : '#F0F9FF'
    const sub = isLight ? '#334155' : '#CBD5E1'

    ctx.fillStyle = accent
    ctx.fillRect(36, 42, 7, 108)

    ctx.font = '700 23px "JetBrains Mono", monospace'
    ctx.fillStyle = secondary
    ctx.fillText(tag, 68, 72)

    ctx.font = '700 54px "Space Grotesk", sans-serif'
    ctx.fillStyle = ink
    ctx.fillText(title, 68, 138)

    ctx.strokeStyle = isLight
      ? 'rgba(2, 132, 199, 0.32)'
      : 'rgba(34, 211, 238, 0.35)'
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(68, 174)
    ctx.lineTo(1124, 174)
    ctx.stroke()

    let y = 232
    items.forEach((it) => {
      ctx.font = '700 30px "Space Grotesk", sans-serif'
      ctx.fillStyle = accent
      ctx.fillText(it.heading, 68, y)
      y += 40
      ctx.font = '500 26px "Inter", sans-serif'
      ctx.fillStyle = sub
      const lines = wrapLines(ctx, it.desc, 1040)
      lines.forEach((line) => {
        ctx.fillText(line, 68, y)
        y += 36
      })
      y += 32
    })
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

export function Pos5TechOfferZone() {
  const archRingRef = useRef<THREE.Mesh>(null)
  const theme = usePortfolioStore((s) => s.theme)
  const lang = usePortfolioStore((s) => s.lang)
  const activeBranch = usePortfolioStore((s) => s.activeBranch)
  const isLight = theme === 'light'

  const techBranch = BRANCH_CHAMBERS['pos5-tech']
  const servicesBranch = BRANCH_CHAMBERS['pos5-services']

  useFrame((_, delta) => {
    if (archRingRef.current) {
      archRingRef.current.rotation.z += delta * 0.14
    }
  })

  // Exact inward-facing yaw = Math.atan2(-x, -z) guarantees 100% front-facing, unmirrored text at all 360°!
  // Cardinal angles [90, 0, -90, 180] on R = 13.0 align SYS-FE squarely ahead of pos5-tech arrival (+X) with zero overlap!
  const techBlocks = useMemo(() => {
    const groups = getTechStackGroups(lang)
    const anglesDeg = [90, 0, -90, 180]
    const heights = [0.25, 0.25, 0.25, 0.25]
    const radii = [13.0, 13.0, 13.0, 13.0]
    return groups.map((group, idx) => {
      const rad = THREE.MathUtils.degToRad(anglesDeg[idx])
      const r = radii[idx % radii.length]
      const x = Math.sin(rad) * r
      const y = heights[idx % heights.length]
      const z = Math.cos(rad) * r
      return {
        key: `${group.code}-${lang}`,
        texture: createTechGroupTexture(
          group.code,
          group.category,
          group.description,
          group.items,
          isLight
        ),
        position: [x, y, z] as [number, number, number],
        rotationY: Math.atan2(-x, -z),
        phase: idx * 1.3,
      }
    })
  }, [isLight, lang])

  const serviceBlocks = useMemo(() => {
    const tiers = getFreelanceTiers(lang)
    const workflow = getWorkflowSteps(lang)
    const guarantees = getClientGuarantees(lang)

    const entries: {
      key: string
      texture: THREE.CanvasTexture
      angleDeg: number
      radius: number
      y: number
    }[] = [
      ...tiers.map((tier, idx) => ({
        key: `${tier.id}-${lang}`,
        angleDeg: [-90, -30, 30, 90][idx],
        radius: 14.8,
        y: [0.3, 0.55, 0.15, 0.45][idx],
        texture: createServiceTierTexture(
          tier.tier,
          tier.name,
          tier.subtitle,
          tier.priceIDR,
          tier.complexity,
          tier.timeline,
          tier.features,
          isLight
        ),
      })),
      {
        key: `workflow-${lang}`,
        angleDeg: 150,
        radius: 14.8,
        y: 0.2,
        texture: createInfoClusterTexture(
          lang === 'id' ? 'WORKFLOW // 4 LANGKAH' : 'WORKFLOW // 4-STEP PROCESS',
          lang === 'id' ? 'Alur Kerja Transparan' : 'Transparent Workflow',
          workflow.map((w) => ({
            heading: `STEP ${w.step} — ${w.title}`,
            desc: w.description,
          })),
          isLight
        ),
      },
      {
        key: `guarantees-${lang}`,
        angleDeg: -150,
        radius: 14.8,
        y: 0.35,
        texture: createInfoClusterTexture(
          lang === 'id' ? 'ASSURANCE // GARANSI KLIEN' : 'ASSURANCE // CLIENT GUARANTEES',
          lang === 'id' ? 'Jaminan & Dukungan' : 'Guarantees & Support',
          guarantees.map((g) => ({
            heading: g.title,
            desc: g.description,
          })),
          isLight
        ),
      },
    ]

    return entries.map((entry, idx) => {
      const rad = THREE.MathUtils.degToRad(entry.angleDeg)
      const x = Math.sin(rad) * entry.radius
      const z = -Math.cos(rad) * entry.radius
      return {
        key: entry.key,
        texture: entry.texture,
        position: [x, entry.y, z] as [number, number, number],
        rotationY: Math.atan2(-x, -z),
        phase: idx * 1.1,
      }
    })
  }, [isLight, lang])

  const welcomeTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1680
    canvas.height = 980
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const ink = isLight ? '#0F172A' : '#F0F9FF'
      const muted = isLight ? '#475569' : '#CBD5E1'
      const accent = isLight ? '#0284C7' : '#22D3EE'
      const rule = isLight ? 'rgba(2, 132, 199, 0.18)' : 'rgba(34, 211, 238, 0.25)'
      const cx = canvas.width / 2

      ctx.textAlign = 'center'
      ctx.font = '600 22px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(
        lang === 'id'
          ? 'POS 05  ·  PUSAT TEKNOLOGI & PENAWARAN FREELANCE'
          : 'POS 05  ·  TECHNOLOGY & FREELANCE SERVICES HUB',
        cx,
        74
      )

      ctx.font = '600 62px "Space Grotesk", sans-serif'
      ctx.fillStyle = ink
      ctx.fillText(
        lang === 'id'
          ? 'Dua Ruang Lengkap: Tech Stack & Service Packages'
          : 'Two Complete Chambers: Tech Stack & Service Packages',
        cx,
        156
      )

      ctx.font = '400 24px "Inter", sans-serif'
      ctx.fillStyle = muted
      ctx.fillText(
        lang === 'id'
          ? 'Di Pos 5, keahlian teknis dan daftar paket jasa dipisah agar setiap detailnya lega & mudah dibaca 360°.'
          : 'In Pos 5, technical capabilities and freelance service packages live in two spacious 360° chambers.',
        cx,
        214
      )

      ctx.strokeStyle = rule
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(140, 266)
      ctx.lineTo(canvas.width - 140, 266)
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(cx, 304)
      ctx.lineTo(cx, 760)
      ctx.stroke()

      // LEFT CHAMBER: CORE TECH STACK [A]
      ctx.textAlign = 'right'
      const lx = cx - 72
      ctx.font = '700 22px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(
        lang === 'id' ? 'TEKAN [ A ]  ←  RUANG KIRI (90°)' : 'PRESS [ A ]  ←  LEFT WING (90°)',
        lx,
        352
      )
      ctx.font = '700 42px "Space Grotesk", sans-serif'
      ctx.fillStyle = ink
      ctx.fillText('Core Tech Stack', lx, 418)

      ctx.font = '400 23px "Inter", sans-serif'
      ctx.fillStyle = muted
      const leftBullets =
        lang === 'id'
          ? [
              '• Frontend: React 19, TypeScript, Vite & Tailwind CSS',
              '• 3D & WebGL: Three.js, R3F, Drei & Shader PBR 60 FPS',
              '• Backend & Cloud: REST API, Auth, Database & CI/CD',
              '• AI-Accelerated Workflow untuk iterasi lebih cepat',
            ]
          : [
              '• Frontend: React 19, TypeScript, Vite & Tailwind CSS',
              '• 3D & WebGL: Three.js, R3F, Drei & 60 FPS PBR Shaders',
              '• Backend & Cloud: REST APIs, Auth, Databases & CI/CD',
              '• AI-Accelerated Workflow for rapid, clean delivery',
            ]
      leftBullets.forEach((line, i) => {
        ctx.fillText(line, lx, 480 + i * 44)
      })

      ctx.font = '600 20px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(
        lang === 'id'
          ? 'Cara masuk: Tekan [A] atau putar ke kiri & klik portal'
          : 'How to enter: Press [A] or look left & click portal',
        lx,
        704
      )

      // RIGHT CHAMBER: SERVICE PACKAGES [D]
      ctx.textAlign = 'left'
      const rx = cx + 72
      ctx.font = '700 22px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(
        lang === 'id' ? 'RUANG KANAN (90°)  →  TEKAN [ D ]' : 'RIGHT WING (90°)  →  PRESS [ D ]',
        rx,
        352
      )
      ctx.font = '700 42px "Space Grotesk", sans-serif'
      ctx.fillStyle = ink
      ctx.fillText('Service Packages', rx, 418)

      ctx.font = '400 23px "Inter", sans-serif'
      ctx.fillStyle = muted
      const rightBullets =
        lang === 'id'
          ? [
              '• 4 Tier Paket: Landing Page, Full-Stack, 3D Web & Custom',
              '• Estimasi harga transparan (IDR & USD) + jadwal kerja',
              '• Alur Kerja 4 Langkah (Diskusi, Dev, Revisi, Serah Terima)',
              '• Garansi penuh: 100% Source Code & 3x Revisi Minor',
            ]
          : [
              '• 4 Service Tiers: Landing Page, Full-Stack, 3D & Custom',
              '• Transparent IDR & USD pricing + clear timelines',
              '• 4-Step Workflow (Brief, Build, Live Preview, Handover)',
              '• Full Guarantees: 100% Source Code & 3 Minor Revisions',
            ]
      rightBullets.forEach((line, i) => {
        ctx.fillText(line, rx, 480 + i * 44)
      })

      ctx.font = '600 20px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(
        lang === 'id'
          ? 'Cara masuk: Tekan [D] atau putar ke kanan & klik portal'
          : 'How to enter: Press [D] or look right & click portal',
        rx,
        704
      )

      // Bottom Complete Navigation Summary
      ctx.strokeStyle = rule
      ctx.beginPath()
      ctx.moveTo(140, 804)
      ctx.lineTo(canvas.width - 140, 804)
      ctx.stroke()

      ctx.textAlign = 'center'
      ctx.font = '600 20px "JetBrains Mono", monospace'
      ctx.fillStyle = ink
      ctx.fillText(
        lang === 'id'
          ? '[ A ] MASUK TECH STACK   ·   [ D ] MASUK SERVICE PACKAGES   ·   [ SPACE ] KEMBALI KE PERSIMPANGAN'
          : '[ A ] ENTER TECH STACK   ·   [ D ] ENTER SERVICE PACKAGES   ·   [ SPACE ] RETURN TO JUNCTION',
        cx,
        860
      )
      ctx.font = '400 20px "Inter", sans-serif'
      ctx.fillStyle = muted
      ctx.fillText(
        lang === 'id'
          ? 'Di dalam ruang kanan/kiri: geser mouse untuk memutar 360° melihat seluruh informasi. Scroll lanjut untuk kembali ke Pos 00.'
          : 'Inside either wing: drag mouse to rotate 360° and read every detail. Scroll down to loop smoothly back to Pos 00.',
        cx,
        914
      )
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
  }, [isLight, lang])

  useEffect(() => {
    return () => welcomeTexture.dispose()
  }, [welcomeTexture])

  return (
    <group>
      {/* POS 5 JUNCTION (34, 10.0, -152) — WEIGHTLESS FLOATING */}
      <group position={[34, 10.0, -152]} rotation={[0, Math.PI, 0]}>
        <pointLight
          position={[0, 5.2, 0]}
          intensity={isLight ? 24 : 16}
          distance={34}
          color="#FFFFFF"
        />
        <pointLight
          position={[0, -1.8, 0]}
          intensity={10}
          distance={22}
          color="#22D3EE"
        />

        {activeBranch === null && (
          <mesh position={[0, 0.45, -8.2]} raycast={() => null}>
            <planeGeometry args={[9.8, 5.72]} />
            <meshBasicMaterial
              map={welcomeTexture}
              transparent
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        )}

        {/* Return Transit Luminous Cyan Halo Ring leading Infinite Loop back to Pos 0 */}
        <mesh ref={archRingRef} position={[0, 0.3, -12.5]}>
          <torusGeometry args={[3.8, 0.036, 16, 96]} />
          <meshStandardMaterial
            color={isLight ? '#0284C7' : '#22D3EE'}
            emissive={isLight ? '#06B6D4' : '#22D3EE'}
            emissiveIntensity={isLight ? 0.38 : 0.78}
          />
        </mesh>
      </group>

      {activeBranch === null && (
        <>
          {/* LEFT PORTAL: CORE TECH STACK */}
          <SpatialPortalNode
            branchId="pos5-tech"
            parentPos={5}
            position={techBranch.portalPosition}
            rotationY={techBranch.portalRotationY}
            badge={lang === 'id' ? 'PILIHAN KIRI • 05A' : 'LEFT WING • 05A'}
            title="Core Tech Stack"
            subtitle={
              lang === 'id'
                ? 'Frontend, 3D/WebGL, Backend & AI Engineering'
                : 'Frontend, 3D/WebGL, Backend & AI Engineering'
            }
          />

          {/* RIGHT PORTAL: SERVICE PACKAGES */}
          <SpatialPortalNode
            branchId="pos5-services"
            parentPos={5}
            position={servicesBranch.portalPosition}
            rotationY={servicesBranch.portalRotationY}
            badge={lang === 'id' ? 'PILIHAN KANAN • 05B' : 'RIGHT WING • 05B'}
            title="Service Packages"
            subtitle={
              lang === 'id'
                ? '4 Tier Layanan, Alur Kerja & Garansi Lengkap'
                : '4 Service Tiers, Workflow & Client Guarantees'
            }
          />
        </>
      )}

      {/* CHAMBER 05A: GRAND MULTI-TIER 360° CORE TECH STACK (WEIGHTLESS) */}
      {activeBranch === 'pos5-tech' && (
        <group position={techBranch.center}>
          <pointLight
            position={[0, 6.5, 0]}
            intensity={isLight ? 24 : 16}
            distance={36}
            color="#FFFFFF"
          />
          <ZoneKineticProps themeId="pos5-tech" isLight={isLight} />
          <mesh position={[0, 4.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[10.5, 0.03, 14, 96]} />
            <meshStandardMaterial
              color={isLight ? '#0284C7' : '#22D3EE'}
              emissive={isLight ? '#06B6D4' : '#22D3EE'}
              emissiveIntensity={0.35}
              transparent
              opacity={0.55}
            />
          </mesh>
          {techBlocks.map((block) => (
            <FloatingTextBlock
              key={block.key}
              texture={block.texture}
              position={block.position}
              rotationY={block.rotationY}
              phase={block.phase}
              size={[7.8, 5.66]}
            />
          ))}
        </group>
      )}

      {/* CHAMBER 05B: GRAND MULTI-TIER 360° SERVICE PACKAGES (WEIGHTLESS) */}
      {activeBranch === 'pos5-services' && (
        <group position={servicesBranch.center}>
          <pointLight
            position={[0, 6.5, 0]}
            intensity={isLight ? 24 : 16}
            distance={38}
            color="#FFFFFF"
          />
          <ZoneKineticProps themeId="pos5-services" isLight={isLight} />
          <mesh position={[0, 5.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[11.8, 0.032, 14, 96]} />
            <meshStandardMaterial
              color={isLight ? '#06B6D4' : '#38BDF8'}
              emissive={isLight ? '#0284C7' : '#22D3EE'}
              emissiveIntensity={0.35}
              transparent
              opacity={0.55}
            />
          </mesh>
          {serviceBlocks.map((block) => (
            <FloatingTextBlock
              key={block.key}
              texture={block.texture}
              position={block.position}
              rotationY={block.rotationY}
              phase={block.phase}
              size={[7.6, 6.82]}
            />
          ))}
        </group>
      )}
    </group>
  )
}
