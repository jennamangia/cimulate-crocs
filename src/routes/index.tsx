import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Hero,
  SearchComparison,
  Business,
  Proof,
  Closing,
  useReveal,
} from "@/components/microsite/Sections";
import { Comparison, Merchandising, ModelFoundation } from "@/components/microsite/Understanding";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Crocs × Cimulate — Reimagining Discovery" },
      {
        name: "description",
        content:
          "See how Cimulate can improve product discovery and reduce routine metadata and relevance maintenance for Crocs.",
      },
      { property: "og:title", content: "Crocs × Cimulate" },
      {
        property: "og:description",
        content: "Less manual effort. More intelligent discovery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  const [active, setActive] = useState(0);
  return (
    <main>
      <Hero selectQuery={setActive} />
      <SearchComparison active={active} setActive={setActive} />
      <ModelFoundation />
      <Comparison />
      <Merchandising />
      <Proof />
      <Business />
      <Closing />
    </main>
  );
}
