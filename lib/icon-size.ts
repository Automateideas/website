/**
 * Intrinsic pixel size of each icon shipped in /public/logo.
 *
 * next/image warns when the size it renders does not keep an image own ratio,
 * and several of these are not square: gmail is 512x399 and youtube 256x180.
 * Passing the real numbers lets next/image reserve the right box; the CSS in
 * each icon slot then caps it without forcing it back to a square.
 */
export const ICON_SIZES: Record<string, { width: number; height: number }> = {
  "/logo/Call.svg": { width: 500, height: 500 },
  "/logo/facebook.svg": { width: 667, height: 667 },
  "/logo/gmail.svg": { width: 512, height: 399 },
  "/logo/instagram.svg": { width: 512, height: 512 },
  "/logo/linkedin.svg": { width: 256, height: 256 },
  "/logo/whatsapp.svg": { width: 1225, height: 1225 },
  "/logo/x.svg": { width: 1200, height: 1227 },
  "/logo/x_dark.svg": { width: 1200, height: 1227 },
  "/logo/youtube.svg": { width: 256, height: 180 },
};

/** Real size for a /logo icon, falling back to a square box. */
export function iconSize(src: string, box = 22) {
  return ICON_SIZES[src] ?? { width: box, height: box };
}
