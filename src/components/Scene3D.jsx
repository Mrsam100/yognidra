import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import NeuralOrb from './NeuralOrb';
import ParticleField from './ParticleField';
import EnergyRings from './EnergyRings';

function SceneContents({ score }) {
  return (
    <>
      <color attach="background" args={['#020206']} />
      <fog attach="fog" args={['#020206', 6, 22]} />

      <ambientLight intensity={0.12} />
      <pointLight position={[5, 5, 5]} intensity={0.4} color="#7777ff" />
      <pointLight position={[-5, -3, 3]} intensity={0.2} color="#ff7744" />
      <pointLight position={[0, -5, 2]} intensity={0.1} color="#44ddcc" />

      <Float speed={0.6} rotationIntensity={0.12} floatIntensity={0.2}>
        <NeuralOrb score={score} />
        <EnergyRings score={score} />
      </Float>

      <ParticleField score={score} />

      <EffectComposer multisampling={4}>
        <Bloom
          luminanceThreshold={0.1}
          luminanceSmoothing={0.95}
          intensity={2.0}
          mipmapBlur
          radius={0.85}
        />
        <Vignette eskil={false} offset={0.02} darkness={0.75} />
      </EffectComposer>
    </>
  );
}

export default function Scene3D({ score }) {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 55 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
      >
        <Suspense fallback={null}>
          <SceneContents score={score} />
        </Suspense>
      </Canvas>
    </div>
  );
}
