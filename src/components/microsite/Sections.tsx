import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { account } from "@/config/accounts";

import { Button } from "@/components/ui/button";
import { Search, X, ZoomIn } from "lucide-react";
import astro from "@/assets/characters/astro-trim.png";

const a = account;

export function useReveal() {
  useEffect(() => {
    const show = (el: Element) => el.classList.add("in");
    if (typeof IntersectionObserver === "undefined") {
      document.querySelectorAll(".reveal").forEach(show);
      return;
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }),
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );
    const watch = () =>
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    // Backstop when the browser throttles observers (embedded or background previews):
    // reveal anything already above the bottom of the viewport.
    const check = () =>
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) show(el);
      });
    watch();
    check();
    // Sections re-rendered or remounted after mount (hot updates, keyed tab changes) get new nodes.
    const mo = new MutationObserver(() => {
      watch();
      check();
    });
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
}

function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return <p className={`eyebrow mb-5 ${dark ? "text-sky" : "text-primary"}`}>{children}</p>;
}

function Typewriter({ phrases }: { phrases: string[] }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const full = phrases[i] ?? "";
    const t = setTimeout(
      () => {
        if (!del && n < full.length) setN(n + 1);
        else if (!del) setDel(true);
        else if (n > 0) setN(n - 1);
        else {
          setDel(false);
          setI((i + 1) % phrases.length);
        }
      },
      !del && n === full.length ? 1800 : del ? 22 : 55,
    );
    return () => clearTimeout(t);
  }, [n, del, i, phrases]);
  return (
    <span>
      {(phrases[i] ?? "").slice(0, n)}
      <span className="animate-blink ml-0.5 inline-block h-6 w-0.5 translate-y-1 bg-primary" />
    </span>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function Cloud({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="-4 -4 136 80"
      aria-hidden
      className={`overflow-visible ${className}`}
      fill="currentColor"
    >
      <path d="M28 70a24 24 0 0 1-2-47.9A30 30 0 0 1 82 16a22 22 0 0 1 30 22A16 16 0 0 1 110 70Z" />
    </svg>
  );
}

/** Approved Salesforce character artwork, shown at its natural proportions on a transparent background. */
function Mascot({ className = "" }: { className?: string }) {
  return (
    <img
      data-mascot="Astro"
      src={astro}
      alt="Salesforce Astro"
      className={`h-auto w-full object-contain drop-shadow-[0_24px_40px_rgba(3,45,96,0.35)] ${className}`}
    />
  );
}

/* 1 — Hero */
export function Hero({ selectQuery }: { selectQuery: (index: number) => void }) {
  return (
    <section className="bg-hero relative flex min-h-[88svh] items-center overflow-hidden text-navy-foreground">
      <Cloud className="pointer-events-none absolute -left-16 top-16 w-72 text-sky/10" />
      <Cloud className="pointer-events-none absolute right-10 top-10 w-40 text-sky/15" />
      <Cloud className="pointer-events-none absolute -bottom-10 right-1/3 w-96 text-primary/20" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.25fr_1fr]">
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-4">
            <img src="/images/crocs/logo.svg" alt="Crocs" width={118} height={25} />
            <span className="inline-flex items-center gap-2 rounded-full border border-sky/30 bg-navy/40 px-4 py-1.5 text-xs font-bold uppercase text-sky">
              <Cloud className="w-5" /> Salesforce · Cimulate
            </span>
          </div>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.04] sm:text-5xl md:text-7xl">
            Your Products Are More Than Their Metadata.{" "}
            <span className="block text-sky">Your Search Should Understand That.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-navy-muted md:text-xl">
            Unlock more intelligence from Crocs' existing catalog, product imagery and shopper
            behavior — without requiring your team to constantly enrich product data, create tags or
            manually tune relevance.
          </p>
          <form
            className="relative mt-10 max-w-xl"
            action="#today"
            onSubmit={(event) => {
              event.preventDefault();
              const query = String(new FormData(event.currentTarget).get("query") ?? "")
                .trim()
                .toLowerCase();
              const match = a.queries.findIndex((item) => item.query === query);
              if (match >= 0) selectQuery(match);
              document.getElementById("today")?.scrollIntoView();
            }}
          >
            <div className="flex items-center gap-3 rounded-2xl bg-card px-5 py-3 text-lg text-card-foreground shadow-glow">
              <button
                type="submit"
                className="shrink-0 rounded-md p-1 text-primary"
                aria-label="View search example"
              >
                <SearchIcon />
              </button>
              <input
                name="query"
                aria-label="Try a search example"
                list="search-examples"
                className="peer min-w-0 flex-1 py-1 outline-none focus-visible:ring-2 focus-visible:ring-primary"
                placeholder=" "
              />
              <div
                className="pointer-events-none absolute left-16 hidden peer-placeholder-shown:block peer-focus:hidden"
                aria-hidden="true"
              >
                <Typewriter phrases={a.heroSearches} />
              </div>
              <datalist id="search-examples">
                {a.heroSearches.map((query) => (
                  <option key={query} value={query} />
                ))}
              </datalist>
            </div>
          </form>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-sm">
          <div className="rounded-[2rem] border border-sky/20 bg-navy/40 p-6 shadow-glow backdrop-blur">
            <div className="relative">
              <Cloud className="pointer-events-none absolute inset-x-6 bottom-2 text-sky/15" />
              <Mascot className="animate-float relative" />
            </div>
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-sky/25 bg-primary/10 px-5 py-6 text-center shadow-glow">
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-brand"
              />
              <p className="text-xl font-bold leading-[1.18] tracking-tight md:text-2xl">
                <span className="block text-navy-foreground">Less Manual Effort.</span>
                <span className="mt-1 block text-sky">More Intelligent Discovery.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <a
        href="#today"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-navy-muted"
      >
        <span className="flex h-9 w-5 justify-center rounded-full border border-navy-muted pt-1.5">
          <span className="animate-scrolldot h-1.5 w-1 rounded-full bg-navy-muted" />
        </span>
        Scroll
      </a>
    </section>
  );
}

