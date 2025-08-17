"use client";

import { Footer } from "@/components/Footer";
import { LoadingCover } from "@/components/LoadingCover";
import { Navbar } from "@/components/Navbar";
import { useFetchNews } from "@/hooks/useFetchNews";
import React from "react";

export const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  const { isLoading } = useFetchNews();

  if (isLoading) {
    return <LoadingCover />;
  }

  return (
    <>
      <Navbar />
      <div>{children}</div>
      <Footer />
    </>
  );
};
