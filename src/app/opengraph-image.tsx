import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Nilesh Valand — Python & AI Backend Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#FAF7F2",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(109, 40, 217, 0.16), transparent 45%), radial-gradient(circle at 20% 85%, rgba(8, 145, 178, 0.14), transparent 45%)",
          color: "#1C1917",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "22px",
            color: "#0891B2",
          }}
        >
          <span>Nilesh.dev</span>
          <span style={{ color: "#78716C" }}>•</span>
          <span style={{ color: "#57534E" }}>Ahmedabad, India</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.08,
              color: "#1C1917",
            }}
          >
            Nilesh Valand
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#6D28D9",
            }}
          >
            Software Engineer | Python &amp; AI Backend Developer
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#57534E",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            FastAPI • LangGraph • RAG &amp; Pinecone • ElevenLabs STT/TTS •
            Celery &amp; Redis
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#57534E",
          }}
        >
          <span>nileshparekh2308@gmail.com</span>
          <span style={{ color: "#DB2777" }}>Kalimera.ai • The One Technologies</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
