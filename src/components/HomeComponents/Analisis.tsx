"use client";

import React from "react";
import { Section } from "../Section";
import { SectionTitle } from "../SectionTitle";
import { Card } from "../Card";
import Image from "next/image";

export const Analisis = () => {
  return (
    <Section id="analisis">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Gambar AI */}
        <Card>
          <Image
            src="/img/ai-growth.avif"
            alt="Pertumbuhan AI di dunia"
            width={600}
            height={600}
            className="object-cover object-center"
          />
        </Card>

        {/* Teks Analisis */}
        <SectionTitle
          preTitle="Perkembangan AI Saat Ini"
          title="Berita terkini seputar kecerdasan buatan"
        >
          <p className="mt-4 text-custom-ai-accent-alt leading-relaxed">
            Dalam beberapa tahun terakhir, kecerdasan buatan berkembang sangat
            pesat. Mulai dari model bahasa besar (LLM) yang mampu menulis,
            menerjemahkan, hingga menciptakan kode program, hingga algoritma
            computer vision yang semakin akurat dalam mendeteksi objek dan pola.
            Banyak perusahaan teknologi dan startup berlomba mengintegrasikan AI
            ke dalam produk mereka, mulai dari asisten virtual, sistem
            rekomendasi, hingga analisis data real-time.
          </p>
          <p className="mt-2 text-custom-ai-accent-alt leading-relaxed">
            Tren terbaru menunjukkan bahwa AI generatif semakin populer, memicu
            inovasi di berbagai sektor, termasuk pendidikan, kesehatan, dan
            hiburan. Namun, pertumbuhan ini juga menimbulkan tantangan etika,
            seperti bias dalam algoritma, keamanan data, dan dampak sosial
            terhadap lapangan kerja.
          </p>
        </SectionTitle>
      </div>
    </Section>
  );
};
