/* eslint-disable @next/next/no-img-element */
import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const imgBuffer = fs.readFileSync(
    path.join(process.cwd(), "public", "images", "nilesh-avatar.png")
  );
  const dataUri = `data:image/png;base64,${imgBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "40px",
          background: "linear-gradient(135deg, #6D28D9, #0891B2)",
          padding: "6px",
        }}
      >
        <img
          src={dataUri}
          alt="Nilesh Valand"
          width={168}
          height={168}
          style={{
            borderRadius: "34px",
            objectFit: "cover",
            objectPosition: "top",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
