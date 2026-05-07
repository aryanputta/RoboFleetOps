export const nowIso = (): string => new Date().toISOString();

export const ageMs = (timestamp: string): number => {
  return Date.now() - new Date(timestamp).getTime();
};
