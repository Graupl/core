/**
 * Initialization tests for Navigation with Accessible Menu.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import DisclosureMenu4 from "accessible-menu-4/disclosure-menu";
import DisclosureMenu5 from "accessible-menu-5/disclosure-menu";
import generate from "../../../src/js/navigation/generator.js";
import { headerAndFooterNavigation } from "./fixtures.js";

let menu;
let addEventListener;

beforeEach(() => {
  document.body.innerHTML = headerAndFooterNavigation;
});

afterEach(() => {
  menu?.dispose?.();
  menu = null;

  // Accessible Menu 4 does not provide a disposal method.
  for (const [type, listener, options] of addEventListener?.mock.calls ?? []) {
    if (type === "click") {
      document.removeEventListener(type, listener, options);
    }
  }

  addEventListener = null;
  document.body.innerHTML = "";
  delete window.AccessibleMenu;
  delete window.AccessibleMenuStorage;
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Navigation initialization", () => {
  it.each([
    ["4.x", DisclosureMenu4],
    ["5.x", DisclosureMenu5],
  ])(
    "should initialize a navigation and its submenu with Accessible Menu %s",
    (_version, Constructor) => {
      vi.stubGlobal(
        "DisclosureMenu",
        class extends Constructor {
          constructor(options) {
            super(options);
            menu = this;
          }
        }
      );
      const context = document.querySelector("#header");
      const controller = context.querySelector(".navigation-toggle");
      const submenuToggle = context.querySelector(".submenu-toggle");
      const error = vi.spyOn(console, "error").mockImplementation(() => {});
      addEventListener = vi.spyOn(document, "addEventListener");

      generate({ context, options: { transitionClass: "" } });

      expect(error).not.toHaveBeenCalled();
      expect(controller.getAttribute("aria-controls")).toBe("main-menu");
      expect(submenuToggle.getAttribute("aria-controls")).toBe("guides-menu");
    }
  );
});
