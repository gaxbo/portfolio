import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Gabo Page — Creative Director";

export default async function OGImage() {
  const fontData = await readFile(join(process.cwd(), "app/fonts/AGPX.otf"));

  return new ImageResponse(
    (
      <div
        style={{
          background: "#0a0a0a",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px 96px",
        }}
      >
        {/* Asterisk mark */}
        <span
          style={{
            color: "rgba(255,255,255,0.2)",
            fontSize: 48,
            fontFamily: "AGPX",
            lineHeight: 1,
            marginBottom: 32,
          }}
        >
          *
        </span>

        {/* Name */}
        <div
          style={{
            color: "white",
            fontSize: 130,
            fontFamily: "AGPX",
            lineHeight: 0.88,
            letterSpacing: "-2px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>GABO</span>
          <span>PAGE</span>
        </div>

        {/* Tagline */}
        <div
          style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: 26,
            marginTop: 40,
            fontWeight: 300,
            fontFamily: "sans-serif",
            letterSpacing: "0.02em",
          }}
        >
          Built like a renaissance man. Hired like a creative agency.
        </div>

        {/* URL */}
        <div
          style={{
            color: "rgba(255,255,255,0.2)",
            fontSize: 20,
            marginTop: 16,
            fontFamily: "sans-serif",
          }}
        >
          gabocreates.me
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "AGPX", data: fontData, style: "normal" }],
    }
  );
}
