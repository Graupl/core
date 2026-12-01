/**
 * Getter/Setter tests for the TabToggle class.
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
  vi.restoreAllMocks();
});

describe("TabToggle getter/setters", () => {
  describe.each([
    ["expandClass", "visible", "shown"],
    ["collapseClass", "collapsed", "hidden"],
    ["transitionClass", "animating", "changing"],
    ["transitionDuration", 80, 90],
    ["expandDuration", 100, 110],
    ["collapseDuration", 120, 130],
  ])("%s", (property, parentValue, itemValue) => {
    it("should read the current value from the parent", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      const item = tabs.elements.tabToggles[0];

      tabs[property] = parentValue;

      expect(item[property]).toBe(parentValue);
    });

    it("should update the parent through the setter", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      const [first, second] = tabs.elements.tabToggles;

      first[property] = itemValue;

      expect(tabs[property]).toBe(itemValue);
      expect(second[property]).toBe(itemValue);
    });
  });

  describe("currentEvent", () => {
    it("should read the parent's current event", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      const item = tabs.elements.tabToggles[0];

      tabs.currentEvent = "keyboard";

      expect(item.currentEvent).toBe("keyboard");
    });

    it("should update the parent's current event through the setter", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      const [first, second] = tabs.elements.tabToggles;

      first.currentEvent = "mouse";

      expect(tabs.currentEvent).toBe("mouse");
      expect(second.currentEvent).toBe("mouse");
    });
  });

  describe("shouldFocus", () => {
    it("should use the parent's focus permission", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      const [toggle] = tabs.elements.tabToggles;
      tabs.currentEvent = "keyboard";

      expect(toggle.shouldFocus).toBe(true);

      vi.spyOn(tabs, "shouldFocus", "get").mockReturnValue(false);

      expect(toggle.shouldFocus).toBe(false);
    });
  });
});
