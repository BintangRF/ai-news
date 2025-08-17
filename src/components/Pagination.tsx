"use client";

interface PaginationProps {
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (p: number) => void;
}

export const Pagination = ({
  total,
  page,
  pageSize,
  onPageChange,
}: PaginationProps) => {
  const totalPages = Math.ceil(total / pageSize);
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    // selalu tampilkan number 1
    pages.push(1);

    // titik-titik sebelum current page
    if (page > 3) {
      pages.push("...");
    }

    // halaman sekitar current page
    for (
      let i = Math.max(2, page - 1);
      i <= Math.min(totalPages - 1, page + 1);
      i++
    ) {
      pages.push(i);
    }

    // titik-titik setelah current page
    if (page < totalPages - 2) {
      pages.push("...");
    }

    // tampilkan page terakhir
    pages.push(totalPages);

    return pages;
  };

  return (
    <div className="flex justify-center items-center gap-2 mt-8 font-sans">
      {/* Prev */}
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="px-4 py-2 rounded-lg border border-custom-ai-accent/30 text-custom-ai-text-muted 
        hover:border-custom-ai-accent hover:text-custom-ai-accent 
        transition disabled:opacity-40 disabled:hover:border-custom-ai-accent/30 disabled:cursor-not-allowed"
      >
        Prev
      </button>

      {/* Pages */}
      {getPages().map((p, i) =>
        p === "..." ? (
          <span
            key={i}
            className="px-3 py-2 text-custom-ai-text-muted select-none"
          >
            ...
          </span>
        ) : (
          <button
            key={i}
            onClick={() => onPageChange(p as number)}
            className={`px-4 py-2 rounded-lg border transition
              ${
                page === p
                  ? "bg-gradient-to-r from-custom-ai-accent to-custom-ai-accent-alt text-custom-ai-bg font-semibold shadow-md"
                  : "border-custom-ai-accent/30 text-custom-ai-text hover:border-custom-ai-accent hover:text-custom-ai-accent"
              }`}
          >
            {p}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="px-4 py-2 rounded-lg border border-custom-ai-accent/30 text-custom-ai-text-muted 
        hover:border-custom-ai-accent hover:text-custom-ai-accent 
        transition disabled:opacity-40 disabled:hover:border-custom-ai-accent/30 disabled:cursor-not-allowed"
      >
        Next
      </button>
    </div>
  );
};
