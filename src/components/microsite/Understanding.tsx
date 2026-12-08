import { ArrowDown, Brain, Eye, LineChart, Route } from "lucide-react";

const iconStyle =
  "inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-card text-primary";
const cardStyle = "min-w-0 rounded-2xl border p-6 shadow-soft md:p-8";

const modelInputs = [
  {
    icon: Eye,
    title: "See What Your Catalog Doesn't Say",
    body: "Computer vision identifies colors, patterns, textures, silhouettes and design details directly from product imagery. For Crocs, that can mean recognizing footwear shapes, styles, embellishments and color variations that may be inconsistently tagged.",
    takeaway: "Deeper visual product understanding without manually tagging every detail.",
  },
  {
    icon: LineChart,
    title: "Learn From How Your Customers Shop",
    body: "Crocs’ real behavioral data is foundational. Searches, clicks, product exploration, add-to-carts and purchases teach the model how shoppers engage with the catalog and which products they prefer.",
    takeaway: "Your shopper data remains central to relevance and product ordering.",
  },
  {
    icon: Route,
    title: "Fill the Gaps Through Simulated Shopping Journeys",
    body: "Simulated journeys supplement real behavioral data, helping the model learn about shopping missions, product relationships and emerging queries when interaction history is limited.",
    takeaway: "Improve understanding where real-world signals are limited.",
  },
];

const shoppingMissions = [
  "Back-to-school footwear",
  "Gifts for dad",
  "Summer vacation shoes",
  "New seasonal colorways",
  "Newly launched collections",
];

