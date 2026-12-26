// Colour profiles: how the finished picture is developed for each kind of light.
//
// exposure    scene brightness (ACES input)
// contrast    around mid grey, in display space
// saturation  1 = as rendered
// temperature white balance, -1 cool .. 1 warm
// shadows / highlights   gentle tints of the dark and bright ends
// bloom       strength, threshold (scene units), knee, spread (0..1)
// rays        strength of sun shafts; mist: ground mist density; haze: hot-road shimmer
export const LOOKS = {
  morning: { exposure: 0.70, contrast: 1.08, saturation: 1.12, temperature: 0.10, shadows: [0.97, 1.0, 1.05], highlights: [1.03, 1.0, 0.96], bloom: [0.055, 2.2, 1.2, 0.62], rays: 0.20, mist: 0.9, haze: 0, vignette: 0.2 },
  noon:    { exposure: 0.56, contrast: 1.10, saturation: 1.14, temperature: 0.0, shadows: [0.98, 1.0, 1.03], highlights: [1.0, 1.0, 1.0], bloom: [0.045, 3.0, 1.5, 0.55], rays: 0.09, mist: 0, haze: 1, vignette: 0.18 },
  golden:  { exposure: 0.74, contrast: 1.09, saturation: 1.10, temperature: 0.26, shadows: [0.95, 0.99, 1.07], highlights: [1.05, 1.0, 0.93], bloom: [0.07, 2.0, 1.2, 0.68], rays: 0.24, mist: 0.35, haze: 0.25, vignette: 0.22 },
  night:   { exposure: 0.85, contrast: 1.06, saturation: 1.10, temperature: -0.10, shadows: [0.94, 0.99, 1.10], highlights: [1.03, 1.0, 0.97], bloom: [0.10, 1.0, 0.7, 0.72], rays: 0, mist: 0.6, haze: 0, vignette: 0.26 },
  overcast:{ exposure: 1.10, contrast: 1.09, saturation: 1.10, temperature: -0.05, shadows: [0.98, 1.0, 1.03], highlights: [1.0, 1.0, 1.0], bloom: [0.05, 1.7, 1.0, 0.6], rays: 0, mist: 0.5, haze: 0, vignette: 0.2 },
  rain:    { exposure: 1.10, contrast: 1.08, saturation: 1.05, temperature: -0.12, shadows: [0.97, 1.0, 1.05], highlights: [0.99, 1.0, 1.01], bloom: [0.07, 1.5, 1.0, 0.7], rays: 0, mist: 1.3, haze: 0, vignette: 0.22 },
  showcase:{ exposure: 0.80, contrast: 1.10, saturation: 1.08, temperature: 0.03, shadows: [0.97, 0.99, 1.05], highlights: [1.02, 1.0, 0.98], bloom: [0.06, 1.6, 0.9, 0.6], rays: 0, mist: 0, haze: 0, vignette: 0.32 },
};

export function lookFor(timeId, weather) {
  const base = LOOKS[timeId] || LOOKS.golden;
  if (timeId === 'night') return weather.wet ? { ...base, mist: 1.2, bloom: [0.12, 0.95, 0.7, 0.76] } : base;
  if (weather.wet) return LOOKS.rain;
  return weather.cloud > 0.7 ? LOOKS.overcast : base;
}

// temperature -> linear gains, green held steady
export const whiteBalance = (t) => [1 + 0.10 * t, 1, 1 - 0.13 * t];
