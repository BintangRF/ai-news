import React from "react";
import { Section } from "../Section";
import { SectionTitle } from "../SectionTitle";
import { Card } from "../Card";

type OpiniItem = {
  name: string;
  title: string;
  quote: string;
};

const opiniData: OpiniItem[] = [
  {
    name: "Elon Musk",
    title: "CEO Tesla & SpaceX",
    quote:
      "AI is a fundamental risk to the existence of human civilization. We need to be proactive in regulating it.",
  },
  {
    name: "Sundar Pichai",
    title: "CEO Google",
    quote:
      "AI will have a profound impact on our future, and we must ensure it benefits everyone.",
  },
  {
    name: "Fei-Fei Li",
    title: "Professor at Stanford & AI Researcher",
    quote:
      "AI has the potential to augment human capabilities, but we must design it responsibly.",
  },
];

export const Opini = () => {
  return (
    <Section id="opini" className="text-center">
      <SectionTitle
        preTitle="Opini orang terkenal terkait perkembangan AI"
        title="Berita terkini seputar kecerdasan buatan"
      >
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {opiniData.map((item) => (
            <Card key={item.name}>
              <div className="flex flex-col h-full p-6">
                <h3 className="text-xl font-bold text-custom-ai-accent mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-custom-ai-text-muted mb-4 italic">
                  {item.title}
                </p>
                <p className="text-custom-ai-text leading-relaxed flex-1">
                  <span className="text-custom-ai-accent-alt font-semibold mr-1">
                    &quot;
                  </span>
                  {item.quote}
                  <span className="text-custom-ai-accent-alt font-semibold">
                    &quot;
                  </span>
                </p>
              </div>
            </Card>
          ))}
        </div>
      </SectionTitle>
    </Section>
  );
};
