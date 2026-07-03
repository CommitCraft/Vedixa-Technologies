import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background:
            "radial-gradient(circle at top left, rgba(212,175,127,0.32), transparent 35%), linear-gradient(135deg, #06070a 0%, #111827 52%, #1f2937 100%)",
          color: "#f8fafc",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              width: 88,
              height: 88,
              borderRadius: 999,
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(248,250,252,0.08)",
              border: "1px solid rgba(248,250,252,0.18)",
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            V
          </div>
          <div style={{ fontSize: 80, lineHeight: 1, fontWeight: 700, letterSpacing: -3 }}>
            Vedixa Technologies
          </div>
          <div style={{ maxWidth: 900, fontSize: 34, lineHeight: 1.25, color: "rgba(248,250,252,0.86)" }}>
            Software, AI, cloud, architecture, BIM, and premium digital experiences.
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 22, color: "rgba(248,250,252,0.75)" }}>
          <span>Luxury UI</span>
          <span>Responsive by default</span>
          <span>Core Web Vitals ready</span>
        </div>
      </div>
    ),
    size,
  );
}