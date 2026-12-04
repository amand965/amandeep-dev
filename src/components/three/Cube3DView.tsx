import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const CUBE_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const CUBE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    vec3 n = normalize(vNormal);
    float fresnel = pow(1.0 - max(dot(n, vec3(0.0, 0.0, 1.0)), 0.0), 2.0);

    vec3 c1 = vec3(0.039, 0.271, 1.0);   // #0a45ff
    vec3 c2 = vec3(0.133, 0.827, 0.933); // #22d3ee
    vec3 c3 = vec3(0.659, 0.333, 0.969); // #a855f7
    vec3 c4 = vec3(1.0, 0.282, 0.161);   // #ff4829

    float wave = 0.5 + 0.5 * sin(vWorldPos.x * 2.4 + vWorldPos.y * 2.1 + uTime * 1.1 + uPointer.x * 1.8);
    float wave2 = 0.5 + 0.5 * cos(vWorldPos.z * 2.6 - vWorldPos.y * 1.8 - uTime * 0.8 + uPointer.y * 1.5);

    vec3 base = mix(mix(c1, c2, wave), mix(c3, c4, wave2), 0.5 + 0.5 * sin(uTime * 0.6));
    vec3 obsidian = vec3(0.06, 0.06, 0.09);

    vec3 col = mix(obsidian, base, 0.35 + fresnel * 0.65);
    col += vec3(1.0, 0.97, 0.94) * pow(fresnel, 3.0) * 0.65;

    float alpha = clamp(0.68 + fresnel * 0.32, 0.0, 0.96);
    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

interface CubeRigProps {
  scale?: number;
  position?: [number, number, number];
}

function CubeRig({ scale = 1, position = [0, 0, 0] }: CubeRigProps) {
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  const outerEdgesGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.58, 1.58, 1.58)),
    [],
  );
  const innerEdgesGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(0.84, 0.84, 0.84)),
    [],
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uPointer.value.lerp(state.pointer, Math.min(1, delta * 5));
    }
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.45;
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        0.42 - state.pointer.y * 0.25,
        Math.min(1, delta * 4),
      );
      outerRef.current.position.y = position[1] + Math.sin(t * 1.4) * 0.06;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.85;
      innerRef.current.rotation.x += delta * 0.55;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.4;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.32;
    }
  });

  return (
    <group position={position} scale={scale}>
      <group ref={outerRef}>
        <RoundedBox args={[1.48, 1.48, 1.48]} radius={0.12} smoothness={4}>
          <shaderMaterial
            ref={matRef}
            vertexShader={CUBE_VERT}
            fragmentShader={CUBE_FRAG}
            uniforms={uniforms}
            transparent
          />
        </RoundedBox>

        <lineSegments geometry={outerEdgesGeo}>
          <lineBasicMaterial color="#22d3ee" transparent opacity={0.75} />
        </lineSegments>

        <mesh ref={innerRef}>
          <boxGeometry args={[0.82, 0.82, 0.82]} />
          <meshStandardMaterial
            color="#171412"
            emissive="#a855f7"
            emissiveIntensity={0.55}
            metalness={0.85}
            roughness={0.2}
          />
          <lineSegments geometry={innerEdgesGeo}>
            <lineBasicMaterial color="#ff4829" transparent opacity={0.9} />
          </lineSegments>
        </mesh>
      </group>

      <mesh ref={ringARef} rotation={[1.05, 0.35, 0]}>
        <torusGeometry args={[1.65, 0.015, 16, 120]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ringBRef} rotation={[-0.95, -0.4, 0.4]}>
        <torusGeometry args={[1.86, 0.012, 16, 120]} />
        <meshBasicMaterial color="#ff4829" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

interface Cube3DViewProps {
  interactive?: boolean;
  compact?: boolean;
}

export function Cube3DView({ interactive = false, compact = false }: Cube3DViewProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.15, compact ? 4.2 : 4.6], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
    >
      <color attach="background" args={['#09090d']} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 4]} intensity={1.8} color="#22d3ee" />
      <directionalLight position={[-4, -3, 2]} intensity={1.2} color="#ff4829" />
      <Suspense fallback={null}>
        <CubeRig
          scale={compact ? 0.92 : 1.05}
          position={compact ? [0, 0.06, 0] : [0.55, 0, 0]}
        />
        <Sparkles
          count={compact ? 36 : 72}
          scale={[4.8, 4.8, 3]}
          size={compact ? 1.8 : 2.3}
          speed={0.35}
          color="#22d3ee"
          opacity={0.55}
        />
      </Suspense>
      {interactive && <OrbitControls enableZoom={false} enablePan={false} />}
    </Canvas>
  );
}
