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
          ? 'bg-[radial-gradient(ellipse_at_24%_20%,#FFFFFF_0%,#ECF7FF_48%,#D4EEFF_100%)]'
          : 'bg-[radial-gradient(ellipse_at_50%_28%,#0E1F3A_0%,#060D1A_64%,#030711_100%)]'
      }`}
    >
      <CanvasErrorBoundary>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 1.6, 0], fov: 50, near: 0.1, far: 520 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
            toneMappingExposure: isLight ? 1.06 : 1.08,
          }}
        >
          {/* Luminous Bright Sky-White & Cyan Horizon (Light) / Deep Sapphire (Dark) */}
          <color attach="background" args={[isLight ? '#EDF7FF' : '#060D1A']} />
          <fogExp2
            attach="fog"
            args={[isLight ? '#EDF7FF' : '#060D1A', isLight ? 0.0052 : 0.0078]}
          />

          {/* Crisp Modern Bright Blue & Cyan Studio Lighting Rig */}
          <ambientLight
            intensity={isLight ? 0.78 : 0.38}
            color={isLight ? '#F8FCFF' : '#BAE6FD'}
          />
          <hemisphereLight
            args={[
              isLight ? '#FFFFFF' : '#38BDF8',
              isLight ? '#BAE6FD' : '#0B172A',
              isLight ? 0.96 : 0.42,
            ]}
          />
          {/* Crisp Daylight Key from Top-Left */}
          <directionalLight
            position={[-16, 26, 18]}
            intensity={isLight ? 2.05 : 1.45}
            color="#FFFFFF"
          />
          {/* Vibrant Azure / Cyan Rim from Right-Rear */}
          <directionalLight
            position={[20, 12, -16]}
            intensity={isLight ? 1.15 : 1.25}
            color={isLight ? '#38BDF8' : '#22D3EE'}
          />

          <Environment resolution={256}>
            <Lightformer
              form="rect"
              intensity={isLight ? 3.4 : 2.5}
              color="#FFFFFF"
              position={[-8, 12, 6]}
              rotation={[Math.PI / 2.6, 0.25, 0]}
              scale={[22, 10, 1]}
            />
            <Lightformer
              form="rect"
              intensity={isLight ? 2.4 : 2.5}
              color="#38BDF8"
              position={[14, 5, 4]}
              rotation={[0, -Math.PI / 2.5, 0]}
              scale={[10, 14, 1]}
            />
            <Lightformer
              form="rect"
              intensity={isLight ? 2.0 : 2.2}
              color="#06B6D4"
              position={[-14, 2, -8]}
              rotation={[0, Math.PI / 2.8, 0]}
              scale={[10, 14, 1]}
            />
            <Lightformer
              form="ring"
              intensity={isLight ? 1.6 : 1.3}
              color="#E0F2FE"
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
                    luminanceThreshold={0.82}
                    mipmapBlur
                    intensity={0.34}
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
