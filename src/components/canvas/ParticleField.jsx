import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ParticleField({ count = 900, reducedMotion = false }) {
  const pointsRef = useRef();
  const linesRef = useRef();

  const { positions, colors, linePositions } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color('#00d9ff');
    const violet = new THREE.Color('#9d6bff');
    const starWhite = new THREE.Color('#e2e8f0');

    // Deterministic seeded PRNG for consistent visual composition
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      const r = 6 + rand() * 24;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi) * 0.68;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 4;

      const pick = rand();
      const c = pick > 0.62 ? cyan : pick > 0.25 ? violet : starWhite;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    // Connect a small constellation subset for crisp depth without heavy GPU cost
    const segments = [];
    const subset = Math.min(72, count);
    const threshold = 6.2;
    for (let i = 0; i < subset; i++) {
      for (let j = i + 1; j < subset; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d < threshold) {
          segments.push(
            pos[i * 3],
            pos[i * 3 + 1],
            pos[i * 3 + 2],
            pos[j * 3],
            pos[j * 3 + 1],
            pos[j * 3 + 2]
          );
        }
      }
    }

    return {
      positions: pos,
      colors: col,
      linePositions: new Float32Array(segments),
    };
  }, [count]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.022;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        state.pointer.y * 0.06,
        dt * 1.2
      );
    }

    if (linesRef.current) {
      linesRef.current.rotation.y = t * 0.022;
      linesRef.current.rotation.x = pointsRef.current ? pointsRef.current.rotation.x : 0;
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.075}
          vertexColors
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#6d28d9"
          transparent
          opacity={0.14}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}
