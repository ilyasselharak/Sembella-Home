import { ImageResponse } from "next/og";

// Raster logo for Organization JSON-LD (Google prefers PNG/JPG to SVG). Same mark as /icon.svg.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#7d1230" }}>
        <svg width="512" height="512" viewBox="0 0 64 64"><rect x="14" y="11" width="16" height="42" rx="3" fill="#bfdcf5" /><rect x="33" y="35" width="17" height="18" rx="3" fill="#ffc9a0" /></svg>
      </div>
    ),
    { width: 512, height: 512 },
  );
}
