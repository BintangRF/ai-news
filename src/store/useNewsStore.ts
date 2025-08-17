import { create } from "zustand";

type NewsProps = {
  source: string;
  title: string;
  url: string;
  publishedAt: string;
};

type NewsStateProps = {
  news: NewsProps[];
  setNews: (news: NewsProps[]) => void;
  search: string;
  setSearch: (s: string) => void;
  page: number;
  pageSize: number;
  setPage: (page: number) => void;
};

export const useNewsStore = create<NewsStateProps>((set) => ({
  news: [],
  setNews: (news) => set({ news }),
  search: "",
  setSearch: (s) => set({ search: s }),
  page: 1,
  pageSize: 8,
  setPage: (p) => set({ page: p }),
}));
