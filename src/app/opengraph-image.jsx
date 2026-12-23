import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/site";
import { shareImage } from "@/lib/seo";

export const alt = shareImage.alt;
export const size = { width: shareImage.width, height: shareImage.height };
export const contentType = shareImage.type;

// The image renderer cannot use the page's font, so this gets Manrope as TTF with only the letters in the image.
async function loadManrope(weight, text) {
    const cssUrl = `https://fonts.googleapis.com/css2?family=Manrope:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(cssUrl)).text();
    const fontUrl = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
    if (!fontUrl) throw new Error("Google Fonts did not return Manrope as TTF for the share image");
    const font = await fetch(fontUrl);
    if (!font.ok) throw new Error(`Manrope download for the share image failed with ${font.status}`);
    return { name: "Manrope", weight, data: await font.arrayBuffer() };
}

// Made once, during the build. The colours are the dark mode ones in globals.css.
export default async function OpengraphImage() {
    const [firstName, lastName] = profile.fullName.split(" ");
    const line = `${profile.jobTitle}, ${profile.location}`;
    const [icon, ...fonts] = await Promise.all([
        readFile(join(process.cwd(), "src/app/icon.svg"), "base64"),
        loadManrope(700, profile.fullName),
        loadManrope(500, line),
    ]);

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "44px 80px 72px",
                    background: "#111111",
                    color: "#f4f2ef",
                    fontFamily: "Manrope",
                }}
            >
                {/* The icon has empty space around the letters; the margin lines them up with the text. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`data:image/svg+xml;base64,${icon}`} alt="" width={128} height={128} style={{ marginLeft: -16 }} />
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", flexDirection: "column", fontSize: 116, fontWeight: 700, lineHeight: 1.12, letterSpacing: "-0.035em" }}>
                        <span>{firstName}</span>
                        <span>{lastName}</span>
                    </div>
                    <div style={{ width: 96, height: 6, margin: "32px 0 28px", background: "#f0763a" }} />
                    <div style={{ fontSize: 40, fontWeight: 500 }}>{line}</div>
                </div>
            </div>
        ),
        {
            ...size,
            fonts,
            // The address never changes, so the default of one year would keep an old image in use after an edit.
            headers: { "cache-control": "public, max-age=3600" },
        },
    );
}
