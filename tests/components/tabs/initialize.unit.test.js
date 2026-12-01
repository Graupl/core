/**
 * Initialization tests for the Tabs class.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import Tabs from "../../../src/js/tabs/Tabs.js";
import TabToggle from "../../../src/js/tabs/TabToggle.js";
import { threeTabPanels, threeTabPanelsWithSelection } from "./fixtures.js";

let tabs;

beforeEach(() => {
  document.body.innerHTML = threeTabPanels;
});

afterEach(() => {
  tabs?.dispose();
  tabs = null;
  document.body.innerHTML = "";
  delete window.GrauplStorage;
  vi.restoreAllMocks();
});

describe("Tabs initialization", () => {
  describe("constructor", () => {
    it("should bootstrap without initializing by default", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
      });

      expect(tabs.isBootstrapped).toBe(true);
      expect(tabs.isInitialized).toBe(false);
      expect(tabs.elements.tabToggles).toEqual([]);
    });

    it("should forward custom configuration to each toggle", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        expandClass: ["expanded", "visible"],
        collapseClass: "collapsed",
        transitionClass: "animating",
        transitionDuration: 120,
        expandDuration: 180,
        collapseDuration: 90,
        prefix: "custom-",
        key: "example",
        initialize: true,
      });
      const toggles = tabs.elements.tabToggles;

      expect(tabs.isInitialized).toBe(true);
      expect(toggles).toHaveLength(3);
      for (const toggle of toggles) {
        expect(toggle).toBeInstanceOf(TabToggle);
        expect(toggle.isInitialized).toBe(true);
        expect(toggle.elements.parent).toBe(tabs);
        expect(toggle.classes.expand).toEqual(["expanded", "visible"]);
        expect(toggle.classes.collapse).toBe("collapsed");
        expect(toggle.classes.transition).toBe("animating");
        expect(toggle.durations.transition).toBe(120);
        expect(toggle.durations.expand).toBe(180);
        expect(toggle.durations.collapse).toBe(90);
        expect(toggle.prefix).toBe("custom-");
        expect(toggle.key).toBe("example");
      }
    });
  });

  describe("initialize", () => {
    it("should select the first tab when no tab is selected", () => {
      const tabList = document.querySelector(".tab-list");
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
      });

      tabs.initialize();

      const [firstToggle, secondToggle, thirdToggle] = tabs.elements.tabToggles;

      expect(tabs.isInitialized).toBe(true);
      expect(tabList.getAttribute("role")).toBe("tablist");
      expect(tabs.currentTabToggle).toBe(firstToggle);
      expect(firstToggle.isExpanded).toBe(true);
      expect(secondToggle.isExpanded).toBe(false);
      expect(thirdToggle.isExpanded).toBe(false);
    });

    it("should preserve a tab selected in the markup", () => {
      document.body.innerHTML = threeTabPanelsWithSelection;
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
      });

      tabs.initialize();

      const [firstToggle, secondToggle, thirdToggle] = tabs.elements.tabToggles;

      expect(tabs.isInitialized).toBe(true);
      expect(firstToggle.isExpanded).toBe(false);
      expect(secondToggle.isExpanded).toBe(true);
      expect(thirdToggle.isExpanded).toBe(false);
      expect(secondToggle.dom.toggle.getAttribute("aria-selected")).toBe(
        "true"
      );
    });

    it("should initialize explicitly with custom selectors", () => {
      const tabList = document.querySelector(".tab-list");
      const tab = document.querySelector(".tab-toggle");
      const panel = document.querySelector(".tab-content");
      tabList.classList.replace("tab-list", "custom-tab-list");
      tab.classList.replace("tab-toggle", "custom-tab");
      panel.classList.replace("tab-content", "custom-panel");
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        tabListSelector: ".custom-tab-list",
        tabTogglesSelector: ".custom-tab",
        tabContentsSelector: ".custom-panel",
      });

      tabs.initialize();

      const [toggle] = tabs.elements.tabToggles;

      expect(tabs.isInitialized).toBe(true);
      expect(tabs.dom.tabList).toBe(tabList);
      expect(tabs.dom.tabToggles).toEqual([tab]);
      expect(tabs.dom.tabContents).toEqual([panel]);
      expect(tabs.elements.tabToggles).toHaveLength(1);
      expect(toggle.dom.toggle).toBe(tab);
      expect(toggle.dom.content).toBe(panel);
    });

    it("should report an invalid automaticActivation option without initializing", () => {
      const error = vi.spyOn(console, "error").mockImplementation(() => {});
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        automaticActivation: "true",
      });

      tabs.initialize();

      expect(tabs.isInitialized).toBe(false);
      expect(tabs.isValid).toBe(false);
      expect(tabs.errors).toContainEqual(
        expect.objectContaining({
          name: "TypeError",
          message: expect.stringContaining("automaticActivation"),
        })
      );
      expect(error).toHaveBeenCalled();
    });
  });
});
