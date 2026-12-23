"use client";

import type { FaqListItem } from "@/lib/sanity/queries";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

interface Props {
  items: FaqListItem[];
  headingLevel?: "h2" | "h3";
}

function FaqAccordion({ items, headingLevel: Header = "h2" }: Props) {
  return (
    <Accordion.Root
      type="single"
      collapsible
      className="divide-y divide-ink/15 border-y border-ink/15"
    >
      {items.map((item) => (
        <Accordion.Item key={item._id} value={item._id}>
          <Accordion.Header asChild>
            <Header>
              <Accordion.Trigger className="group focus-ring flex w-full items-center justify-between gap-4 py-5 text-left text-2xl font-semibold">
                {item.question}
                <Plus
                  aria-hidden
                  className="size-5 shrink-0 transition-transform group-data-[state=open]:rotate-45"
                />
              </Accordion.Trigger>
            </Header>
          </Accordion.Header>
          <Accordion.Content className="whitespace-pre-line pb-5">
            {item.answer}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

export default FaqAccordion;
