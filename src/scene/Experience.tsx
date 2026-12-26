import React, { Component, Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'
import { usePortfolioStore } from '../store/usePortfolioStore'
import { CameraRig } from './CameraRig'
import { AmbientEnvironment } from './components/AmbientEnvironment'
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
        <div className="flex h-full w-full items-center justify-center bg-[#07080B] px-6 text-center">
          <div className="hud-glass max-w-md rounded-2xl p-6">
            <p className="font-mono text-xs tracking-widest text-[#D4AF37] uppercase">
              WebGL Context Unavailable
            </p>
            <p className="mt-2 text-sm text-slate-300">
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
  return (
    <div className="fixed inset-0 z-0 h-full w-full bg-[#07080B]">
      <CanvasErrorBoundary>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 1.6, 0], fov: 48, near: 0.1, far: 220 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
          }}
        >
          <color attach="background" args={['#07080B']} />
          <fogExp2 attach="fog" args={['#07080B', 0.0175]} />

          {/* Procedural Architectural Studio Lighting Rig */}
          <ambientLight intensity={0.34} color="#CBD5E1" />
          <directionalLight
            position={[12, 26, 14]}
            intensity={1.35}
            color="#F8FAFC"
          />
          <directionalLight
            position={[-16, 12, -30]}
            intensity={0.65}
            color="#E5C158"
          />

          <Environment resolution={256}>
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#F8FAFC"
              position={[0, 8, -4]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[14, 3, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.9}
              color="#E5C158"
              position={[8, 3, 4]}
              rotation={[0, -Math.PI / 3, 0]}
              scale={[6, 10, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.5}
              color="#94A3B8"
              position={[-8, 2, -6]}
              rotation={[0, Math.PI / 3, 0]}
              scale={[6, 10, 1]}
            />
          </Environment>

          <Suspense fallback={null}>
            <CameraRig />
            <AmbientEnvironment />

            {/* All 6 Spatial Waypoint Zones */}
            <Pos0HeroZone />
            <Pos1LandingZone />
            <Pos2InteractiveZone />
            <Pos3SpatialZone />
            <Pos4AboutZone />
            <Pos5TechOfferZone />

            <SceneReadySignal />

            <PostProcessingBoundary>
              <EffectComposer multisampling={0}>
                <Bloom
                  luminanceThreshold={0.86}
                  mipmapBlur
                  intensity={0.28}
                />
                <Vignette eskil={false} offset={0.2} darkness={0.62} />
              </EffectComposer>
            </PostProcessingBoundary>
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  )
}
