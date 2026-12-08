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
import { CommerceModel, Comparison, Integration } from "@/components/microsite/Understanding";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Crocs × Cimulate — Reimagining Discovery" },
      {
        name: "description",
        content:
          "Explore how Cimulate can improve product discovery and search relevance for Crocs.",
      },
      { property: "og:title", content: "Crocs × Cimulate" },
      {
        property: "og:description",
        content: "From matching words to understanding shopper intent.",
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
      <Proof />
      <Comparison />
      <CommerceModel />
      <Integration />
      <Business />
      <Closing />
    </main>
  );
}
