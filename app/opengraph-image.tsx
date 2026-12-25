import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}, ${site.role}. I build frontend that feels.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Shared previews cannot read CSS variables, so these repeat globals.css. */
const colors = {
  stone: "#c4c3b8",
  ink: "#1a1916",
  muted: "#504f47",
  accent: "#bd352d",
};

/** Text between asterisks is an accented italic, as in the page headline. */
const headline = ["I b*u*ild fr*o*nt*e*nd", "th*a*t f*ee*ls."];

const loadFont = (file: string) =>
  readFile(join(process.cwd(), "assets/fonts", file));

export default async function Image() {
  const [regular, italic] = await Promise.all([
    loadFont("InstrumentSerif-Regular.ttf"),
    loadFont("InstrumentSerif-Italic.ttf"),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: colors.stone,
        color: colors.ink,
        fontFamily: "Instrument Serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 38,
        }}
      >
        <span>{site.name}</span>
        <span style={{ color: colors.muted }}>{site.role}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {headline.map((line) => (
          <div
            key={line}
            style={{ display: "flex", fontSize: 158, lineHeight: 1 }}
          >
            {line.split("*").map((part, i) => (
              <span
                key={i}
                style={{
                  whiteSpace: "pre",
                  ...(i % 2 === 1 && {
                    fontStyle: "italic",
                    color: colors.accent,
                  }),
                }}
              >
                {part}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", fontSize: 34 }}>
        <div
          style={{
            width: 16,
            height: 16,
            marginRight: 18,
            borderRadius: 8,
            background: colors.accent,
          }}
        />
        <span>{site.status}</span>
        <span style={{ marginLeft: "auto", color: colors.muted }}>
          {site.location}
        </span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: regular, style: "normal" },
        { name: "Instrument Serif", data: italic, style: "italic" },
      ],
    },
  );
}
