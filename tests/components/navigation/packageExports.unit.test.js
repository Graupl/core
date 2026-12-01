/**
 * Package export tests for the Navigation generator.
 */

import { createRequire } from "node:module";
import { describe, it, expect } from "vitest";

describe("Navigation generator exports", () => {
  it("should expose the generator as an ES module", async () => {
    const { default: bundledGenerator } =
      await import("../../../dist/js/generator/navigation.es.js");

    const { default: generate } =
      await import("@graupl/core/navigation/generator");

    expect(generate).toBeTypeOf("function");
    expect(generate).toBe(bundledGenerator);
  });

  it("should expose the generator as a CommonJS module", () => {
    const require = createRequire(import.meta.url);
    const bundledGenerator = require("../../../dist/js/generator/navigation.cjs");

    const generate = require("@graupl/core/navigation/generator");

    expect(generate).toBeTypeOf("function");
    expect(generate).toBe(bundledGenerator);
  });
});
