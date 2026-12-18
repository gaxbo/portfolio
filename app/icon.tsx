import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  const fontData = await readFile(join(process.cwd(), "app/fonts/AGPX.otf"));

  return new ImageResponse(
    (
      <div
        style={{
          background: "transparent",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <span
          style={{
            color: "white",
            fontSize: 96,
            fontFamily: "AGPX",
            lineHeight: 1,
            flexShrink: 0,
            marginTop: 50,
            marginLeft: -2,
          }}
        >
          *
        </span>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "AGPX", data: fontData, style: "normal" }],
    }
  );
}
