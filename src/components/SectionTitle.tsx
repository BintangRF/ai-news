import React from "react";

interface SectionTitleProps {
  preTitle?: string;
  title?: string;
  children?: React.ReactNode;
}

export const SectionTitle = (props: Readonly<SectionTitleProps>) => {
  return (
    <div className="flex w-full flex-col my-4 text-center">
      {props.preTitle && (
        <div className="text-3xl md:text-4xl font-display tracking-wide bg-gradient-to-r from-custom-ai-accent to-custom-ai-accent-alt bg-clip-text text-transparent">
          {props.preTitle}
        </div>
      )}

      {props.title && (
        <h2 className="text-custom-ai-text-muted mt-2 font-sans">
          {props.title}
        </h2>
      )}

      {props.children && (
        <p className="max-w-2xl py-4 text-lg leading-normal lg:text-xl xl:text-xl">
          {props.children}
        </p>
      )}
    </div>
  );
};
