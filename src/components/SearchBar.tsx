"use client";
import React from "react";
import { useNewsStore } from "@/store/useNewsStore";

export const SearchBar = () => {
  const search = useNewsStore((s) => s.search);
  const setSearch = useNewsStore((s) => s.setSearch);

  return (
    <input
      type="text"
      placeholder="Search AI news..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full p-2 border rounded-md"
    />
  );
};
