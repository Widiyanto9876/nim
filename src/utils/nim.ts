export function sanitizeDigits(input: string): string {
  return (input || '').replace(/\D/g, '');
}

export function triangleLinesFromNim(nim: string): string[] {
  const digits = sanitizeDigits(nim);
  if (!digits) return [];
  const lastDigit = Number(digits.slice(-1));
  const h = isNaN(lastDigit) ? 0 : lastDigit;
  const lines: string[] = [];
  for (let i = 1; i <= h; i++) {
    const row = Array.from({ length: i }, (_, k) => String(k + 1)).join(' ');
    lines.push(row);
  }
  return lines;
}

export function arithmeticSeriesFromNim(nim: string, count = 10): number[] {
  const digits = sanitizeDigits(nim);
  if (!digits) return [];
  const start = Number(digits.slice(-2)) || 0; // 2 digit terakhir
  const thirdFromBack = Number(digits.slice(-3, -2)) || 0; // digit ke-3 dari belakang
  const step = thirdFromBack + 1;
  const res: number[] = [];
  for (let i = 0; i < count; i++) {
    res.push(start + step * i);
  }
  return res;
}

export function primesUpToFromNim(nim: string): number[] {
  const digits = sanitizeDigits(nim);
  if (!digits) return [];
  const lastTwo = Number(digits.slice(-2)) || 0;
  const limit = lastTwo + 10;
  return primesUpTo(limit);
}

function primesUpTo(n: number): number[] {
  if (n < 2) return [];
  const sieve = new Array<boolean>(n + 1).fill(true);
  sieve[0] = false;
  sieve[1] = false;
  for (let p = 2; p * p <= n; p++) {
    if (sieve[p]) {
      for (let m = p * p; m <= n; m += p) sieve[m] = false;
    }
  }
  const res: number[] = [];
  for (let i = 2; i <= n; i++) if (sieve[i]) res.push(i);
  return res;
}