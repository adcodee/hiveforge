import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "HiveForge — taxi driver building real software with AI agents";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#000000",
          color: "#f6f1ea",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 72px",
          }}
        >
          <div style={{ fontSize: 32, fontWeight: 500, color: "#f0a322" }}>HiveForge</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ fontSize: 60, lineHeight: 1.05, maxWidth: 980, fontWeight: 500 }}>
              Taxi driver building real software with AI agents.
            </div>
            <div style={{ fontSize: 26, color: "#c4b6a6" }}>
              The honest build log: what shipped, what broke, whose fault.
            </div>
          </div>
          <div style={{ fontSize: 22, color: "#8f8478" }}>
            Patch Access, Brass, Lang, and the build log.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
