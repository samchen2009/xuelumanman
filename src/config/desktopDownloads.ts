const extensions = {
  "macos-arm64": "dmg",
  "macos-x64": "dmg",
  "windows-x64": "msi",
} as const;

export type DesktopDownloadTarget = keyof typeof extensions;

export interface DesktopDownloads {
  version: string;
  urls: Map<DesktopDownloadTarget, string>;
}

function isTarget(value: unknown): value is DesktopDownloadTarget {
  return typeof value === "string" && Object.hasOwn(extensions, value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function parseDesktopDownloads(value: unknown): DesktopDownloads | null {
  if (!isRecord(value) || value.schemaVersion !== 1 || value.preview !== true) return null;
  const { version, packages } = value;
  const parts = typeof version === "string" && /^(0|[1-9][0-9]{0,2})\.(0|[1-9][0-9]{0,2})\.[05]$/.exec(version);
  if (!parts || parts[0] !== version || Number(parts[1]) > 255 || Number(parts[2]) > 255 ||
      !Array.isArray(packages) || packages.length !== Object.keys(extensions).length) return null;

  const urls = new Map<DesktopDownloadTarget, string>();
  for (const item of packages) {
    if (!isRecord(item) || !isTarget(item.target) || urls.has(item.target)) return null;
    const { target, url, bytes, sha256 } = item;
    const expectedUrl = `https://api.xuelumanman.com/releases/StudyRoad_${version}_${target}.${extensions[target]}`;
    if (url !== expectedUrl || typeof bytes !== "number" || !Number.isSafeInteger(bytes) || bytes <= 0 ||
        typeof sha256 !== "string" || !/^[a-f0-9]{64}$/i.test(sha256)) return null;
    urls.set(target, expectedUrl);
  }
  return { version, urls };
}

export async function fetchDesktopDownloads(signal: AbortSignal): Promise<DesktopDownloads | null> {
  const response = await fetch("/desktop-downloads.json", { cache: "no-store", redirect: "error", signal });
  return response.ok ? parseDesktopDownloads(await response.json()) : null;
}
