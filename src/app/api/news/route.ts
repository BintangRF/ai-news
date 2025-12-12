// app/api/news/route.ts
import { NextResponse } from "next/server";
import { XMLParser } from "fast-xml-parser";

type Article = {
  source: string;
  title: string;
  url: string;
  publishedAt: string | null;
  image: string | null;
  description: string | null;
};

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  isArray: (name, jpath, isLeafNode, isAttribute) => name === "item",
});

const toISO = (d: string | undefined | null): string | null => {
  if (!d) return null;
  const dt = new Date(d);
  return isNaN(dt.getTime()) ? null : dt.toISOString();
};

const parseRawHtmlNews = (html: string): Article | null => {
  if (!html || typeof html !== "string") return null;

  const normalized = html.replace(/\n/g, " ").trim();

  const linkMatch = normalized.match(
    /<a[^>]*href=(?:'|"|)([^"'>\s]+)(?:'|"|)[^>]*>(.*?)<\/a>/i
  );
  const sourceMatch = normalized.match(/<font[^>]*>(.*?)<\/font>/i);

  if (!linkMatch) return null;

  let title = linkMatch[2] ?? "";
  title = title.replace(/<\/?[^>]+(>|$)/g, "").trim();

  const url = linkMatch[1] ?? "";

  const source =
    sourceMatch?.[1]?.replace(/<\/?[^>]+(>|$)/g, "").trim() ?? "Unknown";

  return {
    source,
    title,
    url,
    publishedAt: null,
    image: null,
    description: null,
  };
};

const fetchGoogleNewsRSS = async (q: string): Promise<Article[]> => {
  const query = encodeURIComponent(q || "artificial intelligence");
  const rssUrl = `https://news.google.com/rss/search?q=${query}&hl=en-US&gl=US&ceid=US:en`;

  const res = await fetch(rssUrl, { cache: "no-store" });
  if (!res.ok) return [];

  const xml = await res.text();
  const data = parser.parse(xml);
  const items = data?.rss?.channel?.item ?? [];

  const arr = Array.isArray(items) ? items : [items];

  return arr.map((item: any) => {
    let title: any = item?.title ?? "";
    if (title && typeof title === "object") {
      title = title["#text"] ?? JSON.stringify(title);
    }
    title = String(title).trim();

    let desc: any = item?.description ?? null;
    if (desc && typeof desc === "object") {
      desc = desc["#text"] ?? JSON.stringify(desc);
    }
    if (typeof desc === "string") desc = desc.trim();

    let source: any = item?.source ?? "Google News";
    if (source && typeof source === "object") {
      source = source["#text"] ?? JSON.stringify(source);
    }
    source = String(source).trim();

    return {
      source,
      title,
      url: item?.link ?? "",
      publishedAt: toISO(item?.pubDate),
      image: null,
      description: desc,
    } as Article;
  });
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "artificial intelligence").trim();
  const raw = searchParams.get("raw");

  try {
    let articles: Article[] = [];

    if (raw) {
      const decoded = decodeURIComponent(raw);
      const parsed = parseRawHtmlNews(decoded);
      if (parsed) articles.push(parsed);
      else
        return NextResponse.json(
          {
            articles: [],
            errors: [{ source: "raw", message: "Failed to parse raw HTML" }],
          },
          { status: 400 }
        );

      return NextResponse.json({ articles, errors: [] });
    }

    const fetched = await fetchGoogleNewsRSS(q);

    articles = fetched
      .filter((a) => a.title && a.url)
      .sort((a, b) => {
        if (!a.publishedAt && !b.publishedAt) return 0;
        if (!a.publishedAt) return 1;
        if (!b.publishedAt) return -1;
        return b.publishedAt.localeCompare(a.publishedAt);
      });

    if (!articles.length) {
      return NextResponse.json(
        {
          articles: [],
          errors: [{ source: "Google News RSS", message: "No items" }],
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ articles, errors: [] });
  } catch (err: any) {
    return NextResponse.json(
      {
        articles: [],
        errors: [
          { source: "server", message: err?.message ?? "Unknown error" },
        ],
      },
      { status: 502 }
    );
  }
}