function QueryTabs({
  active,
  setActive,
  dark,
}: {
  active: number;
  setActive: (i: number) => void;
  dark?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {a.queries.map((q, i) => (
        <Button
          key={q.id}
          onClick={() => setActive(i)}
          aria-pressed={i === active}
          className={`h-auto whitespace-normal rounded-full border px-4 py-2 text-sm font-medium transition-all ${
            i === active
              ? "border-primary bg-primary text-primary-foreground shadow-glow"
              : dark
                ? "border-navy-muted/30 text-navy-muted hover:border-sky hover:text-navy-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground"
          }`}
        >
          “{q.query}”
        </Button>
      ))}
    </div>
  );
}

export function Lightbox({ src, onClose }: { src: string | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!src) return;
    const previous = document.activeElement;
    closeRef.current?.focus();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", key);
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [src, onClose]);
  if (!src) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enlarged search screenshot"
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-auto bg-navy/95 p-4 md:p-10"
    >
      <img
        src={src}
        alt="Original full-size search screenshot"
        className="mx-auto w-full min-w-[48rem] max-w-[1800px] rounded-lg"
        onClick={(e) => e.stopPropagation()}
      />
      <Button
        ref={closeRef}
        aria-label="Close enlarged screenshot"
        onClick={onClose}
        size="icon"
        className="fixed right-6 top-6"
      >
        <X />
      </Button>
    </div>
  );
}

function EvidenceImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (failedSrc === src)
    return (
      <span
        role="status"
        className="flex min-h-64 items-center justify-center bg-muted p-10 text-center text-sm text-muted-foreground"
      >
        Original screenshot awaiting file upload.
      </span>
    );
  return <img src={src} alt={alt} className={className} onError={() => setFailedSrc(src)} />;
}

