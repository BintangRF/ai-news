import React from "react";
import { Section } from "../Section";
import { SectionTitle } from "../SectionTitle";

export const Tentang = () => {
  return (
    <Section id="tentang" className="text-center">
      <SectionTitle
        preTitle="Mengenal lebih dekat portal AI ini"
        title="Tentang Kami"
      >
        <div className="mt-8 flex flex-col gap-8">
          {/* Deskripsi utama */}
          <p className="text-custom-ai-text leading-relaxed text-center max-w-3xl mx-auto">
            Portal ini hadir untuk memberikan berita, opini, dan insight seputar
            perkembangan kecerdasan buatan. Dari riset terbaru, teknologi AI
            generatif, hingga dampaknya pada masyarakat dan industri, semua kami
            sajikan dengan bahasa yang mudah dipahami.
          </p>

          {/* Grid highlight fitur */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col items-center text-center p-6 bg-gradient-to-br from-custom-ai-surface/50 to-custom-ai-bg/20 rounded-xl border-2 border-custom-ai-accent">
              <h3 className="text-custom-ai-accent font-semibold mb-2 text-lg">
                Berita Terkini
              </h3>
              <p className="text-custom-ai-text-muted leading-relaxed">
                Update terbaru dari dunia AI, mulai dari model bahasa, computer
                vision, hingga inovasi startup.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-gradient-to-br from-custom-ai-surface/50 to-custom-ai-bg/20 rounded-xl border-2 border-custom-ai-accent-alt">
              <h3 className="text-custom-ai-accent-alt font-semibold mb-2 text-lg">
                Opini Ahli
              </h3>
              <p className="text-custom-ai-text-muted leading-relaxed">
                Kutipan dan insight dari tokoh AI terkenal yang memberikan
                perspektif mendalam.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-gradient-to-br from-custom-ai-surface/50 to-custom-ai-bg/20 rounded-xl border-2 border-custom-ai-warning">
              <h3 className="text-custom-ai-warning font-semibold mb-2 text-lg">
                Tips & Edukasi
              </h3>
              <p className="text-custom-ai-text-muted leading-relaxed">
                Panduan dan artikel edukatif untuk memahami dan memanfaatkan AI
                secara bertanggung jawab.
              </p>
            </div>
          </div>

          {/* Penutup singkat */}
          <p className="text-custom-ai-text mt-6 text-center max-w-2xl mx-auto">
            Kami berharap portal ini menjadi sumber informasi tepercaya bagi
            siapa saja yang ingin mengikuti perkembangan AI.
          </p>
        </div>
      </SectionTitle>
    </Section>
  );
};
