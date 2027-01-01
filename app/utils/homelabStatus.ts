// null means that server's number is missing, so it shows as having no signal.
export interface HomelabReadings {
  denialUptimeDays: number | null;
  denialCpuPercent: number | null;
  angerTempC: number | null;
  bargainingMemoryPercent: number | null;
  monteroStoragePercent: number | null;
}

export interface HomelabStatus extends HomelabReadings {
  updatedAt: number;
}

const LIMITS: Record<keyof HomelabReadings, number> = {
  denialUptimeDays: 99999,
  denialCpuPercent: 100,
  angerTempC: 150,
  bargainingMemoryPercent: 100,
  monteroStoragePercent: 100,
};

// Keeps only the known numbers; returns null if any is missing or invalid.
export function parseReadings(data: unknown): HomelabReadings | null {
  if (typeof data !== 'object' || data === null) return null;
  const input = data as Record<string, unknown>;
  const readings: Record<string, number | null> = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    // CPU was added later, so older readings don't have it.
    const value =
      key === 'denialCpuPercent' ? (input[key] ?? null) : input[key];
    const isValid =
      value === null ||
      (typeof value === 'number' && value >= 0 && value <= max);
    if (!isValid) return null;
    readings[key] = value;
  }
  return readings as unknown as HomelabReadings;
}
