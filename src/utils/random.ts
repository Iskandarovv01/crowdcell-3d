export function randomRange(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export function pickOne<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function chance(probability: number) {
  return Math.random() < probability;
}
