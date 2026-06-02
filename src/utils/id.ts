let seq = 0;
export function generateId(prefix: string): string {
  const now = Date.now().toString(36);
  seq = (seq + 1) % 10000;
  return `${prefix}_${now}_${seq.toString(36).padStart(4, '0')}`;
}
