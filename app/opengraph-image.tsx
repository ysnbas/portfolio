import { ImageResponse } from "next/og";

export const alt = "Yasin Baş — Senior Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0a0a0a",
          color: "#ededed",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#8a8a8a",
          }}
        >
          <div style={{ width: 48, height: 2, background: "#d4ff3a" }} />
          Senior Frontend Developer · Istanbul, TR
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 200,
              fontWeight: 700,
              letterSpacing: -8,
              lineHeight: 0.9,
              display: "flex",
              alignItems: "baseline",
              gap: 24,
            }}
          >
            Yasin Baş
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 999,
                background: "#d4ff3a",
              }}
            />
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#a3a3a3",
              maxWidth: 900,
              lineHeight: 1.3,
            }}
          >
            4+ years building scalable web apps with React & Next.js — monorepo
            architecture, BFF patterns and enterprise auth.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#525252",
            letterSpacing: 3,
            textTransform: "uppercase",
            borderTop: "1px solid #1f1f1f",
            paddingTop: 28,
          }}
        >
          <span>React · Next.js · TypeScript · Monorepo</span>
          <div
            style={{
              display: "flex",
              gap: 8,
            }}
          >
            <div style={{ width: 10, height: 10, background: "#d4ff3a" }} />
            <div style={{ width: 10, height: 10, background: "#d4ff3a", opacity: 0.5 }} />
            <div style={{ width: 10, height: 10, background: "#d4ff3a", opacity: 0.2 }} />
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