function Screenshot({
  src,
  onZoom,
  retailer,
}: {
  src: string;
  onZoom: () => void;
  retailer: string;
}) {
  return (
    <Button
      onClick={onZoom}
      variant="ghost"
      className="group relative block h-auto w-full whitespace-normal p-0 cursor-zoom-in overflow-hidden rounded-2xl border bg-card shadow-soft"
    >
      <div className="flex items-center gap-1.5 border-b bg-muted px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="ml-3 text-xs text-muted-foreground">
          {retailer} · captured search results
        </span>
      </div>
      <EvidenceImage
        src={src}
        alt={`Actual ${retailer} search results screenshot`}
        className="w-full transition-transform duration-700 group-hover:scale-[1.02]"
      />
      <span className="absolute bottom-4 right-4 rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-navy-foreground opacity-90">
        Click to zoom
      </span>
    </Button>
  );
}

/* Captured search experiences from the retailers shown. */
export function SearchComparison({
  active,
  setActive,
}: {
  active: number;
  setActive: (index: number) => void;
}) {
  const [zoom, setZoom] = useState<string | null>(null);
  const closeZoom = useCallback(() => setZoom(null), []);
  const q = a.queries[active];
  if (!q) return null;

  return (
    <section id="today" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="reveal max-w-4xl">
        <Eyebrow>01 · The search experience today</Eyebrow>
        <h2 className="text-4xl font-semibold md:text-6xl">
          How Much Work Goes Into <span className="text-gradient">Getting Search Right?</span>
        </h2>
        <p className="mt-6 text-lg text-muted-foreground">
          Shoppers describe products in ways that don't always align with catalog terminology,
          product attributes or existing tags. Delivering relevant results shouldn't require
          merchandising teams to anticipate every possible way a customer might search.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          Each screenshot shows results from the named retailer’s own catalog.
        </p>
      </div>
      <div className="reveal mt-10">
        <QueryTabs active={active} setActive={setActive} />
      </div>
      <div key={q.id} className="animate-in fade-in slide-in-from-bottom-3 mt-8 duration-500">
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-navy p-5 text-navy-foreground shadow-soft">
          <Search className="size-5 text-sky" />
          <h3 className="text-lg font-semibold">{q.focus}</h3>
        </div>
        <div className="mt-6 grid items-start gap-8 md:grid-cols-2">
          {[
            {
              retailer: "Crocs",
              query: q.query,
              label: "Current search experience",
              src: q.screenshot,
              summary: q.observation,
            },
            {
              retailer: q.retailer,
              query: q.comparisonQuery,
              label: "Powered by Cimulate",
              src: q.comparisonScreenshot,
              summary: q.resultSummary,
            },
          ].map(({ retailer, query, label, src, summary }) => (
            <article key={retailer} className="min-w-0">
              <p className="eyebrow text-primary">{label}</p>
              <h4 className="my-3 text-xl font-semibold">
                {retailer} · “{query}”
              </h4>
              <Screenshot src={src} retailer={retailer} onZoom={() => setZoom(src)} />
              <p className="mt-4 rounded-2xl border bg-card p-5 text-sm leading-relaxed text-muted-foreground shadow-soft">
                {summary}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-primary/15 bg-secondary/65 p-5">
          <p className="text-sm font-semibold text-primary">What Cimulate can help understand</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{q.modelInsight}</p>
          {q.takeaway && <p className="mt-3 text-sm font-semibold">{q.takeaway}</p>}
        </div>
      </div>
      <p className="reveal mt-8 text-xl font-semibold">
        Your team shouldn't have to predict every search query to deliver relevant results.
      </p>
      <Lightbox src={zoom} onClose={closeZoom} />
    </section>
  );
}

export function Business() {
  return (
    <section id="outcomes" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal">
          <Eyebrow>06 · Customer Success Metrics</Eyebrow>
          <h2 className="text-4xl font-semibold md:text-5xl">
            Better discovery. Measurable business impact.
          </h2>
        </div>
        <p className="reveal mt-5 max-w-3xl text-lg text-muted-foreground">
          Better discovery can help Crocs shoppers find the right footwear or accessory, while
          giving merchandisers more time to focus on launches, sell-through and conversion.
        </p>
        <div className="reveal mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {a.outcomes.map((m) => (
            <article key={m.label} className="rounded-lg border bg-card p-6 shadow-soft">
              <p className="font-display text-4xl font-semibold text-primary md:text-5xl">
                {m.value}
              </p>
              <p className="mt-3 text-sm font-semibold">{m.label}</p>
            </article>
          ))}
        </div>
        <p className="mt-5 max-w-4xl text-xs leading-relaxed text-muted-foreground">
          Source: Customer Success Metrics — outcomes reported by Cimulate customers. Individual
          results vary and are not a guarantee of performance.
        </p>
      </div>
    </section>
  );
}

