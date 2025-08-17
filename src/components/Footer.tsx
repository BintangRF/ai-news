"use client";

import React from "react";
import { Container } from "@/components/Container";

export function Footer() {
  return (
    <footer className="bg-custom-ai-surface border-t border-custom-ai-accent/20 text-custom-ai-text-muted">
      <Container>
        <div className="max-w-7xl mx-auto py-10 px-6 text-center">
          {/* Branding */}
          <h2 className="text-xl font-display bg-gradient-to-r from-custom-ai-accent to-custom-ai-accent-alt bg-clip-text text-transparent">
            AI News Portal
          </h2>

          {/* Deskripsi */}
          <p className="mt-3 text-sm max-w-2xl mx-auto leading-relaxed">
            Portal berita terkini, analisis, dan opini seputar{" "}
            <span className="text-custom-ai-warning font-semibold">
              Artificial Intelligence
            </span>
            . Memberikan wawasan terbaru untuk para profesional, peneliti, dan
            penggemar teknologi.
          </p>

          {/* Garis pemisah */}
          <div className="h-px bg-gradient-to-r from-transparent via-custom-ai-accent/30 to-transparent my-6"></div>

          {/* Copyright */}
          <p className="text-xs">
            © {new Date().getFullYear()} AI News Portal. Semua hak cipta
            dilindungi.
          </p>
          <p className="mt-1 text-xs opacity-70">
            Dibuat dengan ♥ oleh tim pengembang AI enthusiast.
          </p>
        </div>
      </Container>
    </footer>
  );
}
