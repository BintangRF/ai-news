"use client";

import React, { useEffect, useState } from "react";

export const ScrollProgress = () => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const contentHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;

      const progress = (scrollTop / (contentHeight - clientHeight)) * 100;

      setWidth(progress);
    };

    document.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => document.removeEventListener("scroll", handleScroll);
  }, [setWidth]);

  return (
    <div
      className={`fixed top-0 left-0 z-20 h-[2px] bg-gradient-to-r from-custom-ai-accent to-custom-ai-accent-alt transition-all duration-300`}
      style={{ width: `${width}%` }}
    ></div>
  );
};
