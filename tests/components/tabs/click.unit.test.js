/**
 * Click tests for the Tabs class.
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import Tabs from "../../../src/js/tabs/Tabs.js";
import { threeTabPanels } from "./fixtures.js";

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

describe("Tabs clicks", () => {
  describe("_handleClick", () => {
    it("should select the clicked tab and collapse the previously selected tab", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      const [firstToggle, secondToggle] = tabs.elements.tabToggles;

      secondToggle.dom.toggle.click();

      expect(tabs.currentTabToggle).toBe(secondToggle);
      expect(firstToggle.isExpanded).toBe(false);
      expect(secondToggle.isExpanded).toBe(true);
    });
  });
});
