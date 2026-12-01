/**
 * Getter/Setter tests for the Tabs class.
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

describe("Tabs getter/setters", () => {
  describe.each([
    ["expandClass", "visible", "expand"],
    ["collapseClass", ["collapsed", "hidden"], "collapse"],
    ["transitionClass", "animating", "transition"],
  ])("%s", (property, value, key) => {
    it("should update the configured class", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
      });

      tabs[property] = value;

      expect(tabs[property]).toEqual(value);
      expect(tabs.classes[key]).toEqual(value);
    });

    it("should reject an invalid class without changing the value", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        [property]: "original",
      });

      expect(() => {
        tabs[property] = 12;
      }).toThrow(TypeError);
      expect(tabs[property]).toBe("original");
    });
  });

  describe.each([
    ["transitionDuration", "--graupl-tabs-transition-duration"],
    ["expandDuration", "--graupl-tabs-open-transition-duration"],
    ["collapseDuration", "--graupl-tabs-close-transition-duration"],
  ])("%s", (property, customProperty) => {
    it("should update its CSS custom property", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });

      tabs[property] = 75;

      expect(tabs[property]).toBe(75);
      expect(tabs.dom.tabs.style.getPropertyValue(customProperty)).toBe("75ms");
    });

    it("should reject an invalid duration without changing the value", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
      });

      expect(() => {
        tabs[property] = "75";
      }).toThrow(TypeError);
      expect(tabs[property]).toBe(300);
    });
  });

  describe("currentChild", () => {
    it("should update the current index", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });

      tabs.currentChild = 1;

      expect(tabs.currentChild).toBe(1);
    });

    it.each([-1, 3])("should ignore the out-of-range index %i", (index) => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      tabs.currentChild = 1;

      tabs.currentChild = index;

      expect(tabs.currentChild).toBe(1);
    });

    it("should reject an invalid index type without changing the current index", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      tabs.currentChild = 1;

      expect(() => {
        tabs.currentChild = "2";
      }).toThrow(TypeError);
      expect(tabs.currentChild).toBe(1);
    });
  });

  describe("currentTabToggle", () => {
    it("should return the toggle at the current index", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      tabs.currentChild = 1;

      expect(tabs.currentTabToggle).toBe(tabs.elements.tabToggles[1]);
    });
  });

  describe("isAutomatic", () => {
    it("should update automatic activation", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        automaticActivation: true,
      });

      expect(tabs.isAutomatic).toBe(true);

      tabs.isAutomatic = false;

      expect(tabs.isAutomatic).toBe(false);
    });

    it("should reject an invalid boolean without changing the value", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        automaticActivation: true,
      });

      expect(() => {
        tabs.isAutomatic = "false";
      }).toThrow(TypeError);
      expect(tabs.isAutomatic).toBe(true);
    });
  });
});
