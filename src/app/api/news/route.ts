// app/api/news/route.ts
import axios from "axios";
import { NextResponse } from "next/server";

type Article = {
  source: string;
  title: string;
  url: string;
  publishedAt: string | null;
  image: string | null;
  description: string | null;
};

const http = axios.create({
  timeout: 8000, // 8s timeout biar nggak ngegantung
  validateStatus: (s) => s >= 200 && s < 300, // anggap non-2xx = error
});

const toISO = (d: any): string | null => {
  if (!d) return null;
  const dt = new Date(d);
  return isNaN(dt.getTime()) ? null : dt.toISOString();
};

const fetchNewsAPI = async (q: string): Promise<Article[]> => {
  const key = process.env.NEWS_API_KEY;
  if (!key) return [];
  const { data } = await http.get("https://newsapi.org/v2/everything", {
    params: { q, apiKey: key },
  });
  return (data?.articles ?? []).map((a: any) => ({
    source: "NewsAPI",
    title: a?.title ?? "",
    url: a?.url ?? "",
    publishedAt: toISO(a?.publishedAt),
    image: a?.urlToImage ?? null,
    description: a?.description ?? null,
  }));
};

const fetchGNews = async (): Promise<Article[]> => {
  const { data } = await http.get(
    `https://gnews.io/api/v4/search?q=artificial+intelligence&lang=en&country=us&apikey=${process.env.GNEWS_API_KEY}`
  );
  return (data?.articles ?? []).map((a: any) => ({
    source: "GNews",
    title: a?.title ?? "",
    url: a?.url ?? "",
    publishedAt: toISO(a?.publishedAt),
    image: a?.image ?? null,
    description: a?.description ?? null,
  }));
};

const fetchNYTimes = async (q: string): Promise<Article[]> => {
  const key = process.env.NYTIMES_API_KEY;
  if (!key) return [];
  const { data } = await http.get(
    "https://api.nytimes.com/svc/search/v2/articlesearch.json",
    { params: { q, "api-key": key } }
  );
  return (data?.response?.docs ?? []).map((a: any) => ({
    source: "NY Times",
    title: a?.headline?.main ?? "",
    url: a?.web_url ?? "",
    publishedAt: toISO(a?.pub_date),
    image: a?.multimedia?.[0]?.url
      ? `https://www.nytimes.com/${a.multimedia[0].url}`
      : null,
    description: a?.abstract ?? null,
  }));
};

const dedupe = (items: Article[]): Article[] => {
  const seen = new Set<string>();
  return items.filter((a) => {
    const key = a.url || `${a.source}:${a.title}`;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "artificial intelligence";

  const errors: { source: string; message: string }[] = [];

  const tasks = [
    ["NewsAPI", () => fetchNewsAPI(q)],
    ["GNews", () => fetchGNews()],
    ["NY Times", () => fetchNYTimes(q)],
  ] as const;

  const results = await Promise.allSettled(
    tasks.map(async ([name, fn]) => {
      try {
        return await fn();
      } catch (e: any) {
        // Kumpulkan error per-sumber, jangan lempar ke atas
        errors.push({
          source: name,
          message: e?.response?.data?.message || e?.message || "Unknown error",
        });
        return [];
      }
    })
  );

  // Gabungkan hanya yang fulfilled (dan tidak melempar)
  const articles = results
    .map((r) => (r.status === "fulfilled" ? r.value : []))
    .flat();

  const normalized = dedupe(
    articles
      // buang entri tanpa URL atau judul
      .filter((a) => a?.url && a?.title)
      // sort terbaru dulu (null di belakang)
      .sort((a, b) => {
        if (!a.publishedAt && !b.publishedAt) return 0;
        if (!a.publishedAt) return 1;
        if (!b.publishedAt) return -1;
        return b.publishedAt.localeCompare(a.publishedAt);
      })
  );

  if (normalized.length === 0) {
    // Semua sumber gagal atau kosong → balas 502 + detail error
    return NextResponse.json(
      {
        articles: [],
        errors: errors.length
          ? errors
          : [{ source: "all", message: "No data" }],
      },
      { status: 502 }
    );
  }

  // Partial success (atau full success) → selalu 200, kirim juga error per-sumber kalau ada
  return NextResponse.json({ articles: normalized, errors });
}
