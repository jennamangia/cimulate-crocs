import { useState } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Business, Hero, SearchComparison, Proof } from "@/components/microsite/Sections";
import { account } from "@/config/accounts";

afterEach(cleanup);

function SearchSections() {
  const [active, setActive] = useState(0);
  return (
    <>
      <Hero selectQuery={setActive} />
      <SearchComparison active={active} setActive={setActive} />
    </>
  );
}

describe("Crocs search comparisons", () => {
  it.each(account.queries)(
    "pairs the original screenshots for $query and supports zoom",
    (query) => {
      const { container } = render(<SearchSections />);
      const comparisons = within(container.querySelector("#today")! as HTMLElement);
      const tab = comparisons.getByRole("button", { name: `“${query.query}”` });
      fireEvent.click(tab);

      expect(tab).toHaveAttribute("aria-pressed", "true");
      expect(comparisons.getByText(`Crocs · “${query.query}”`)).toBeInTheDocument();
      expect(
        comparisons.getByText(`${query.retailer} · “${query.comparisonQuery}”`),
      ).toBeInTheDocument();
      expect(comparisons.getByRole("img", { name: /Actual Crocs/ })).toHaveAttribute(
        "src",
        query.screenshot,
      );
      expect(
        comparisons.getByRole("img", { name: new RegExp(`Actual ${query.retailer}`) }),
      ).toHaveAttribute("src", query.comparisonScreenshot);
      expect(comparisons.getByText(query.observation)).toBeInTheDocument();
      expect(comparisons.getByText(query.resultSummary)).toBeInTheDocument();

      const screenshot = comparisons.getByRole("button", {
        name: new RegExp(`${query.retailer} · captured search results`),
      });
      screenshot.focus();
      fireEvent.click(screenshot);
      expect(within(screen.getByRole("dialog")).getByRole("img")).toHaveAttribute(
        "src",
        query.comparisonScreenshot,
      );
      fireEvent.keyDown(window, { key: "Escape" });
      expect(screen.queryByRole("dialog")).toBeNull();
      expect(screenshot).toHaveFocus();
    },
  );

  it("shows the three original customer examples", () => {
    render(<Proof />);
    for (const customer of account.customerExamples) {
      expect(screen.getByText(customer.name)).toBeInTheDocument();
    }
  });

  it("shows customer success metrics without Crocs projections", () => {
    render(<Business />);
    for (const metric of account.outcomes) {
      expect(screen.getByText(metric.label)).toBeInTheDocument();
      expect(screen.getByText(metric.value)).toBeInTheDocument();
    }
    expect(screen.queryByRole("slider")).toBeNull();
  });
});
