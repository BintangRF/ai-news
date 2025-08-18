import { Hero } from "@/components/HomeComponents/Hero";
import { News } from "@/components/HomeComponents/News";
import { Analisis } from "@/components/HomeComponents/Analisis";
import { Opini } from "@/components/HomeComponents/Opini";
import { Tentang } from "@/components/HomeComponents/Tentang";

export default function Home() {
  return (
    <>
      <Hero />

      <News />

      <Analisis />

      <Opini />

      <Tentang />
    </>
  );
}
