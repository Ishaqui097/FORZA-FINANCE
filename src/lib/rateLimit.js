const ipLogs = new Map();

export function checkRateLimit(ip, maxPerHour = 10) {
  const now = Date.now();
  const cutoff = now - 3600 * 1000;
  const existing = (ipLogs.get(ip) || []).filter((ts) => ts > cutoff);
  if (existing.length >= maxPerHour) {
    ipLogs.set(ip, existing);
    return false;
  }
  existing.push(now);
  ipLogs.set(ip, existing);
  return true;
}
