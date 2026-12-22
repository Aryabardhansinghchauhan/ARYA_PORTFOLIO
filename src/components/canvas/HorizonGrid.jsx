import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const GRID_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying float vDist;
  uniform float uTime;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 0.35 + uTime * 0.6) * cos(pos.y * 0.35 + uTime * 0.45) * 0.16;
    pos.z += wave;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vDist = length(mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const GRID_FRAGMENT = /* glsl */ `
  varying vec2 vUv;
  varying float vDist;
  uniform vec3 uColorCyan;
  uniform vec3 uColorViolet;

  void main() {
    vec2 grid = abs(fract(vUv * 36.0 - 0.5) - 0.5) / fwidth(vUv * 36.0);
    float line = min(grid.x, grid.y);
    float intensity = 1.0 - min(line, 1.0);

    float fade = smoothstep(32.0, 6.0, vDist) * smoothstep(0.5, 0.12, abs(vUv.y - 0.5));
    vec3 color = mix(uColorViolet, uColorCyan, vUv.x);
    gl_FragColor = vec4(color, intensity * fade * 0.34);
  }
`;

export default function HorizonGrid({ reducedMotion = false }) {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorCyan: { value: new THREE.Color('#00d9ff') },
      uColorViolet: { value: new THREE.Color('#7c3aed') },
    }),
    []
  );

  const matRef = useRef();

  useFrame((state) => {
    if (!reducedMotion && matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <mesh position={[0, -3.9, -4]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[56, 56, 48, 48]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={GRID_VERTEX}
        fragmentShader={GRID_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
