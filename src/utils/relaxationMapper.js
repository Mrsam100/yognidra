import * as THREE from 'three';

const COLOR_STOPS = [
  { stop: 0, color: new THREE.Color('#ff2233') },
  { stop: 25, color: new THREE.Color('#ff8844') },
  { stop: 50, color: new THREE.Color('#00ccbb') },
  { stop: 75, color: new THREE.Color('#8844ff') },
  { stop: 100, color: new THREE.Color('#e8e0ff') },
];

const GLOW_STOPS = [
  { stop: 0, color: new THREE.Color('#ff4444') },
  { stop: 25, color: new THREE.Color('#ffaa55') },
  { stop: 50, color: new THREE.Color('#44eedd') },
  { stop: 75, color: new THREE.Color('#aa66ff') },
  { stop: 100, color: new THREE.Color('#ffffff') },
];

function interpolateColorStops(stops, score) {
  const s = Math.max(0, Math.min(100, score));
  for (let i = 0; i < stops.length - 1; i++) {
    if (s <= stops[i + 1].stop) {
      const t = (s - stops[i].stop) / (stops[i + 1].stop - stops[i].stop);
      return new THREE.Color().lerpColors(stops[i].color, stops[i + 1].color, t);
    }
  }
  return stops[stops.length - 1].color.clone();
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function getVisualParams(score) {
  const s = Math.max(0, Math.min(100, score));
  const t = s / 100;

  return {
    primaryColor: interpolateColorStops(COLOR_STOPS, s),
    glowColor: interpolateColorStops(GLOW_STOPS, s),
    amplitude: lerp(0.35, 0.04, t),
    frequency: lerp(1.2, 3.5, t),
    pulseSpeed: lerp(0.6, 0.15, t),
    brightness: lerp(0.45, 1.3, t),
    particleOpacity: lerp(0.25, 0.6, t),
    particleSpeed: lerp(0.4, 0.08, t),
    ringOpacity: lerp(0.12, 0.4, t),
    ringSpeed: lerp(0.15, 0.5, t),
    bloomIntensity: lerp(1.0, 2.5, t),
  };
}

export function getFocusLevel(score) {
  if (score <= 30) return 'Highly Distracted';
  if (score <= 60) return 'Partially Focused';
  if (score <= 85) return 'Deep Focus';
  return 'Meditative Flow State';
}

export function getFocusDescription(score) {
  if (score <= 30) {
    return 'Neural activity indicates significant cognitive scatter. The prefrontal cortex shows irregular oscillation patterns consistent with divided attention and elevated beta-wave interference.';
  }
  if (score <= 60) {
    return 'Emerging coherence in neural oscillations. Alpha-wave activity is rising but not yet dominant. The mind is transitioning between external stimulus response and internal focus.';
  }
  if (score <= 85) {
    return 'Strong alpha-theta wave coupling detected. The default mode network is quieting, and attentional circuits show sustained engagement characteristic of deep meditative absorption.';
  }
  return 'Optimal neural coherence achieved. Gamma-wave synchrony across cortical regions indicates a state of unified awareness. The mind rests in effortless, non-dual attention.';
}

export function getYogaSuggestion(score) {
  if (score <= 30) {
    return {
      name: 'Balasana + Guided Breathing',
      duration: '5 min',
      description:
        'Begin with Child\'s Pose to ground scattered energy. Follow with 4-7-8 guided breathing to activate the parasympathetic nervous system and reduce cortisol levels.',
      intensity: 'Gentle',
    };
  }
  if (score <= 60) {
    return {
      name: 'Nadi Shodhana + Body Scan',
      duration: '10 min',
      description:
        'Alternate nostril breathing to balance left-right hemispheric activity, followed by a progressive body scan to deepen interoceptive awareness and consolidate focus.',
      intensity: 'Moderate',
    };
  }
  if (score <= 85) {
    return {
      name: 'Yoga Nidra (Short Session)',
      duration: '20 min',
      description:
        'A structured Yoga Nidra rotation of consciousness. Your current neural state is ideal for entering the hypnagogic threshold between waking and sleep.',
      intensity: 'Deep',
    };
  }
  return {
    name: 'Silent Awareness / Advanced Yoga Nidra',
    duration: '30+ min',
    description:
      'Maintain the current state of effortless awareness. Advanced Yoga Nidra with sankalpa integration. No guided instruction needed — the mind has become its own teacher.',
    intensity: 'Transcendent',
  };
}

export function getRelaxationData(score) {
  const s = Math.max(0, Math.min(100, Math.round(score)));
  return {
    score: s,
    focusLevel: getFocusLevel(s),
    description: getFocusDescription(s),
    suggestion: getYogaSuggestion(s),
    visuals: getVisualParams(s),
  };
}
