"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Real particle field — position attribute-driven. 50k points, GPU-friendly.
 * Physics is deterministic per-vertex via seeded noise so nothing needs a
 * per-frame CPU update; the GPU alone evolves position and colour.
 */

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uGravity;
  uniform float uSpread;
  attribute float aSeed;
  varying float vLife;

  float hash(float n) { return fract(sin(n) * 43758.5453); }

  void main() {
    float s = aSeed;
    float t = uTime * 0.3;
    vec3 seed = vec3(hash(s), hash(s + 1.7), hash(s + 3.3));
    vec3 offset = (seed - 0.5) * uSpread;

    float angle = t + hash(s + t) * 6.283;
    vec3 flow = vec3(cos(angle), sin(angle * 0.7), sin(angle));
    vec3 pos = offset + flow * (0.5 + hash(s) * 1.5);

    pos -= normalize(pos + 1e-4) * uGravity * 0.5;

    vLife = fract(t * 0.5 + hash(s));

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (300.0 / -mv.z);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vLife;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = dot(c, c);
    if (d > 0.25) discard;
    float alpha = smoothstep(0.25, 0.05, d);
    vec3 col = mix(uColorA, uColorB, vLife);
    gl_FragColor = vec4(col, alpha * 0.85);
  }
`;

type Props = {
  count: number;
  size: number;
  gravity: number;
  spread: number;
  colorA: string;
  colorB: string;
};

export default function ParticleField(props: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 55 }}
      gl={{ antialias: true, alpha: false }}
      dpr={[1, 2]}
      style={{ position: "fixed", inset: 0 }}
    >
      <color attach="background" args={["#000000"]} />
      <Particles {...props} />
    </Canvas>
  );
}

function Particles({ count, size, gravity, spread, colorA, colorB }: Props) {
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3); // zeros; shader computes real pos
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) seeds[i] = Math.random() * 1000;
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    return g;
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: size },
      uGravity: { value: gravity },
      uSpread: { value: spread },
      uColorA: { value: new THREE.Color(colorA) },
      uColorB: { value: new THREE.Color(colorB) },
    }),
    []
  );

  useMemo(() => {
    uniforms.uSize.value = size;
    uniforms.uGravity.value = gravity;
    uniforms.uSpread.value = spread;
    uniforms.uColorA.value.set(colorA);
    uniforms.uColorB.value.set(colorB);
  }, [size, gravity, spread, colorA, colorB, uniforms]);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <points ref={ref} geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        args={[
          {
            uniforms,
            vertexShader,
            fragmentShader,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          },
        ]}
      />
    </points>
  );
}
