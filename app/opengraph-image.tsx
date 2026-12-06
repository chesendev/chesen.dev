import { ImageResponse } from "next/og";
import { profile } from "../content/site";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name}, ${profile.title}`;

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
          background: "#13100e",
          padding: 72,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#a69d91",
            fontSize: 24,
          }}
        >
          <span>{profile.domain}</span>
          <span
            style={{
              width: 16,
              height: 16,
              borderRadius: 999,
              background: "#eb8937",
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 80,
              fontWeight: 500,
              lineHeight: 1.02,
              letterSpacing: -2,
              color: "#f2ede6",
            }}
          >
            {profile.headline.toLowerCase()}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#a69d91" }}>
            {profile.education}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid #342e2a",
            paddingTop: 28,
          }}
        >
          <span style={{ color: "#d2cbc2", fontSize: 26, maxWidth: 780 }}>
            {profile.subline}
          </span>
          <span style={{ color: "#eb8937", fontSize: 24, fontWeight: 500 }}>
            {profile.name}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
