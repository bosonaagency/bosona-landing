import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Bosona — Building Scalable Software Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#FAFAF8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "40px",
          }}
        >
          <svg viewBox="0 0 32 32" width="48" height="48" fill="#0B0D10">
            <rect x="6" y="6" width="3" height="20" />
            <rect x="9" y="6" width="11" height="3" />
            <rect x="9" y="14.5" width="11" height="3" />
            <rect x="9" y="23" width="11" height="3" />
            <rect x="20" y="9" width="3" height="5.5" />
            <rect x="20" y="17.5" width="3" height="5.5" />
          </svg>
          <span style={{ fontSize: 28, fontWeight: 600, color: "#0B0D10" }}>
            Bosona
          </span>
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: "#0B0D10",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            maxWidth: "900px",
          }}
        >
          Building Scalable Software Systems
        </div>
        <div
          style={{
            fontSize: 22,
            color: "#5A5D63",
            marginTop: "24px",
            lineHeight: 1.5,
            maxWidth: "700px",
          }}
        >
          Systems-first engineering team. Software, AI, and infrastructure.
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "60px",
            left: "80px",
            fontSize: 14,
            color: "#9B9DA3",
            fontFamily: "monospace",
            letterSpacing: "0.08em",
          }}
        >
          bosona.agency
        </div>
      </div>
    ),
    { ...size }
  );
}
