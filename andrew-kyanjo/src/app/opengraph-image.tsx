import { ImageResponse } from "next/og";

/**
 * Static Open Graph card, generated at build time in the site's ink palette.
 * (Also referenced automatically by the layout's `openGraph` metadata.)
 */

export const alt = "Andrew Kyanjo — Data Engineer & Machine Learning Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#f6f4f0",
          color: "#171412",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "26px",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#ff4829",
          }}
        >
          <span>Data Engineer / ML Engineer</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              fontSize: "108px",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 1,
            }}
          >
            Andrew Kyanjo
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#77716e",
              lineHeight: 1.4,
              maxWidth: "880px",
            }}
          >
            Data pipelines, embedded graph tooling, and machine learning systems —
            built to run in production. Kampala, Uganda.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "26px",
            fontWeight: 500,
          }}
        >
          <span>andrewkyanjo.xyz</span>
          <span style={{ color: "#ff4829" }}>Kampala, Uganda</span>
        </div>
      </div>
    ),
    size
  );
}
