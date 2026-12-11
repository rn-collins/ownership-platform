import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Site-level link preview (home and default for every page that points at /opengraph-image).
// RN's Dec 10, 2026 pick: Institutions of One option A, built in the RN Collins studio
// (brand/link-previews/FINAL-2026-12-10). The PNG lives in public/og; this route serves it unchanged in size.
export const alt =
  "Institutions of One by RN Collins: What will still be yours when the job, platform, or title changes? Build, carry, control, continue.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const png = await readFile(join(process.cwd(), "public/og/institutions-of-one-2026-12-10.png"));
  const src = `data:image/png;base64,${png.toString("base64")}`;
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} width={1200} height={630} alt="" style={{ width: 1200, height: 630 }} />,
    size,
  );
}
