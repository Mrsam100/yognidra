import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Ring({ radius, tubeRadius, rotation, speedX, speedY, speedZ, score }) {
  const ref = useRef();
  const targetOpacity = useRef(0.12);
  const currentOpacity = useRef(0.12);

  const prevScore = useRef(score);
  if (prevScore.current !== score) {
    prevScore.current = score;
    targetOpacity.current = 0.08 + (score / 100) * 0.35;
  }

  useFrame((state) => {
    if (!ref.current) return;
    const speed = 0.1 + (score / 100) * 0.4;
    ref.current.rotation.x += speedX * speed * 0.01;
    ref.current.rotation.y += speedY * speed * 0.01;
    ref.current.rotation.z += speedZ * speed * 0.01;

    currentOpacity.current +=
      (targetOpacity.current - currentOpacity.current) * 0.02;
    ref.current.material.opacity = currentOpacity.current;

    // Color
    const s = score / 100;
    const r = 0.5 + s * 0.4;
    const g = 0.3 + s * 0.5;
    const b = 0.7 + s * 0.3;
    ref.current.material.color.setRGB(r, g, b);
  });

  return (
    <mesh ref={ref} rotation={rotation}>
      <torusGeometry args={[radius, tubeRadius, 16, 120]} />
      <meshBasicMaterial
        color="#7766cc"
        transparent
        opacity={0.12}
        side={THREE.DoubleSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

export default function EnergyRings({ score }) {
  return (
    <group>
      <Ring
        radius={2.2}
        tubeRadius={0.004}
        rotation={[0.4, 0, 0.2]}
        speedX={1}
        speedY={0.5}
        speedZ={0.3}
        score={score}
      />
      <Ring
        radius={2.5}
        tubeRadius={0.003}
        rotation={[1.2, 0.5, 0]}
        speedX={0.3}
        speedY={0.8}
        speedZ={0.5}
        score={score}
      />
      <Ring
        radius={2.8}
        tubeRadius={0.003}
        rotation={[0.8, 1.0, 0.6]}
        speedX={0.5}
        speedY={0.3}
        speedZ={0.7}
        score={score}
      />
    </group>
  );
}
