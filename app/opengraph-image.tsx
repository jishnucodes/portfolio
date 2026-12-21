import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = profile.seo.title;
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#0B0D12",
          color: "#E6E8EC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#9AA3B2",
          }}
        >
          <span>{profile.brandMark}</span>
          <span style={{ color: "#818CF8" }}>{profile.yearLabel}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 20,
              color: "#9AA3B2",
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "9999px",
                backgroundColor: "#22D3A5",
              }}
            />
            <span>{profile.availability.status}</span>
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
            }}
          >
            Full stack developer building fast, reliable web products.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #232938",
            paddingTop: "28px",
            fontSize: 20,
            color: "#9AA3B2",
          }}
        >
          <span>{profile.role}</span>
          <span>Next.js · TypeScript · Node.js · PostgreSQL</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
