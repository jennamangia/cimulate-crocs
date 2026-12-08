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
