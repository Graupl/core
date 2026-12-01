/**
 * Protected method tests for the Tabs class.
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

describe("Tabs protected methods", () => {
  describe("_setIds", () => {
    it("should preserve existing IDs on the tabs and tab list", () => {
      const element = document.querySelector(".tabs");
      const tabList = document.querySelector(".tab-list");
      element.id = "existing-tabs";
      tabList.id = "existing-tab-list";
      tabs = new Tabs({
        tabsElement: element,
        key: "example",
        initialize: true,
      });

      expect(tabs.isInitialized).toBe(true);
      expect(tabs.id).toBe("existing-tabs");
      expect(element.id).toBe("existing-tabs");
      expect(tabList.id).toBe("existing-tab-list");
    });
  });

  describe("_setCustomProps", () => {
    it("should use the configured prefix and fallback durations", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        prefix: "custom-",
        transitionDuration: 120,
        expandDuration: 80,
        initialize: true,
      });
      const style = tabs.dom.tabs.style;

      expect(style.getPropertyValue("--custom-tabs-transition-duration")).toBe(
        "120ms"
      );
      expect(
        style.getPropertyValue("--custom-tabs-open-transition-duration")
      ).toBe("80ms");
      expect(
        style.getPropertyValue("--custom-tabs-close-transition-duration")
      ).toBe("120ms");

      tabs.transitionDuration = 180;

      expect(style.getPropertyValue("--custom-tabs-transition-duration")).toBe(
        "180ms"
      );
      expect(
        style.getPropertyValue("--custom-tabs-open-transition-duration")
      ).toBe("80ms");
      expect(
        style.getPropertyValue("--custom-tabs-close-transition-duration")
      ).toBe("180ms");
    });
  });
});