export function ModelFoundation() {
  return (
    <section id="technology" className="bg-secondary/50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal max-w-4xl">
          <p className="eyebrow mb-5 text-primary">02 · The Cimulate model</p>
          <h2 className="text-3xl font-semibold sm:text-4xl md:text-5xl">
            Imperfect Product Data. <span className="text-gradient">Intelligent Search.</span>
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Cimulate's commerce-specific Small Language Model learns about products beyond what's
            explicitly provided in the catalog, using product imagery, shopper behavior and
            simulated shopping journeys to build deeper product understanding.
          </p>
        </div>

        <div className="reveal mt-8 space-y-4 md:mt-10">
          <article
            className={`${cardStyle} border-primary/15 bg-linear-to-br from-secondary to-card`}
          >
            <div className="flex items-start gap-3 sm:items-center">
              <span className={iconStyle}>
                <Brain className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl leading-snug font-semibold md:text-2xl">
                A Commerce-Specific Small Language Model
              </h3>
            </div>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
              The SLM combines Crocs’ catalog data with visual features and signals about how
              shoppers discover, compare and choose products. It learns what products are for, what
              shoppers mean and which products are relevant to the task.
            </p>
          </article>

          <div className="grid gap-4 md:grid-cols-3">
            {modelInputs.map(({ icon: Icon, title, body, takeaway }) => (
              <article key={title} className={`${cardStyle} flex flex-col bg-card`}>
                <span className={iconStyle}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{body}</p>
                <div className="mt-auto pt-5">
                  <p className="border-t border-primary/15 pt-4 text-sm font-semibold text-primary">
                    {takeaway}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-3 rounded-2xl border border-sky/25 bg-navy p-6 text-center text-navy-foreground shadow-soft md:p-8">
            <p className="font-semibold text-sky">
              Commerce-Specific SLM + Visual Product Understanding + Real Shopper Behavior +
              Simulated Journeys
            </p>
            <ArrowDown className="mx-auto size-4 text-sky" aria-hidden="true" />
            <p className="text-lg font-semibold">Deeper Product Understanding</p>
            <ArrowDown className="mx-auto size-4 text-sky" aria-hidden="true" />
            <p className="text-lg font-semibold">
              Less Manual Metadata Enrichment and Relevance Correction
            </p>
          </div>

          <article
            className={`${cardStyle} grid gap-5 border-primary/15 bg-card md:grid-cols-[1.18fr_1fr] md:gap-8`}
          >
            <div>
              <h3 className="text-xl font-semibold">Why Simulated Shopping Journeys Matter</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Cimulate uses simulated journeys to learn how shoppers may discover, compare and
                choose products across shopping missions. The journeys supplement Crocs’ real
                activity and help the SLM connect product purpose to occasions that have little
                history, reducing how many queries and occasion tags merchandisers need to
                anticipate. The model learns relevance relationships. Product specifications still
                come from verified catalog information.
              </p>
            </div>
            <div className="rounded-xl border border-primary/15 bg-secondary/65 p-4">
              <h4 className="font-semibold">Where shopper signals may be limited</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {shoppingMissions.map((mission) => (
                  <li
                    key={mission}
                    className="rounded-full border border-primary/15 bg-card px-3 py-1 text-sm"
                  >
                    {mission}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">
                The same approach helps with long-tail queries and products with little interaction
                history.
              </p>
            </div>
            <p className="border-t border-primary/15 pt-4 text-sm font-semibold text-primary md:col-span-2">
              Fewer manually anticipated search scenarios. More model-driven product understanding.
            </p>
          </article>
        </div>

        <aside
          className={`${cardStyle} reveal mt-8 border-primary/15 bg-linear-to-br from-secondary to-card`}
        >
          <h3 className="text-xl font-semibold md:text-2xl">
            Your Catalog Doesn't Need to Be Perfect to Get Started.
          </h3>
          <p className="mt-3 max-w-4xl leading-relaxed text-muted-foreground">
            Retail catalogs aren't always perfectly structured. Product descriptions may be
            incomplete, visual characteristics may be inconsistently tagged and new products may
            have little behavioral history. Cimulate is designed to learn from existing catalog
            information, product imagery and shopper behavior, supplemented by simulated journeys,
            to reduce extensive manual data preparation and ongoing relevance correction.
          </p>
          <p className="mt-4 text-sm font-semibold text-primary">
            Start with the product information you have. Let the model build a deeper understanding.
          </p>
        </aside>
      </div>
    </section>
  );
}

const comparisonPoints = [
  {
    title: "Product Understanding",
    algolia:
      "Hybrid keyword and semantic vector retrieval connects shopper queries to indexed product content and catalog attributes. Retailers can also use AI-powered enrichment and related capabilities.",
    cimulate:
      "A retailer-specific commerce SLM learns product purpose, context and shopper intent using catalog data, AI-extracted visual features and commerce-specific training.",
  },
  {
    title: "Search Terminology and Metadata",
    algolia:
      "Retailers can use searchable attributes, synonyms, rules and AI-assisted tools to optimize product discovery.",
    cimulate:
      "Model-driven understanding is designed to reduce reliance on manually anticipating every query variation, synonym, product attribute or shopping occasion.",
  },
  {
    title: "Behavioral Learning and Cold Start",
    algolia:
      "Behavioral signals can inform relevance and re-ranking, while newly introduced products may have limited engagement history.",
    cimulate:
      "Real shopper behavior is foundational, and simulated shopping journeys help fill gaps when product or query-level interaction signals are limited.",
  },
  {
    title: "Merchandising Effort",
    algolia:
      "Configurable ranking, merchandising rules and AI-assisted tools support relevance optimization and business strategies.",
    cimulate:
      "Model-driven relevance aims to reduce routine corrective work so merchandisers can spend more time on intentional commercial strategy.",
  },
];

export function Comparison() {
  return (
    <section id="comparison" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal max-w-5xl">
          <p className="eyebrow mb-5 text-primary">03 · Algolia vs. Cimulate</p>
          <h2 className="text-4xl font-semibold md:text-6xl">
            From Manual Optimization to{" "}
            <span className="text-gradient">Model-Driven Intelligence.</span>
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
          Merchandising controls should drive business strategy, not compensate for gaps in product
          understanding.
        </p>
      </div>
    </section>
  );
}

const merchandisingPriorities = [
  {
    title: "Less Time Spent On",
    style: "border bg-card",
    items: [
      "Manually enriching product metadata",
      "Creating and maintaining tags",
      "Managing synonym lists",
      "Correcting irrelevant search results",
      "Building routine boost and bury rules",
      "Troubleshooting new product visibility",
    ],
  },
  {
    title: "More Time Spent On",
    style: "border border-sky/25 bg-navy text-navy-foreground",
    items: [
      "Seasonal merchandising strategies",
      "New product and collection launches",
      "Brand storytelling and collaborations",
      "Strategic product placement",
      "Improving full-price sell-through",
      "Growing conversion and revenue",
    ],
  },
];

export function Merchandising() {
  return (
    <section id="merchandising" className="bg-secondary/50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal">
          <p className="eyebrow mb-5 text-primary">04 · Merchandising efficiency</p>
          <h2 className="text-4xl font-semibold md:text-6xl">
            Let Merchandisers <span className="text-gradient">Merchandise.</span>
          </h2>
          <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
            Less time making search work. More time merchandising for growth.
          </p>
        </div>
        <div className="reveal mt-8 grid gap-4 md:mt-10 md:grid-cols-2">
          {merchandisingPriorities.map(({ title, style, items }) => (
            <article key={title} className={`${cardStyle} ${style}`}>
              <h3 className="text-xl font-semibold md:text-2xl">{title}</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-primary">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="reveal mt-8 text-xl font-semibold">
          Give merchandising teams time back to focus on growth, not constant search maintenance.
        </p>
      </div>
    </section>
  );
}
