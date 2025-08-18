import React from "react";

export const Card = ({ children }: { children: React.ReactNode }) => {
  return (
    <div
      className="bg-custom-ai-text/20 backdrop-blur-3xl w-full h-full border-4"
      style={{
        borderImage:
          "linear-gradient(45deg, var(--color-custom-ai-accent), var(--color-custom-ai-accent-alt)) 1",
        borderStyle: "solid",
      }}
    >
      {children}
    </div>
  );
};
