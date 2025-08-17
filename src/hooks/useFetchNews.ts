"use client";

import { useNewsStore } from "@/store/useNewsStore";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useFetchNews = () => {
  const setNews = useNewsStore((s) => s.setNews);

  return useQuery({
    queryKey: ["news"],
    queryFn: async () => {
      const { data } = await axios.get("/api/news");
      const articles = Array.isArray(data.articles) ? data.articles : [];

      setNews(articles);
      return articles;
    },
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
  });
};
