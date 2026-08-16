import fs from "node:fs";
import path from "node:path";

// Server-only: resolves the brand artwork if present in public/.
//   logo-mark.png — shield icon only, used in the header beside the wordmark
//                   (the full stacked lockup is unreadable at header height)
//   logo.png      — full stacked lockup, used in the footer where there's room
function publicFile(name: string): string | null {
  return fs.existsSync(path.join(process.cwd(), "public", name)) ? `/${name}` : null;
}

export function getLogoMarkSrc(): string | null {
  return publicFile("logo-mark.png");
}

export function getLogoSrc(): string | null {
  return publicFile("logo.png");
}
