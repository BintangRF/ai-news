"use client";

import { useNewsStore } from "@/store/useNewsStore";
import { SearchBar } from "../SearchBar";
import { NewsCard } from "../NewsCard";
import { Pagination } from "../Pagination";
import { Section } from "../Section";
import { Container } from "../Container";
import { SectionTitle } from "../SectionTitle";

export const News = () => {
  const { news, search, page, pageSize, setPage } = useNewsStore();

  const filtered = news?.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  // pagination slice
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginated = filtered.slice(start, end);

  return (
    <Section id="berita" className="text-center">
      {/* Heading */}
      <SectionTitle
        preTitle="Latest AI News"
        title="Berita terkini seputar kecerdasan buatan"
      >
        {/* Search bar */}
        <div className="max-w-2xl mx-auto mb-6 p-4 rounded-2xl bg-custom-ai-surface/60 backdrop-blur-md shadow-lg border border-custom-ai-accent/20">
          <SearchBar />
        </div>

        {/* News grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {paginated.map((item, i) => (
            <div
              key={i}
              className="transition-transform transform hover:scale-[1.02] hover:shadow-[0_0_20px_-4px_var(--color-custom-ai-accent-alt)] rounded-xl"
            >
              <NewsCard {...item} />
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-10 flex justify-center">
          <Pagination
            total={filtered.length}
            page={page}
            pageSize={pageSize}
            onPageChange={setPage}
          />
        </div>
      </SectionTitle>
    </Section>
  );
};
