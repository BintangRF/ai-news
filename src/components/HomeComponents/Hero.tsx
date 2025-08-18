"use client";

import { Section } from "../Section";

export const Hero = () => {
  return (
    <Section id="home" className="text-center">
      {/* Animated title */}
      <div className="relative">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display text-custom-ai-accent mb-4">
          <span className="inline-block animate-float">AI</span> News Portal
        </h1>
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-custom-ai-accent-alt rounded-full animate-pulse"></div>
      </div>

      {/* Enhanced tagline */}
      <p className="mt-8 mx-auto max-w-2xl text-base md:text-md lg:text-lg text-custom-ai-text-muted font-sans leading-relaxed">
        Jelajahi dunia kecerdasan buatan melalui{" "}
        <span className="text-custom-ai-accent-alt font-semibold animate-pulse">
          berita terkini
        </span>
        ,{" "}
        <span className="text-custom-ai-accent-alt font-semibold">
          analisis pakar
        </span>
        , dan{" "}
        <span className="text-custom-ai-accent-alt font-semibold">
          perkembangan terbaru
        </span>{" "}
        yang membentuk masa depan teknologi.
      </p>

      {/* Stats counter */}
      <div className="mt-12 flex flex-wrap justify-center gap-8 text-custom-ai-warning">
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-bold">500+</div>
          <div className="text-sm uppercase tracking-wider">Artikel</div>
        </div>
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-bold">24/7</div>
          <div className="text-sm uppercase tracking-wider">Update</div>
        </div>
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-bold">100+</div>
          <div className="text-sm uppercase tracking-wider">Pakar AI</div>
        </div>
      </div>

      {/* Enhanced CTA Buttons with animation */}
      <div className="mt-14 flex flex-wrap justify-center gap-6 animate-fade-in">
        <a
          href="#"
          className="relative rounded-xl bg-custom-ai-accent px-4 py-2 text-custom-ai-bg font-semibold hover:opacity-90 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl"
        >
          <span className="relative z-10">Baca Berita Terkini</span>
          <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-custom-ai-accent to-custom-ai-accent-alt opacity-0 hover:opacity-100 transition-opacity duration-300"></span>
        </a>
        <a
          href="#"
          className="relative rounded-xl border-2 border-custom-ai-accent-alt px-4 py-2 text-custom-ai-accent-alt font-semibold hover:bg-custom-ai-accent-alt/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <span className="relative z-10">Tentang Platform Kami</span>
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="mt-20 flex justify-center animate-bounce">
        <div className="w-6 h-10 border-2 border-custom-ai-accent rounded-full flex justify-center">
          <div className="w-1 h-2 bg-custom-ai-accent rounded-full mt-2"></div>
        </div>
      </div>
    </Section>
  );
};
