export type Star = { x: number; y: number; r: number; delay: number }

// Seeded pseudo-random generator: stars are always the same and rendering stays pure.
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export function makeStars(seed: number, count: number, width: number, height: number): Star[] {
  const rand = seeded(seed)
  return Array.from({ length: count }, () => ({
    x: rand() * width,
    y: rand() * height,
    r: 0.6 + rand() * 1.6,
    delay: rand() * 4,
  }))
}
