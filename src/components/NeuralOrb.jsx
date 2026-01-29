import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getVisualParams } from '../utils/relaxationMapper';

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uAmplitude;
  uniform float uFrequency;
  uniform float uPulseSpeed;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;
  varying vec2 vUv;

  //
  // Simplex 3D Noise (Stefan Gustavson / Ian McEwan)
  //
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vec3 pos = position;
    vUv = uv;

    float t = uTime * 0.2;

    // Multi-octave noise
    float n1 = snoise(pos * uFrequency + t) * uAmplitude;
    float n2 = snoise(pos * uFrequency * 2.0 + t * 1.3) * uAmplitude * 0.4;
    float n3 = snoise(pos * uFrequency * 4.0 + t * 0.7) * uAmplitude * 0.15;

    float totalNoise = n1 + n2 + n3;

    // Breathing pulse
    float pulse = sin(uTime * uPulseSpeed) * 0.05 + sin(uTime * uPulseSpeed * 0.5) * 0.025;

    float displacement = totalNoise + pulse;
    pos += normal * displacement;

    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewPosition = -mvPosition.xyz;
    vDisplacement = totalNoise;

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uGlowColor;
  uniform float uBrightness;
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;
  varying vec2 vUv;

  void main() {
    vec3 viewDir = normalize(vViewPosition);

    // Fresnel rim — stronger for more dramatic glow
    float fresnel = pow(1.0 - abs(dot(viewDir, vNormal)), 2.5);

    // Map displacement to color
    float colorMix = smoothstep(-0.25, 0.25, vDisplacement);
    vec3 baseColor = mix(uColor1, uColor2, colorMix);

    // Subtle iridescence with shifting hue bands
    float iridescence = sin(vDisplacement * 14.0 + uTime * 0.4) * 0.07;
    float iridescence2 = cos(vDisplacement * 8.0 - uTime * 0.3) * 0.04;
    baseColor += vec3(iridescence, iridescence2, iridescence * 0.5);

    // Glow contribution at rim
    vec3 glow = uGlowColor * fresnel * 0.9;

    // Combine
    vec3 finalColor = baseColor * uBrightness + glow;

    // Soft inner radiance
    finalColor += uColor2 * 0.1 * (1.0 - fresnel);

    // Subtle surface shimmer
    float shimmer = sin(vUv.x * 60.0 + uTime * 2.0) * sin(vUv.y * 60.0 - uTime * 1.5) * 0.015;
    finalColor += shimmer * uBrightness;

    float alpha = 0.9 + fresnel * 0.1;

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

// Inner core glow shader
const coreFragShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uIntensity;

  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - abs(dot(viewDir, vNormal)), 1.5);

    float pulse = 0.85 + sin(uTime * 0.8) * 0.1 + sin(uTime * 1.3) * 0.05;

    vec3 col = uColor * uIntensity * pulse;
    col += uColor * fresnel * 0.5;

    float alpha = (0.3 + fresnel * 0.5) * pulse;

    gl_FragColor = vec4(col, alpha);
  }
`;

const coreVertShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export default function NeuralOrb({ score }) {
  const meshRef = useRef();
  const coreRef = useRef();

  const targetParams = useRef(getVisualParams(score));
  const currentParams = useRef({ ...targetParams.current });

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uAmplitude: { value: 0.35 },
          uFrequency: { value: 1.2 },
          uPulseSpeed: { value: 0.6 },
          uColor1: { value: new THREE.Color('#ff2233') },
          uColor2: { value: new THREE.Color('#ff8844') },
          uGlowColor: { value: new THREE.Color('#ff4444') },
          uBrightness: { value: 0.45 },
        },
        transparent: true,
        side: THREE.FrontSide,
        depthWrite: true,
      }),
    []
  );

  const coreMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: coreVertShader,
        fragmentShader: coreFragShader,
        uniforms: {
          uColor: { value: new THREE.Color('#ff6644') },
          uTime: { value: 0 },
          uIntensity: { value: 0.6 },
        },
        transparent: true,
        side: THREE.FrontSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.5, 64), []);
  const coreGeometry = useMemo(() => new THREE.IcosahedronGeometry(0.7, 32), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const target = targetParams.current;
    const current = currentParams.current;
    const lerpFactor = 0.025;

    // Smooth lerp all visual parameters
    current.amplitude += (target.amplitude - current.amplitude) * lerpFactor;
    current.frequency += (target.frequency - current.frequency) * lerpFactor;
    current.pulseSpeed += (target.pulseSpeed - current.pulseSpeed) * lerpFactor;
    current.brightness += (target.brightness - current.brightness) * lerpFactor;

    material.uniforms.uTime.value = t;
    material.uniforms.uAmplitude.value = current.amplitude;
    material.uniforms.uFrequency.value = current.frequency;
    material.uniforms.uPulseSpeed.value = current.pulseSpeed;
    material.uniforms.uBrightness.value = current.brightness;

    // Color lerp
    material.uniforms.uColor1.value.lerp(target.primaryColor, lerpFactor);
    material.uniforms.uColor2.value.lerp(target.glowColor, lerpFactor * 0.8);
    material.uniforms.uGlowColor.value.lerp(target.glowColor, lerpFactor * 0.6);

    // Inner core updates
    coreMaterial.uniforms.uTime.value = t;
    coreMaterial.uniforms.uColor.value.lerp(target.glowColor, lerpFactor * 0.5);
    coreMaterial.uniforms.uIntensity.value +=
      (current.brightness * 0.7 - coreMaterial.uniforms.uIntensity.value) * lerpFactor;

    // Subtle rotation
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.05;
      meshRef.current.rotation.x = Math.sin(t * 0.03) * 0.1;
    }
  });

  // Update target when score changes
  const prevScore = useRef(score);
  if (prevScore.current !== score) {
    prevScore.current = score;
    targetParams.current = getVisualParams(score);
  }

  return (
    <group ref={meshRef}>
      <mesh geometry={geometry} material={material} />
      <mesh ref={coreRef} geometry={coreGeometry} material={coreMaterial} />
    </group>
  );
}
