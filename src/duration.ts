// ts-utils (owen-sys-mur): Minimal dependencies, kept intentionally small.
export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}
