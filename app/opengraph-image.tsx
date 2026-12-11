import { ImageResponse } from "next/og";
import { profile } from "../content/site";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name}, ${profile.title}`;

async function loadGoogleFont(
  family: string,
  weight: 400 | 500 | 700,
): Promise<ArrayBuffer | null> {
  try {
    const query = `${family.replace(/ /g, "+")}:wght@${weight}`;
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${query}&display=swap`,
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((res) => (res.ok ? res.text() : ""));
    const match = css.match(/src:\s*url\(([^)]+)\)\s*format\('(?:truetype|opentype|woff)'\)/);
    if (!match?.[1]) return null;
    const fontRes = await fetch(match[1]);
    return fontRes.ok ? fontRes.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const [hostBold, schibstedRegular, schibstedMedium, martianRegular] =
    await Promise.all([
      loadGoogleFont("Host Grotesk", 700),
      loadGoogleFont("Schibsted Grotesk", 400),
      loadGoogleFont("Schibsted Grotesk", 500),
      loadGoogleFont("Martian Mono", 400),
    ]);

  const fonts: {
    name: string;
    data: ArrayBuffer;
    weight: 400 | 500 | 700;
    style: "normal";
  }[] = [];

  if (hostBold) {
    fonts.push({ name: "Host Grotesk", data: hostBold, weight: 700, style: "normal" });
  }
  if (schibstedRegular) {
    fonts.push({ name: "Schibsted Grotesk", data: schibstedRegular, weight: 400, style: "normal" });
  }
  if (schibstedMedium) {
    fonts.push({ name: "Schibsted Grotesk", data: schibstedMedium, weight: 500, style: "normal" });
  }
  if (martianRegular) {
    fonts.push({ name: "Martian Mono", data: martianRegular, weight: 400, style: "normal" });
  }

  const displayFont = hostBold
    ? '"Host Grotesk", "Schibsted Grotesk", sans-serif'
    : '"Schibsted Grotesk", system-ui, sans-serif';
  const bodyFont =
    schibstedRegular || schibstedMedium
      ? '"Schibsted Grotesk", system-ui, sans-serif'
      : "system-ui, sans-serif";
  const monoFont = martianRegular
    ? '"Martian Mono", monospace'
    : bodyFont;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#110e0c",
          backgroundImage:
            "radial-gradient(circle at 84% 18%, rgba(245, 128, 40, 0.34), transparent 46%), radial-gradient(circle at 14% 88%, rgba(164, 72, 24, 0.28), transparent 48%), radial-gradient(circle at 52% 62%, rgba(128, 44, 18, 0.2), transparent 52%)",
          padding: 44,
          fontFamily: bodyFont,
          overflow: "hidden",
        }}
      >
        {/* Subtle ember background wordmark */}
        <div
          style={{
            position: "absolute",
            right: -36,
            top: 88,
            display: "flex",
            fontFamily: displayFont,
            fontSize: 210,
            fontWeight: 700,
            letterSpacing: -8,
            color: "rgba(237, 231, 223, 0.045)",
            lineHeight: 0.9,
          }}
        >
          {profile.domain}
        </div>

        {/* Frosted ember glass surface */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 48,
            borderRadius: 28,
            background: "rgba(24, 19, 16, 0.62)",
            border: "1px solid rgba(245, 128, 40, 0.24)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              color: "#a69b8f",
              fontFamily: monoFont,
              fontSize: 20,
              fontWeight: 400,
            }}
          >
            <span>{profile.domain}</span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 34,
                height: 34,
                borderRadius: 999,
                border: "1px solid rgba(237, 231, 223, 0.16)",
                background: "rgba(237, 231, 223, 0.05)",
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 999,
                  background: "#f58028",
                }}
              />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                display: "flex",
                fontFamily: displayFont,
                fontSize: 80,
                fontWeight: 700,
                lineHeight: 1.0,
                letterSpacing: -2.5,
                color: "#ede7df",
                maxWidth: 940,
              }}
            >
              {profile.headline.toLowerCase()}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 26,
                fontWeight: 400,
                color: "#a69b8f",
              }}
            >
              {profile.education}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              borderTop: "1px solid rgba(237, 231, 223, 0.14)",
              paddingTop: 24,
            }}
          >
            <span
              style={{
                color: "#d4cbc0",
                fontSize: 24,
                fontWeight: 400,
                maxWidth: 740,
              }}
            >
              {profile.subline}
            </span>
            <span
              style={{
                color: "#f58028",
                fontSize: 24,
                fontWeight: 500,
              }}
            >
              {profile.name}
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fonts.length ? fonts : undefined,
    },
  );
}
