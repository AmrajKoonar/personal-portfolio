// Native media elements don't inherit the Next.js router's basePath.
export function assetPath(src: string): string {
  const base = process.env.NEXT_PUBLIC_ASSET_BASE || "";
  return base && src?.startsWith("/") && !src.startsWith("//") && !src.startsWith(`${base}/`)
    ? base + src
    : src;
}
