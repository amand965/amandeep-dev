import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sparkles, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const VERT = /* glsl */ `
  uniform sampler2D uDepthMap;
  uniform float uDepthScale;
  uniform float uTime;

  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vViewNormal;

  void main() {
    vUv = uv;
    float depth = texture2D(uDepthMap, uv).r;
    vDepth = depth;

    // Estimate surface normal from depth gradient so rim lighting hugs facial & coat contours
    vec2 stepUv = vec2(1.0 / 320.0, 1.0 / 384.0);
    float dL = texture2D(uDepthMap, uv - vec2(stepUv.x, 0.0)).r;
    float dR = texture2D(uDepthMap, uv + vec2(stepUv.x, 0.0)).r;
    float dD = texture2D(uDepthMap, uv - vec2(0.0, stepUv.y)).r;
    float dU = texture2D(uDepthMap, uv + vec2(0.0, stepUv.y)).r;
    vec3 reliefNormal = normalize(vec3((dL - dR) * 3.2, (dD - dU) * 3.2, 1.0));
    vViewNormal = normalize(normalMatrix * reliefNormal);

    vec3 displaced = position;
    float breath = 1.0 + sin(uTime * 1.2) * 0.04;
    displaced.z += depth * uDepthScale * breath;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const FRAG = /* glsl */ `
  uniform sampler2D uColorMap;
  uniform vec2 uPointer;
  uniform float uTime;

  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vViewNormal;

  void main() {
    // Subtle parallax UV shift driven by pointer and depth
    vec2 parallaxUv = clamp(vUv + uPointer * (vDepth - 0.35) * 0.022, 0.001, 0.999);
    vec4 tex = texture2D(uColorMap, parallaxUv);

    if (tex.a < 0.04) discard;

    vec3 n = normalize(vViewNormal);
    float fresnel = pow(1.0 - max(dot(n, vec3(0.0, 0.0, 1.0)), 0.0), 2.4);

    // Multicolor studio rim highlights matching the portfolio palette
    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 violet = vec3(0.659, 0.333, 0.969);
    vec3 coral = vec3(1.0, 0.282, 0.161);

    float rimMix = 0.5 + 0.5 * sin(vUv.y * 4.2 + uTime * 0.9);
    vec3 rimColor = mix(mix(cyan, violet, rimMix), coral, smoothstep(0.35, 0.9, vUv.x));

    vec3 col = tex.rgb + rimColor * fresnel * 0.42;

    gl_FragColor = vec4(col, tex.a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

interface PortraitMeshProps {
  scale?: number;
  depthScale?: number;
  position?: [number, number, number];
}

function PortraitReliefMesh({ scale = 1, depthScale = 0.48, position = [0, -0.05, 0] }: PortraitMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const [colorMap, depthMap] = useTexture([
    `${import.meta.env.BASE_URL}images/portrait.webp`,
    `${import.meta.env.BASE_URL}images/portrait-depth.png`,
  ]);

  useEffect(() => {
    colorMap.colorSpace = THREE.SRGBColorSpace;
    colorMap.needsUpdate = true;
    depthMap.colorSpace = THREE.NoColorSpace;
    depthMap.needsUpdate = true;
  }, [colorMap, depthMap]);

  const uniforms = useMemo(
    () => ({
      uColorMap: { value: colorMap },
      uDepthMap: { value: depthMap },
      uDepthScale: { value: depthScale },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uTime: { value: 0 },
    }),
    [colorMap, depthMap, depthScale],
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uPointer.value.lerp(state.pointer, Math.min(1, delta * 6));
    }
    if (groupRef.current) {
      const targetRotY = state.pointer.x * 0.28 + Math.sin(t * 0.45) * 0.08;
      const targetRotX = -state.pointer.y * 0.14 + Math.cos(t * 0.35) * 0.03;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, Math.min(1, delta * 4.5));
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, Math.min(1, delta * 4.5));
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.35;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.28;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <mesh>
        <planeGeometry args={[2.1, 2.52, 160, 192]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={VERT}
          fragmentShader={FRAG}
          uniforms={uniforms}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Orbital framing halos behind the 3D cutout */}
      <mesh ref={ringARef} position={[0, 0.08, -0.35]} rotation={[0.35, -0.25, 0]}>
        <torusGeometry args={[1.38, 0.014, 16, 120]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.65} />
      </mesh>
      <mesh ref={ringBRef} position={[0, 0.08, -0.45]} rotation={[-0.4, 0.3, 0.5]}>
        <torusGeometry args={[1.55, 0.012, 16, 120]} />
        <meshBasicMaterial color="#ff4829" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

interface Portrait3DViewProps {
  interactive?: boolean;
  compact?: boolean;
}

export function Portrait3DView({ interactive = false, compact = false }: Portrait3DViewProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.05, compact ? 3.55 : 4.1], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
    >
      <color attach="background" args={['#09090d']} />
      <Suspense fallback={null}>
        <PortraitReliefMesh
          scale={compact ? 0.96 : 1.08}
          depthScale={compact ? 0.44 : 0.52}
          position={compact ? [0, -0.02, 0] : [0.45, -0.08, 0]}
        />
        <Sparkles
          count={compact ? 36 : 70}
          scale={[4.5, 4.5, 2.5]}
          size={compact ? 1.8 : 2.4}
          speed={0.35}
          color="#22d3ee"
          opacity={0.55}
        />
      </Suspense>
      {interactive && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2 - 0.45}
          maxPolarAngle={Math.PI / 2 + 0.45}
          minAzimuthAngle={-0.65}
          maxAzimuthAngle={0.65}
        />
      )}
    </Canvas>
  );
}

useTexture.preload(`${import.meta.env.BASE_URL}images/portrait.webp`);
useTexture.preload(`${import.meta.env.BASE_URL}images/portrait-depth.png`);