export function Proof() {
  const [zoom, setZoom] = useState<string | null>(null);
  return (
    <section id="customers" className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal max-w-4xl">
          <Eyebrow>05 · Real Customer Search Examples</Eyebrow>
          <h2 className="text-4xl font-semibold md:text-5xl">
            Different Shoppers. Different Intentions. One Smarter Search.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            From specialized terminology to personal style and shopping occasions, Cimulate
            understands what shoppers actually mean.
          </p>
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-12 lg:grid-cols-3 lg:gap-y-0">
          {a.customerExamples.map((c) => (
            <article
              key={c.name}
              className="reveal min-w-0 lg:grid lg:grid-rows-subgrid lg:row-span-5"
            >
              <p className="text-xl font-bold">{c.name}</p>
              <h3 className="min-h-16 pt-3 text-lg font-semibold">“{c.query}”</h3>
              <div className="flex pt-4">
                <Button
                  variant="ghost"
                  onClick={() => setZoom(c.screenshot)}
                  aria-label={`Enlarge ${c.name} search screenshot`}
                  className="relative flex h-auto w-full items-center justify-center rounded-lg border bg-card p-0"
                >
                  <span className="relative block w-full">
                    <EvidenceImage
                      src={c.screenshot}
                      alt={`${c.name} original search results for ${c.query}`}
                      className="block h-auto w-full object-contain"
                    />
                    <span className="absolute bottom-3 right-3 rounded-md bg-primary p-2 text-primary-foreground">
                      <ZoomIn />
                    </span>
                  </span>
                </Button>
              </div>
              <p className="pt-5 text-sm leading-relaxed text-muted-foreground">{c.explanation}</p>
              <p className="pt-4 text-sm font-semibold text-primary">{c.takeaway}</p>
            </article>
          ))}
        </div>
      </div>
      <Lightbox src={zoom} onClose={() => setZoom(null)} />
    </section>
  );
}

export function Closing() {
  return (
    <section className="relative overflow-hidden bg-navy py-28 text-navy-foreground md:py-36">
      <Cloud className="pointer-events-none absolute -left-20 bottom-0 w-96 text-primary/25" />
      <Cloud className="pointer-events-none absolute right-0 top-10 w-64 text-sky/10" />
      <div className="reveal relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1fr_260px]">
        <div>
          <h2 className="text-4xl font-semibold leading-[1.08] md:text-6xl">
            More Intelligence. Less Manual Maintenance.
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed md:text-xl">
            Crocs shouldn't have to constantly enrich its catalog, anticipate every shopper query or
            manually correct relevance to deliver an intuitive product discovery experience.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-navy-muted">
            Cimulate combines a commerce-specific Small Language Model, visual product
            understanding, real shopper behavior and simulated shopping journeys to connect shoppers
            with relevant products while reducing the operational burden on merchandising teams.
          </p>
          <ul className="mt-6 list-disc space-y-2 pl-5 font-semibold marker:text-sky">
            <li>Understand more from the product data you already have.</li>
            <li>Connect shoppers with products that meet their needs.</li>
            <li>Give your merchandising team time back to focus on growth.</li>
          </ul>
          <p className="mt-8 inline-block rounded-2xl bg-primary px-6 py-4 text-lg font-semibold text-primary-foreground">
            That's the Cimulate difference.
          </p>
        </div>
        <div className="relative mx-auto w-56 md:w-64">
          <Cloud className="pointer-events-none absolute inset-x-0 bottom-0 text-sky/15" />
          <Mascot className="animate-float relative" />
        </div>
      </div>
    </section>
  );
}
