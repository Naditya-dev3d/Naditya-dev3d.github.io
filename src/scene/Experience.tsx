import React, { Component, Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'
import { usePortfolioStore } from '../store/usePortfolioStore'
import { CameraRig } from './CameraRig'
import { AmbientEnvironment } from './components/AmbientEnvironment'
import { ZoneFocusGroup } from './components/ZoneFocusGroup'
import { Pos0HeroZone } from './zones/Pos0HeroZone'
import { Pos1LandingZone } from './zones/Pos1LandingZone'
import { Pos2InteractiveZone } from './zones/Pos2InteractiveZone'
import { Pos3SpatialZone } from './zones/Pos3SpatialZone'
import { Pos4AboutZone } from './zones/Pos4AboutZone'
import { Pos5TechOfferZone } from './zones/Pos5TechOfferZone'

interface BoundaryState {
  hasError: boolean
}

class PostProcessingBoundary extends Component<
  { children: React.ReactNode },
  BoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true }
  }
  render() {
    return this.state.hasError ? null : this.props.children
  }
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  BoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#F2F7FC] px-6 text-center">
          <div className="hud-glass max-w-md rounded-2xl p-6">
            <p className="font-mono text-xs tracking-widest text-sky-600 uppercase">
              WebGL Context Unavailable
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Your browser could not initialize hardware-accelerated WebGL. Use
              the Freelance Services button above to explore packages and contact
              details directly.
            </p>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

function SceneReadySignal() {
  const setLoaded = usePortfolioStore((s) => s.setLoaded)
  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 450)
    return () => window.clearTimeout(timer)
  }, [setLoaded])
  return null
}

export function Experience() {
  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'

  return (
    <div
      className={`fixed inset-0 z-0 h-full w-full transition-colors duration-500 ${
        isLight
          ? 'bg-[radial-gradient(ellipse_at_25%_20%,#F8FAFC_0%,#EEF3F8_55%,#E2EBF4_100%)]'
          : 'bg-[#070B12]'
      }`}
    >
      <CanvasErrorBoundary>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 1.6, 0], fov: 50, near: 0.1, far: 300 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
            toneMappingExposure: isLight ? 1.06 : 1.0,
          }}
        >
          {/* Crisp Architectural Studio Mist (Light) / Deep Midnight Void (Dark) */}
          <color attach="background" args={[isLight ? '#EFF4F9' : '#070B12']} />
          <fogExp2
            attach="fog"
            args={[isLight ? '#EFF4F9' : '#070B12', isLight ? 0.0105 : 0.0175]}
          />

          {/* High-Key Architectural Studio Lighting Rig */}
          <ambientLight
            intensity={isLight ? 0.72 : 0.42}
            color={isLight ? '#F8FAFC' : '#CBD5E1'}
          />
          <hemisphereLight
            args={[
              isLight ? '#FFFFFF' : '#38BDF8',
              isLight ? '#CBD5E1' : '#0B1220',
              isLight ? 0.92 : 0.35,
            ]}
          />
          {/* Key softbox from top-left for sculpted white bevel highlights & crisp depth */}
          <directionalLight
            position={[-14, 24, 18]}
            intensity={isLight ? 1.85 : 1.35}
            color="#FFFFFF"
          />
          {/* Cool architectural fill from right-rear */}
          <directionalLight
            position={[18, 12, -16]}
            intensity={isLight ? 0.85 : 0.75}
            color={isLight ? '#BAE6FD' : '#06B6D4'}
          />

          <Environment resolution={256}>
            <Lightformer
              form="rect"
              intensity={isLight ? 3.2 : 2.2}
              color="#FFFFFF"
              position={[-6, 12, 6]}
              rotation={[Math.PI / 2.6, 0.2, 0]}
              scale={[20, 10, 1]}
            />
            <Lightformer
              form="rect"
              intensity={isLight ? 1.8 : 1.9}
              color="#E0F2FE"
              position={[14, 5, 4]}
              rotation={[0, -Math.PI / 2.5, 0]}
              scale={[10, 14, 1]}
            />
            <Lightformer
              form="rect"
              intensity={isLight ? 1.6 : 1.7}
              color="#7DD3FC"
              position={[-14, 2, -8]}
              rotation={[0, Math.PI / 2.8, 0]}
              scale={[10, 14, 1]}
            />
            <Lightformer
              form="ring"
              intensity={isLight ? 1.4 : 1.1}
              color="#FFFFFF"
              position={[0, -6, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[18, 18, 1]}
            />
          </Environment>

          <Suspense fallback={null}>
            <CameraRig />
            <AmbientEnvironment />

            {/* Isolated, Progressively Revealed Spatial Waypoint Zones (Pos 0 – Pos 5) */}
            <ZoneFocusGroup waypoint={0}>
              <Pos0HeroZone />
            </ZoneFocusGroup>
            <ZoneFocusGroup waypoint={1}>
              <Pos1LandingZone />
            </ZoneFocusGroup>
            <ZoneFocusGroup waypoint={2}>
              <Pos2InteractiveZone />
            </ZoneFocusGroup>
            <ZoneFocusGroup waypoint={3}>
              <Pos3SpatialZone />
            </ZoneFocusGroup>
            <ZoneFocusGroup waypoint={4}>
              <Pos4AboutZone />
            </ZoneFocusGroup>
            <ZoneFocusGroup waypoint={5}>
              <Pos5TechOfferZone />
            </ZoneFocusGroup>

            <SceneReadySignal />

            {!isLight && (
              <PostProcessingBoundary>
                <EffectComposer multisampling={0}>
                  <Bloom
                    luminanceThreshold={0.86}
                    mipmapBlur
                    intensity={0.28}
                  />
                  <Vignette eskil={false} offset={0.22} darkness={0.55} />
                </EffectComposer>
              </PostProcessingBoundary>
            )}
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  )
}
