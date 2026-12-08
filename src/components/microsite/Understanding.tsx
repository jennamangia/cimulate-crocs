import { Brain, Eye, MessageSquareText, Route } from "lucide-react";
import { Mascot } from "./Sections";

const comparisonPoints = [
  {
    title: "Product Understanding",
    algolia:
      "Hybrid keyword and semantic vector search connects shopper queries to indexed product data and catalog attributes.",
    cimulate:
      "A retailer-specific commerce language model understands product purpose, shopper intent, and context — enriched by AI-extracted visual attributes.",
  },
  {
    title: "Relevance & Ranking",
    algolia:
      "Keyword and semantic relevance scores, configurable ranking criteria, behavioral signals and AI-powered re-ranking influence product ordering.",
    cimulate:
      "A commerce-specific language model learns from real shopper behavior, supplemented by simulated shopping journeys, to understand intent and surface products most likely to convert.",
  },
  {
    title: "Cold Start",
    algolia:
      "New products may have limited historical engagement signals to inform behavioral ranking.",
    cimulate:
      "Simulated shopping journeys help fill gaps in historical interaction data, helping the model understand new products, emerging queries and low-traffic shopping journeys.",
  },
  {
    title: "Merchandising Effort",
    algolia:
      "Rules, synonyms and ranking configurations can require ongoing optimization, supported by AI-assisted merchandising tools.",
    cimulate:
      "Model-driven relevance is designed to reduce reliance on manual boosting, burying, synonym management, and ongoing rule maintenance — freeing merchandisers to focus on strategy instead of correcting search results.",
  },
];

export function Comparison() {
  return (
    <section id="comparison" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal max-w-5xl">
          <p className="eyebrow mb-5 text-primary">03 · Algolia vs. Cimulate</p>
          <h2 className="text-4xl font-semibold md:text-6xl">
            From Product Matching to <span className="text-gradient">Shopper Understanding.</span>
          </h2>
        </div>
        <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
          The Algolia column describes general platform capabilities. Enabled features vary by
          implementation.
        </p>
        <div className="reveal mt-12 grid gap-6 md:grid-cols-2">
          {[false, true].map((cimulate) => (
            <article
              key={String(cimulate)}
              className={`md:grid md:grid-rows-subgrid gap-0 rounded-3xl border p-6 shadow-soft md:row-span-5 md:p-8 ${cimulate ? "border-primary bg-navy text-navy-foreground shadow-glow" : "bg-secondary"}`}
            >
              <div className="pb-8">
                <p className={`eyebrow ${cimulate ? "text-sky" : "text-muted-foreground"}`}>
                  {cimulate ? "Cimulate" : "Algolia"}
                </p>
                <h3 className="mt-3 text-2xl font-semibold">
                  {cimulate
                    ? "Model-Driven Commerce Intelligence"
                    : "Hybrid Search & Configurable Ranking"}
                </h3>
              </div>
              {comparisonPoints.map((p) => (
                <div
                  key={p.title}
                  className={`border-t py-6 ${cimulate ? "border-navy-muted/30" : "border-border"}`}
                >
                  <h4
                    className={`text-sm font-semibold ${cimulate ? "text-sky" : "text-foreground"}`}
                  >
                    {p.title}
                  </h4>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${cimulate ? "text-navy-muted" : "text-muted-foreground"}`}
                  >
                    {cimulate ? p.cimulate : p.algolia}
                  </p>
                </div>
              ))}
            </article>
          ))}
        </div>
        <p className="reveal mt-10 text-xl font-semibold">
          Your merchandisers already know what shoppers want. Your search should, too.
        </p>
      </div>
    </section>
  );
}

export function CommerceModel() {
  return (
    <section id="commerce-model" className="bg-secondary py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal grid items-center gap-10 lg:grid-cols-[1fr_220px]">
          <div className="max-w-4xl">
            <p className="eyebrow mb-5 text-primary">04 · The Cimulate model</p>
            <h2 className="text-4xl font-semibold md:text-6xl">
              An AI Model Tailored to Crocs' Catalog.{" "}
              <span className="text-gradient">Trained to Understand How Shoppers Shop.</span>
            </h2>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
              Cimulate builds a commerce-specific Small Language Model (SLM) tailored to the
              retailer's catalog and shopping behavior. The model learns how product purpose,
              shopper intent and context connect footwear styles, color variations and accessories
              with occasions such as gifting.
            </p>
          </div>
          <div className="mx-auto w-40 lg:w-full">
            <Mascot name="Einstein" />
          </div>
        </div>
        <div className="reveal mt-12 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl bg-navy p-7 text-navy-foreground shadow-soft">
            <Brain className="size-8 text-sky" />
            <h3 className="mt-5 text-xl font-semibold">
              Real Shopper Behavior. Smarter Product Ordering.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-navy-muted">
              Crocs' own behavioral data is the foundation for understanding how its customers shop.
              Searches, clicks, product exploration, add-to-carts and purchases inform the model
              about which products shoppers prefer and are most likely to buy.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-navy-muted">
              As shoppers continue to interact with Crocs' site, the model learns from their
              behavior to refine product relevance and ordering.
            </p>
          </article>
          <article className="rounded-3xl border bg-card p-7 shadow-soft">
            <Route className="size-8 text-primary" />
            <h3 className="mt-5 text-xl font-semibold">Simulated shopping journeys</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Simulated journeys supplement real activity where signals are limited, such as newly
              launched footwear, new colorways, seasonal collections, emerging queries and less
              frequently searched products. The model can use those additional signals to surface
              relevant products while real engagement accumulates.
            </p>
          </article>
        </div>
        <p className="reveal mt-8 text-xl font-semibold">
          Real shopper behavior + simulated journeys to fill the gaps → Conversion-focused product
          ordering
        </p>
        <div className="reveal mt-16 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border bg-card p-7 shadow-soft">
            <Eye className="size-8 text-primary" />
            <h3 className="mt-5 text-xl font-semibold">Computer vision</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Cimulate extracts colors, patterns, textures and design details from product images to
              enrich attributes that may be missing from the catalog feed.
            </p>
          </article>
          <article className="rounded-3xl bg-navy p-7 text-navy-foreground shadow-soft">
            <MessageSquareText className="size-8 text-sky" />
            <h3 className="mt-5 text-xl font-semibold">Query rewriting</h3>
            <p className="mt-3 text-sm leading-relaxed text-navy-muted">
              Cimulate interprets unfamiliar language, cultural references and emerging trends in
              terms that connect to relevant products and visual characteristics.
            </p>
            <p className="eyebrow mt-6 text-sky">Illustrative Crocs example</p>
            <p className="mt-2 font-semibold">“Barbie pink clogs” → “Bright pink clogs”</p>
            <p className="mt-3 text-sm leading-relaxed text-navy-muted">
              The phrase suggests a bright pink style even when the reference is absent from product
              descriptions. Licensed Barbie products can still be relevant. This example illustrates
              query interpretation.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Integration() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="reveal rounded-3xl border bg-card p-8 shadow-soft md:p-12">
        <p className="eyebrow mb-5 text-primary">05 · Integration</p>
        <h2 className="text-4xl font-semibold md:text-5xl">
          Keep Your Storefront. <span className="text-gradient">Upgrade Your Search.</span>
        </h2>
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
          Cimulate can work alongside Crocs' existing commerce infrastructure, allowing the team to
          upgrade the intelligence behind product discovery without requiring a full platform
          migration.
        </p>
        <p className="mt-6 text-xl font-semibold">
          Keep the storefront your customers know. Upgrade the intelligence behind search.
        </p>
      </div>
    </section>
  );
}
