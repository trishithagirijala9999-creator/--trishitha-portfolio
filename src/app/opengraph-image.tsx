import { ImageResponse } from "next/og";

export const alt = "Trishitha Girijala — AI & ML Enthusiast | Full-Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#F7F8FC",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "#F0EEFF",
              border: "2px solid rgba(102, 82, 217, 0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#6652D9",
              fontSize: "24px",
              fontWeight: "bold",
            }}
          >
            TG
          </div>
          <span
            style={{
              fontSize: "20px",
              color: "#68687C",
              fontWeight: 600,
              letterSpacing: "0.05em",
            }}
          >
            TRISHITHA GIRIJALA PORTFOLIO
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1
            style={{
              fontSize: "68px",
              fontWeight: 900,
              color: "#17172A",
              letterSpacing: "-0.03em",
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            Trishitha Girijala
          </h1>
          <p
            style={{
              fontSize: "30px",
              fontWeight: 700,
              color: "#6652D9",
              margin: 0,
            }}
          >
            AI &amp; ML Enthusiast &bull; Full-Stack Developer
          </p>
          <p
            style={{
              fontSize: "20px",
              color: "#68687C",
              margin: 0,
              maxWidth: "850px",
              lineHeight: 1.4,
            }}
          >
            B.Tech Computer Science and Engineering (AI &amp; ML) at Sasi Institute of Technology &amp; Engineering, Tadepalligudem &bull; Building intelligent digital applications with AI and modern web engineering.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
          }}
        >
          {["Python", "Next.js", "TypeScript", "Machine Learning", "React"].map((tag) => (
            <div
              key={tag}
              style={{
                padding: "8px 20px",
                borderRadius: "9999px",
                background: "#FFFFFF",
                border: "1px solid #E8E8F0",
                color: "#17172A",
                fontSize: "16px",
                fontWeight: 600,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

