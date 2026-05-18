const DEOBFUSCATION_MAP = {
  hxxp: 'http',
  hxxps: 'https',
  '[.]': '.',
  '(.)': '.',
  '{.}': '.',
} as const;

const PROTOCOL_PATTERN = /^[a-z][a-z0-9+\-.]*:\/\//i;
const PORT_PATTERN = /:\d+$/;
const PORT_AND_PATH_PATTERN = /:\d+.*$/;

function deobfuscate(value: string): string {
  return Object.entries(DEOBFUSCATION_MAP).reduce(
    (acc, [obfuscated, clean]) =>
      acc.replace(new RegExp(escapeRegex(obfuscated), 'gi'), clean),
    value,
  );
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Normalizes a domain IOC value.
 * - Deobfuscates hxxp, [.], etc.
 * - Removes protocol prefix.
 * - Lowercases the result.
 * - Strips port and path.
 * - Does NOT collapse subdomains into root domain.
 */
export function normalizeDomain(value: string): string {
  const deobfuscated = deobfuscate(value.trim());
  const withoutProtocol = deobfuscated.replace(PROTOCOL_PATTERN, '');
  const withoutPortAndPath = withoutProtocol
    .split('/')[0]
    .replace(PORT_PATTERN, '');
  return withoutPortAndPath.toLowerCase();
}

/**
 * Normalizes an IP address IOC value.
 * - Deobfuscates [.] separators.
 * - Lowercases (for IPv6 consistency).
 * - Strips port suffix.
 */
export function normalizeIp(value: string): string {
  const deobfuscated = deobfuscate(value.trim());
  const withoutPort = deobfuscated.replace(PORT_AND_PATH_PATTERN, '');
  return withoutPort.toLowerCase();
}

/**
 * Normalizes a URL IOC value.
 * - Deobfuscates hxxp, [.], etc.
 * - Lowercases scheme and host.
 * - Preserves path, query, and fragment as-is.
 */
export function normalizeUrl(value: string): string {
  const deobfuscated = deobfuscate(value.trim());
  try {
    const parsed = new URL(deobfuscated);
    parsed.hostname = parsed.hostname.toLowerCase();
    parsed.protocol = parsed.protocol.toLowerCase();
    return parsed.toString();
  } catch {
    return deobfuscated.toLowerCase();
  }
}
