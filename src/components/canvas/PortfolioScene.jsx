import React, { Component, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import QuantumCore from './QuantumCore.jsx';
import ParticleField from './ParticleField.jsx';
import HorizonGrid from './HorizonGrid.jsx';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back to CSS aurora scene
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function CameraRig({ orbitEnabled, reducedMotion, scrollProgress }) {
  useFrame((state, delta) => {
    if (orbitEnabled || reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const targetX = state.pointer.x * 0.55;
    const targetY = state.pointer.y * 0.35 + (0.5 - scrollProgress) * 0.4;
    const targetZ = 7.4 + Math.sin(scrollProgress * Math.PI) * 0.8;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, dt * 1.8);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, dt * 1.8);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, dt * 1.8);
    state.camera.lookAt(0, 0, -0.5);
  });

  return null;
}

function FallbackBackdrop() {
  return (
    <div className="aurora-fallback fixed inset-0 z-0 pointer-events-none">
      <div className="cyber-grid absolute inset-0 opacity-70" />
    </div>
  );
}

export default function PortfolioScene({
  scrollProgress = 0,
  activeSection = 'hero',
  orbitEnabled = false,
  reducedMotion = false,
}) {
  return (
    <div
      className={`fixed inset-0 z-0 ${orbitEnabled ? 'pointer-events-auto cursor-grab active:cursor-grabbing' : 'pointer-events-none'}`}
      aria-hidden="true"
    >
      <div className="aurora-fallback absolute inset-0" />

      <WebGLErrorBoundary fallback={<FallbackBackdrop />}>
        <Suspense fallback={<FallbackBackdrop />}>
          <Canvas
            dpr={[1, 1.8]}
            camera={{ position: [0, 0.2, 7.5], fov: 46, near: 0.1, far: 100 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.15;
            }}
          >
            <fog attach="fog" args={['#04020a', 12, 34]} />

            {/* Studio electric cyan + violet lighting rig */}
            <ambientLight intensity={0.42} color="#c4b5fd" />
            <pointLight position={[6, 5, 6]} intensity={2.4} color="#00d9ff" distance={22} />
            <pointLight position={[-6, -2, 4]} intensity={2.1} color="#9d6bff" distance={20} />
            <pointLight position={[0, 4, -5]} intensity={1.3} color="#6366f1" distance={18} />

            <QuantumCore
              scrollProgress={scrollProgress}
              activeSection={activeSection}
              reducedMotion={reducedMotion}
            />
            <ParticleField count={reducedMotion ? 320 : 880} reducedMotion={reducedMotion} />
            <HorizonGrid reducedMotion={reducedMotion} />

            <CameraRig
              orbitEnabled={orbitEnabled}
              reducedMotion={reducedMotion}
              scrollProgress={scrollProgress}
            />

            {orbitEnabled && (
              <OrbitControls
                enablePan={false}
                enableZoom={false}
                autoRotate={!reducedMotion}
                autoRotateSpeed={0.8}
                dampingFactor={0.05}
              />
            )}
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>

      {/* Subtle readability vignette so foreground typography stays crisp */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 65% 40%, rgba(4,2,10,0.08) 0%, rgba(4,2,10,0.52) 60%, rgba(4,2,10,0.88) 100%)',
        }}
      />
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-45" />
    </div>
  );
}
