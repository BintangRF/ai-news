# 📰 Portal Berita AI

Project ini adalah implementasi **Technical Test Web Developer** berupa portal berita sederhana yang secara otomatis menampilkan **headline berita terbaru tentang Artificial Intelligence (AI)** dari berbagai sumber publik.

## ✨ Fitur Utama

- **Mengambil berita otomatis** dari 3 API publik:
  - [NewsAPI](https://newsapi.org/)
  - [GNews](https://gnews.io/)
  - [New York Times API](https://developer.nytimes.com/)
- **Menampilkan daftar berita** berupa judul, link asli, sumber, dan waktu publikasi.
- **Pencarian berita** dengan filter keyword secara real-time.
- **Desain responsif** untuk desktop dan mobile (diatur dengan TailwindCSS).
- **Arsitektur modern** menggunakan state management (Zustand), data fetching (TanStack React Query), dan API layer bawaan Next.js.

## 🛠️ Teknologi yang Digunakan

- [Next.js 14](https://nextjs.org/) – Framework React modern dengan App Router.
- [Tailwind CSS](https://tailwindcss.com/) – Utility-first CSS framework untuk styling.
- [Axios](https://axios-http.com/) – HTTP client untuk fetch API.
- [TanStack React Query](https://tanstack.com/query/latest) – Data fetching & caching.
- [Zustand](https://zustand-demo.pmnd.rs/) – State management ringan.
- [Lucide React](https://lucide.dev/) – Icon library untuk UI.

## 🚀 Cara Menjalankan

1. Clone repository ini
   ```bash
   git clone <repo-url>
   cd portal-berita-ai
   ```
2. Install dependencies

   ```bash
   npm install
   ```

3. Buat file `.env.local` untuk menyimpan API Key:

   ```env
   NEWS_API_KEY=your_newsapi_key
   GNEWS_API_KEY=your_gnews_key
   NYTIMES_API_KEY=your_nytimes_key
   ```

4. Jalankan server development

   ```bash
   npm run dev
   ```

5. Buka di browser [http://localhost:3000](http://localhost:3000)

---

## 📌 Kesimpulan

Website ini menunjukkan implementasi **portal berita AI** dengan integrasi data dari berbagai sumber API, **pengelolaan state global yang sederhana**, serta **pencarian real-time**.
