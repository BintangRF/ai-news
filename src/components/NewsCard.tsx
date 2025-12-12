"use client";

import React, { useState } from "react";
import { Calendar } from "lucide-react";
import { Dialog } from "@headlessui/react";

export const NewsCard = ({
  title,
  url,
  publishedAt,
  source,
  image,
  description,
}: any) => {
  const [isOpen, setIsOpen] = useState(false);

  const fallbackImage = image || "/img/cover-news-template.jpeg";

  const formatDateShort = (d: string | null | undefined) => {
    if (!d) return "Unknown date";
    const dt = new Date(d);
    if (isNaN(dt.getTime())) return "Unknown date";
    return dt.toLocaleDateString();
  };

  const formatDateLong = (d: string | null | undefined) => {
    if (!d) return "Unknown date";
    const dt = new Date(d);
    if (isNaN(dt.getTime())) return "Unknown date";
    return dt.toLocaleString();
  };

  return (
    <>
      {/* Card */}
      <div
        onClick={() => setIsOpen(true)}
        className="group border border-custom-ai-accent/10 rounded-xl overflow-hidden 
        bg-custom-ai-surface/70 shadow-md hover:shadow-[0_0_20px_-4px_var(--color-custom-ai-accent)] 
        cursor-pointer transition-all duration-300 hover:-translate-y-1"
      >
        {/* Thumbnail */}
        <div className="w-full h-48 overflow-hidden bg-black/20">
          <img
            src={fallbackImage}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "/img/cover-news-template.jpeg";
            }}
          />
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Title */}
          <h3
            className="font-display text-lg bg-linear-to-r from-custom-ai-accent to-custom-ai-accent-alt 
            bg-clip-text text-transparent mb-3 line-clamp-2 leading-snug"
          >
            {title}
          </h3>

          {/* Meta */}
          <div className="flex items-center gap-2 text-xs text-custom-ai-text-muted">
            <Calendar size={14} className="text-custom-ai-accent shrink-0" />
            <span>{formatDateShort(publishedAt)}</span>
            <span className="ml-auto italic opacity-70">
              {source ?? "Unknown"}
            </span>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
        {/* Overlay */}
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          aria-hidden="true"
        />

        {/* Panel */}
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel
            className="mx-auto max-w-2xl w-full rounded-xl bg-custom-ai-surface border border-custom-ai-accent/20 
            shadow-xl overflow-hidden text-custom-ai-text animate-in fade-in duration-200"
          >
            {/* Image */}
            <div className="w-full h-64 overflow-hidden bg-black/20">
              <img
                src={fallbackImage}
                alt={title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "/img/cover-news-template.jpeg";
                }}
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <Dialog.Title
                className="font-display text-2xl bg-linear-to-r from-custom-ai-accent to-custom-ai-accent-alt 
                bg-clip-text text-transparent mb-4 leading-tight"
              >
                {title}
              </Dialog.Title>

              {/* Date + Source */}
              <p className="text-sm text-custom-ai-text-muted mb-4">
                {formatDateLong(publishedAt)} —{" "}
                <span className="italic">{source ?? "Unknown"}</span>
              </p>

              {/* Description */}
              <p className="text-custom-ai-text leading-relaxed mb-6">
                {description ? (
                  // description might contain HTML — render as text only for safety
                  <span
                    dangerouslySetInnerHTML={{
                      __html:
                        typeof description === "string"
                          ? description
                          : String(description),
                    }}
                  />
                ) : (
                  "No description available."
                )}
              </p>

              {/* Actions */}
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg bg-custom-ai-surface border border-custom-ai-text-muted/30 
                  hover:border-custom-ai-accent/60 hover:text-custom-ai-accent transition"
                >
                  Close
                </button>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-linear-to-r from-custom-ai-accent to-custom-ai-accent-alt 
                  text-custom-ai-bg font-semibold shadow-md hover:opacity-90 transition"
                >
                  Read Full Article
                </a>
              </div>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </>
  );
};
