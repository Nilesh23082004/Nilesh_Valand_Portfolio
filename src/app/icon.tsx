/* eslint-disable @next/next/no-img-element */
import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: "9999px",
          background: "linear-gradient(135deg, #6D28D9, #0891B2)",
          padding: "2px",
        }}
      >
        <img
          src={dataUri}
          alt="Nilesh Valand"
          width={28}
          height={28}
          style={{
            borderRadius: "9999px",
            objectFit: "cover",
            objectPosition: "top",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
