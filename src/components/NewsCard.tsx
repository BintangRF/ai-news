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

  // fallback ke image default
  const fallbackImage = image || "/img/cover-news-template.jpeg";

  return (
    <>
      {/* Card */}
      <div
        className="group border border-custom-ai-accent/20 rounded-xl overflow-hidden 
        bg-custom-ai-surface shadow-md hover:shadow-[0_0_20px_-4px_var(--color-custom-ai-accent-alt)] 
        cursor-pointer transition duration-300"
        onClick={() => setIsOpen(true)}
      >
        {/* Thumbnail */}
        <div className="w-full h-48 overflow-hidden">
          <img
            src={fallbackImage}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-display text-lg bg-gradient-to-r from-custom-ai-accent to-custom-ai-accent-alt bg-clip-text text-transparent mb-2 line-clamp-2">
            {title}
          </h3>
          <div className="flex items-center gap-2 text-xs text-custom-ai-text-muted">
            <Calendar size={14} className="text-custom-ai-accent" />
            <span>{new Date(publishedAt).toLocaleDateString()}</span>
            <span className="ml-auto italic">{source}</span>
          </div>
        </div>
      </div>

      {/* Modal Detail */}
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
        {/* Overlay */}
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          aria-hidden="true"
        />

        {/* Panel */}
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel
            className="mx-auto max-w-2xl rounded-xl bg-custom-ai-surface border border-custom-ai-accent/20 
            shadow-lg overflow-hidden text-custom-ai-text"
          >
            {/* Image */}
            <div className="w-full h-64 overflow-hidden">
              <img
                src={fallbackImage}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <Dialog.Title className="font-display text-2xl bg-gradient-to-r from-custom-ai-accent to-custom-ai-accent-alt bg-clip-text text-transparent mb-3">
                {title}
              </Dialog.Title>
              <p className="text-sm text-custom-ai-text-muted mb-4">
                {new Date(publishedAt).toLocaleString()} —{" "}
                <span className="italic">{source}</span>
              </p>
              <p className="text-custom-ai-text leading-relaxed">
                {description || "No description available."}
              </p>

              {/* Actions */}
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg bg-custom-ai-surface border border-custom-ai-text-muted/30 
                  hover:border-custom-ai-accent-alt hover:text-custom-ai-accent-alt transition"
                >
                  Close
                </button>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-custom-ai-accent to-custom-ai-accent-alt 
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
