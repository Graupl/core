/**
 * Protected method tests for the TabToggle class.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import Tabs from "../../../src/js/tabs/Tabs.js";
import { threeTabPanels } from "../tabs/fixtures.js";

let tabs;

beforeEach(() => {
  document.body.innerHTML = threeTabPanels;
});

afterEach(() => {
  tabs?.dispose();
  tabs = null;
  document.body.innerHTML = "";
  delete window.GrauplStorage;
});

describe("TabToggle protected methods", () => {
  describe("_setIds", () => {
    it("should preserve existing IDs and use them in the ARIA relationships", () => {
      const [, tab] = document.querySelectorAll(".tab-toggle");
      const [, panel] = document.querySelectorAll(".tab-content");
      tab.id = "setup-tab";
      panel.id = "setup-panel";
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        key: "example",
        initialize: true,
      });
      const item = tabs.elements.tabToggles[1];

      expect(item.isInitialized).toBe(true);
      expect(item.id).toBe("setup-tab");
      expect(tab.id).toBe("setup-tab");
      expect(panel.id).toBe("setup-panel");
      expect(tab.getAttribute("aria-controls")).toBe("setup-panel");
      expect(panel.getAttribute("aria-labelledby")).toBe("setup-tab");
    });
  });

  describe("_registerEvents", () => {
    it.each([
      ["expand", 1, "false", "-1", "true", "0"],
      ["collapse", 0, "true", "0", "false", "-1"],
    ])(
      "should update ARIA and tabindex when calling %s with emit set to false",
      (
        method,
        index,
        initialSelection,
        initialTabIndex,
        selection,
        tabIndex
      ) => {
        tabs = new Tabs({
          tabsElement: document.querySelector(".tabs"),
          initialize: true,
        });
        const toggle = tabs.elements.tabToggles[index];
        const tab = toggle.dom.toggle;
        const listener = vi.fn();
        tab.addEventListener(toggle.getEventName(method), listener);

        expect(tab.getAttribute("aria-selected")).toBe(initialSelection);
        expect(tab.getAttribute("tabindex")).toBe(initialTabIndex);

        toggle[method]({ emit: false });

        expect(tab.getAttribute("aria-selected")).toBe(selection);
        expect(tab.getAttribute("tabindex")).toBe(tabIndex);
        expect(listener).not.toHaveBeenCalled();
      }
    );
  });
});
