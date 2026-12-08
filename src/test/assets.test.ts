import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { account } from "@/config/accounts";
import manifest from "../../docs/screenshot-manifest.json";

describe("Original Crocs comparison screenshots", () => {
  it("preserves all eight screenshot uploads in the configured order", () => {
    const slots = account.queries.flatMap((query) => [
      query.screenshot,
      query.comparisonScreenshot,
    ]);
    expect(manifest.map((asset) => asset.path)).toEqual(slots);
    expect(manifest).toHaveLength(8);
    for (const asset of manifest) {
      const bytes = readFileSync(resolve(import.meta.dirname, "../../public", `.${asset.path}`));
      expect(bytes.length, asset.path).toBe(asset.bytes);
      expect(createHash("sha256").update(bytes).digest("hex"), asset.path).toBe(asset.sha256);
    }
  });
});
