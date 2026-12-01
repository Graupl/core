/**
 * Public method tests for the Tabs class.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import Component from "@accessible-ecosystem/core/Component.js";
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
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("Tabs public methods", () => {
  describe("initialize", () => {
    it("should inherit Core initialization", () => {
      expect(Component.prototype.initialize).toBeTypeOf("function");
      expect(Tabs.prototype.initialize).toBe(Component.prototype.initialize);
    });
  });

  describe("focusChild", () => {
    it("should blur the previous toggle and focus the requested toggle", () => {
      vi.useFakeTimers();
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      const [first, , third] = tabs.elements.tabToggles;
      tabs.currentEvent = "keyboard";

      first.focus();
      vi.advanceTimersToNextFrame();

      expect(document.activeElement).toBe(first.dom.toggle);

      tabs.focusChild(2);
      vi.advanceTimersToNextFrame();

      expect(tabs.currentChild).toBe(2);
      expect(first.focusState).toBe("none");
      expect(third.focusState).toBe("self");
      expect(document.activeElement).toBe(third.dom.toggle);
    });
  });

  describe.each([
    ["focusFirstChild", 1, 0],
    ["focusLastChild", 1, 2],
    ["focusCurrentChild", 1, 1],
    ["focusNextChild", 1, 2],
    ["focusNextChild", 2, 0],
    ["focusPreviousChild", 1, 0],
    ["focusPreviousChild", 0, 2],
  ])("%s from index %i", (method, initialIndex, expectedIndex) => {
    it("should focus the tab at the expected index", () => {
      vi.useFakeTimers();
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      const expectedToggle = tabs.elements.tabToggles[expectedIndex];
      tabs.currentEvent = "keyboard";
      tabs.currentChild = initialIndex;

      tabs[method]();
      vi.advanceTimersToNextFrame();

      expect(tabs.currentChild).toBe(expectedIndex);
      expect(document.activeElement).toBe(expectedToggle.dom.toggle);
    });
  });

  describe("blurCurrentChild", () => {
    it("should blur the current tab toggle", () => {
      vi.useFakeTimers();
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      const toggle = tabs.elements.tabToggles[1];
      tabs.currentEvent = "keyboard";
      tabs.focusChild(1);
      vi.advanceTimersToNextFrame();

      expect(document.activeElement).toBe(toggle.dom.toggle);

      tabs.blurCurrentChild();
      vi.advanceTimersToNextFrame();

      expect(toggle.focusState).toBe("none");
      expect(document.activeElement).toBe(document.body);
    });
  });

  describe("dispose", () => {
    it("should dispose children before disposing the parent", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      const toggleDisposals = tabs.elements.tabToggles.map((toggle) =>
        vi.spyOn(toggle, "dispose")
      );
      const parentDispose = vi.spyOn(Component.prototype, "dispose");

      tabs.dispose();

      expect(toggleDisposals).toHaveLength(3);
      expect(parentDispose.mock.contexts.at(-1)).toBe(tabs);
      for (const toggleDispose of toggleDisposals) {
        expect(toggleDispose).toHaveBeenCalledOnce();
        expect(toggleDispose.mock.invocationCallOrder[0]).toBeLessThan(
          parentDispose.mock.invocationCallOrder.at(-1)
        );
      }
    });
  });
});
