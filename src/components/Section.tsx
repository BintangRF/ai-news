import React from "react";
import { Container } from "./Container";

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
};

export const Section = (props: SectionProps) => {
  return (
    <div
      id={props.id}
      className={`${props.className} relative flex flex-col items-center justify-center mx-10 my-16 scroll-mt-20 min-h-screen bg-gradient-to-b from-custom-ai-bg via-custom-ai-surface to-custom-ai-bg text-custom-ai-text`}
    >
      <Container>{props.children}</Container>
    </div>
  );
};
