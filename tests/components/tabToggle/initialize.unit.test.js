/**
 * Initialization tests for the TabToggle class.
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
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

describe("TabToggle initialization", () => {
  describe("initialize", () => {
    it("should associate the tab and panel using their generated IDs", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        key: "example",
        initialize: true,
      });
      const item = tabs.elements.tabToggles[1];
      const tab = item.dom.toggle;
      const panel = item.dom.content;

      expect(item.isInitialized).toBe(true);
      expect(tab.id).toBe("tab-toggle-example-1");
      expect(panel.id).toBe("tab-content-example-1");
      expect(tab.getAttribute("role")).toBe("tab");
      expect(tab.getAttribute("aria-controls")).toBe(panel.id);
      expect(panel.getAttribute("role")).toBe("tabpanel");
      expect(panel.getAttribute("aria-labelledby")).toBe(tab.id);
    });
  });
});
