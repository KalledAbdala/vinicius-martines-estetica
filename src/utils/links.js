const ALLOWED_PROTOCOLS = new Set(["https:"]);

export function safeExternalUrl(value) {
  try {
    const url = new URL(value);
    return ALLOWED_PROTOCOLS.has(url.protocol) ? url.href : "#";
  } catch {
    return "#";
  }
}
