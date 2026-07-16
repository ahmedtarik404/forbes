import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getArticle, getArticleParams } from "@/data/categories";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} article`;
// 720x378 (1.9:1, above the OG minimum) keeps the photo-card PNG comfortably under WhatsApp's
// ~600KB preview limit. next/og only emits PNG, and a full 1200x630 photo renders to ~900KB.
export const size = { width: 720, height: 378 };
export const contentType = "image/png";

/** Pre-render one OG card per article at build time (matches the article route's params). */
export function generateStaticParams() {
  return getArticleParams();
}

const MIME_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

interface OgImageProps {
  params: Promise<{ category: string; article: string }>;
}

export default async function OpengraphImage({ params }: OgImageProps) {
  const { category, article: slug } = await params;
  const article = getArticle(category, slug);
  const headline = article?.title ?? siteConfig.name;
  const section = article?.category ?? "";

  let photo: string | undefined;
  if (article) {
    const ext = article.image.split(".").pop()?.toLowerCase() ?? "png";
    const mime = MIME_BY_EXT[ext] ?? "image/png";
    const bytes = await readFile(join(process.cwd(), "public", article.image));
    photo = `data:${mime};base64,${bytes.toString("base64")}`;
  }

  const headlineSize = headline.length > 70 ? 28 : 35;

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        fontFamily: "sans-serif",
        backgroundColor: "#202124",
        backgroundImage: photo ? `url("${photo}")` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 43,
          backgroundImage:
            "linear-gradient(to bottom, rgba(32,33,36,0.25), rgba(32,33,36,0.9))",
        }}
      >
        <div style={{ display: "flex" }}>
          {section ? (
            <div
              style={{
                display: "flex",
                backgroundColor: "#e63946",
                color: "#ffffff",
                fontSize: 16,
                fontWeight: 700,
                padding: "6px 13px",
                borderRadius: 5,
                textTransform: "uppercase",
                letterSpacing: 1.5,
              }}
            >
              {section}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: headlineSize,
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.15,
              letterSpacing: -0.7,
            }}
          >
            {headline}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 17,
              fontSize: 18,
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            Forbes Middle East
          </div>
        </div>
      </div>
    </div>,
    { ...size },
  );
}
