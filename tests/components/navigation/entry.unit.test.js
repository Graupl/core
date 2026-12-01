/**
 * Standalone entry tests for Navigation.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { headerAndFooterNavigation } from "./fixtures.js";

let initializeNavigation;

beforeEach(() => {
  document.body.innerHTML = headerAndFooterNavigation;
});

afterEach(() => {
  if (initializeNavigation) {
    document.removeEventListener("DOMContentLoaded", initializeNavigation);
    initializeNavigation = null;
  }

  document.body.innerHTML = "";
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Navigation standalone entry", () => {
  it("should call the menu constructor when the DOM is ready", async () => {
    const DisclosureMenu = vi.fn(class {});
    vi.stubGlobal("DisclosureMenu", DisclosureMenu);
    const headerMenu = document.querySelector("#header .menu");
    const footerMenu = document.querySelector('[aria-label="Footer"] .menu');
    const addEventListener = vi.spyOn(document, "addEventListener");

    await import("../../../src/js/navigation/index.js");

    initializeNavigation = addEventListener.mock.calls.find(
      ([type]) => type === "DOMContentLoaded"
    )?.[1];

    expect(DisclosureMenu).not.toHaveBeenCalled();

    document.dispatchEvent(new Event("DOMContentLoaded"));

    expect(DisclosureMenu).toHaveBeenCalledTimes(2);
    expect(DisclosureMenu).toHaveBeenCalledWith(
      expect.objectContaining({ menuElement: headerMenu })
    );
    expect(DisclosureMenu).toHaveBeenCalledWith(
      expect.objectContaining({ menuElement: footerMenu })
    );
  });
});
