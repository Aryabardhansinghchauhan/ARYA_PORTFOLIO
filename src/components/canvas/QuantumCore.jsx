import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const CORE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  uniform float uTime;

  void main() {
    vLocalPos = position;
    float pulse = sin(position.x * 3.1 + uTime * 1.4) * cos(position.y * 2.7 - uTime * 1.1) * 0.045;
    vec3 displaced = position + normal * pulse;
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorCore;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);

    float wave = 0.5 + 0.5 * sin(vLocalPos.y * 4.0 + uTime * 1.6 + vLocalPos.x * 2.5);
    vec3 rimColor = mix(uColorA, uColorB, wave);
    vec3 finalColor = mix(uColorCore, rimColor, fresnel * 1.25);

    float alpha = 0.42 + fresnel * 0.55;
    gl_FragColor = vec4(finalColor * (0.95 + fresnel * 0.9), alpha);
  }
`;

const BEACON_CONFIG = [
  { radius: 2.35, speed: 0.48, offset: 0, tilt: 0.35, color: '#00d9ff' },
  { radius: 2.75, speed: -0.34, offset: Math.PI * 0.65, tilt: -0.45, color: '#9d6bff' },
  { radius: 3.1, speed: 0.28, offset: Math.PI * 1.25, tilt: 0.72, color: '#67e8f9' },
  { radius: 2.55, speed: -0.42, offset: Math.PI * 1.75, tilt: -0.18, color: '#c4b5fd' },
];

export default function QuantumCore({ scrollProgress = 0, activeSection = 'hero', reducedMotion = false }) {
  const rootRef = useRef();
  const coreRef = useRef();
  const shellRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const beaconRefs = useRef([]);

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color('#00d9ff') },
      uColorB: { value: new THREE.Color('#9d6bff') },
      uColorCore: { value: new THREE.Color('#13072b') },
    }),
    []
  );

  const wireGeo = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(1.58, 1);
    return new THREE.EdgesGeometry(ico);
  }, []);

  const outerPolyGeo = useMemo(() => {
    const dodeca = new THREE.OctahedronGeometry(1.98, 0);
    return new THREE.EdgesGeometry(dodeca);
  }, []);

  const sectionOffset = useMemo(() => {
    switch (activeSection) {
      case 'about':
        return { x: -2.2, y: 0.15, z: -0.8, scale: 0.92 };
      case 'skills':
        return { x: 2.4, y: -0.15, z: -0.6, scale: 0.96 };
      case 'projects':
        return { x: 0.0, y: 0.4, z: -2.6, scale: 1.12 };
      case 'experience':
        return { x: 2.35, y: 0.25, z: -1.1, scale: 0.88 };
      case 'contact':
        return { x: 0.0, y: -0.1, z: -1.4, scale: 0.98 };
      default:
        return { x: 2.25, y: 0.1, z: 0.0, scale: 1.0 };
    }
  }, [activeSection]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    coreUniforms.uTime.value = reducedMotion ? 0 : t;

    if (rootRef.current) {
      const targetX = window.innerWidth < 1024 ? 0 : sectionOffset.x;
      const targetY =
        window.innerWidth < 1024
          ? 0.65
          : sectionOffset.y + (reducedMotion ? 0 : Math.sin(t * 0.7) * 0.14);
      const targetZ = window.innerWidth < 1024 ? -2.2 : sectionOffset.z;
      const targetScale = window.innerWidth < 1024 ? sectionOffset.scale * 0.74 : sectionOffset.scale;

      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, dt * 2.2);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, dt * 2.2);
      rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetZ, dt * 2.2);
      const nextScale = THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, dt * 2.4);
      rootRef.current.scale.setScalar(nextScale);

      if (!reducedMotion) {
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          state.pointer.x * 0.28 + scrollProgress * Math.PI * 1.1,
          dt * 1.8
        );
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          -state.pointer.y * 0.18,
          dt * 1.8
        );
      }
    }

    if (reducedMotion) return;

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.28;
      coreRef.current.rotation.z = t * 0.12;
    }

    if (shellRef.current) {
      shellRef.current.rotation.y = -t * 0.18;
      shellRef.current.rotation.x = t * 0.11;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.36;
      ring1Ref.current.rotation.x = 1.15 + Math.sin(t * 0.4) * 0.08;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.26;
      ring2Ref.current.rotation.y = 0.6 + Math.cos(t * 0.35) * 0.1;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -0.75 + Math.sin(t * 0.28) * 0.08;
      ring3Ref.current.rotation.z = t * 0.18;
    }

    beaconRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const cfg = BEACON_CONFIG[i];
      const angle = t * cfg.speed + cfg.offset;
      mesh.position.x = Math.cos(angle) * cfg.radius;
      mesh.position.z = Math.sin(angle) * cfg.radius * Math.cos(cfg.tilt);
      mesh.position.y = Math.sin(angle) * cfg.radius * Math.sin(cfg.tilt);
      mesh.rotation.y = t * 1.4;
      mesh.rotation.x = t * 0.9;
    });
  });

  return (
    <group ref={rootRef} position={[2.25, 0.1, 0]}>
      {/* Inner Fresnel Energy Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.08, 4]} />
        <shaderMaterial
          vertexShader={CORE_VERTEX_SHADER}
          fragmentShader={CORE_FRAGMENT_SHADER}
          uniforms={coreUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Solid Dark Obsidian Inner Nucleus */}
      <mesh>
        <icosahedronGeometry args={[0.68, 2]} />
        <meshStandardMaterial
          color="#0a0418"
          metalness={0.92}
          roughness={0.18}
          emissive="#4c1d95"
          emissiveIntensity={0.45}
        />
      </mesh>

      {/* Faceted Crystalline Geodesic Shell */}
      <group ref={shellRef}>
        <lineSegments geometry={wireGeo}>
          <lineBasicMaterial color="#00d9ff" transparent opacity={0.52} />
        </lineSegments>
        <lineSegments geometry={outerPolyGeo}>
          <lineBasicMaterial color="#9d6bff" transparent opacity={0.28} />
        </lineSegments>
      </group>

      {/* Precision Gyroscope Rings */}
      <mesh ref={ring1Ref} rotation={[1.15, 0.3, 0]}>
        <torusGeometry args={[2.35, 0.014, 16, 128]} />
        <meshStandardMaterial
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={1.6}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.78}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[0.45, 0.6, 0]}>
        <torusGeometry args={[2.75, 0.012, 16, 128]} />
        <meshStandardMaterial
          color="#9d6bff"
          emissive="#9d6bff"
          emissiveIntensity={1.4}
          roughness={0.25}
          metalness={0.8}
          transparent
          opacity={0.62}
        />
      </mesh>

      <mesh ref={ring3Ref} rotation={[-0.75, 0.15, 0]}>
        <torusGeometry args={[3.15, 0.008, 12, 140]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.28} />
      </mesh>

      {/* Orbiting Data Beacons (representing Arya's 4 featured projects) */}
      {BEACON_CONFIG.map((cfg, i) => (
        <mesh
          key={cfg.color + i}
          ref={(el) => {
            beaconRefs.current[i] = el;
          }}
        >
          <octahedronGeometry args={[0.085, 0]} />
          <meshStandardMaterial
            color={cfg.color}
            emissive={cfg.color}
            emissiveIntensity={2.1}
            roughness={0.1}
            metalness={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}
