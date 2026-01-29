import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ParticleField({ score }) {
  const pointsRef = useRef();
  const count = 1800;

  const { positions, sizes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3.5 + Math.random() * 14;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      sz[i] = 0.01 + Math.random() * 0.04;
    }
    return { positions: pos, sizes: sz };
  }, []);

  const targetOpacity = useRef(0.3);
  const currentOpacity = useRef(0.3);

  const prevScore = useRef(score);
  if (prevScore.current !== score) {
    prevScore.current = score;
    targetOpacity.current = 0.2 + (score / 100) * 0.5;
  }

  useFrame((state) => {
    if (!pointsRef.current) return;

    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.008;
    pointsRef.current.rotation.x = Math.sin(t * 0.005) * 0.05;

    currentOpacity.current +=
      (targetOpacity.current - currentOpacity.current) * 0.02;
    pointsRef.current.material.opacity = currentOpacity.current;

    // Color shift
    const s = score / 100;
    const r = 0.4 + s * 0.3;
    const g = 0.4 + s * 0.4;
    const b = 0.6 + s * 0.4;
    pointsRef.current.material.color.setRGB(r, g, b);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#8888cc"
        transparent
        opacity={0.3}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
