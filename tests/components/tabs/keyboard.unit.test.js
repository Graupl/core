/**
 * Keyboard tests for the Tabs class.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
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
  vi.useRealTimers();
});

describe("Tabs keyboard controls", () => {
  it.each([
    { key: "Enter", name: "Enter" },
    { key: " ", name: "Space" },
  ])(
    "should move focus with ArrowRight and select the focused tab on $name keyup by default",
    ({ key }) => {
      vi.useFakeTimers();
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      const [firstToggle, secondToggle] = tabs.elements.tabToggles;
      const firstTab = firstToggle.dom.toggle;
      const secondTab = secondToggle.dom.toggle;
      firstTab.focus();

      firstTab.dispatchEvent(
        new KeyboardEvent("keyup", {
          key: "ArrowRight",
          bubbles: true,
          cancelable: true,
        })
      );
      vi.advanceTimersToNextFrame();

      expect(document.activeElement).toBe(secondTab);
      expect(firstToggle.isExpanded).toBe(true);
      expect(secondToggle.isExpanded).toBe(false);

      const keydown = new KeyboardEvent("keydown", {
        key,
        bubbles: true,
        cancelable: true,
      });
      const keyup = new KeyboardEvent("keyup", {
        key,
        bubbles: true,
        cancelable: true,
      });

      secondTab.dispatchEvent(keydown);

      expect(keydown.defaultPrevented).toBe(true);
      expect(secondToggle.isExpanded).toBe(false);

      secondTab.dispatchEvent(keyup);

      expect(keyup.defaultPrevented).toBe(true);
      expect(document.activeElement).toBe(secondTab);
      expect(firstToggle.isExpanded).toBe(false);
      expect(secondToggle.isExpanded).toBe(true);
    }
  );

  it("should wrap focus to the last tab with ArrowLeft and select it when automatic activation is enabled", () => {
    vi.useFakeTimers();
    tabs = new Tabs({
      tabsElement: document.querySelector(".tabs"),
      automaticActivation: true,
      initialize: true,
    });
    const [firstToggle, , thirdToggle] = tabs.elements.tabToggles;
    const firstTab = firstToggle.dom.toggle;
    const thirdTab = thirdToggle.dom.toggle;
    firstTab.focus();

    firstTab.dispatchEvent(
      new KeyboardEvent("keyup", {
        key: "ArrowLeft",
        bubbles: true,
        cancelable: true,
      })
    );
    vi.advanceTimersToNextFrame();

    expect(document.activeElement).toBe(thirdTab);
    expect(firstToggle.isExpanded).toBe(false);
    expect(thirdToggle.isExpanded).toBe(true);
  });

  it.each([
    [2, 0, "Home"],
    [1, 2, "End"],
    [2, 0, "ArrowRight"],
    [2, 1, "ArrowLeft"],
  ])(
    "should move focus from index %i to index %i on %s keyup",
    (initialIndex, expectedIndex, key) => {
      vi.useFakeTimers();
      const element = document.querySelector(".tabs");
      tabs = new Tabs({
        tabsElement: element,
        initialize: true,
      });
      const toggles = tabs.elements.tabToggles;
      const tab = toggles[initialIndex].dom.toggle;
      const expectedTab = toggles[expectedIndex].dom.toggle;
      const ancestorKeydown = vi.fn();
      const ancestorKeyup = vi.fn();
      element.addEventListener("keydown", ancestorKeydown);
      element.addEventListener("keyup", ancestorKeyup);
      tab.focus();

      const keydown = new KeyboardEvent("keydown", {
        key,
        bubbles: true,
        cancelable: true,
      });
      const keyup = new KeyboardEvent("keyup", {
        key,
        bubbles: true,
        cancelable: true,
      });

      tab.dispatchEvent(keydown);
      vi.advanceTimersToNextFrame();

      expect(keydown.defaultPrevented).toBe(true);
      expect(ancestorKeydown).not.toHaveBeenCalled();
      expect(document.activeElement).toBe(tab);

      tab.dispatchEvent(keyup);
      vi.advanceTimersToNextFrame();

      expect(keyup.defaultPrevented).toBe(true);
      expect(ancestorKeyup).not.toHaveBeenCalled();
      expect(document.activeElement).toBe(expectedTab);
      expect(tabs.currentChild).toBe(expectedIndex);
      expect(toggles[0].isExpanded).toBe(true);
      expect(toggles[1].isExpanded).toBe(false);
      expect(toggles[2].isExpanded).toBe(false);
    }
  );

  it.each([
    { name: "Tab", key: "Tab", shiftKey: false },
    { name: "Shift+Tab", key: "Tab", shiftKey: true },
    { name: "ArrowDown", key: "ArrowDown", shiftKey: false },
  ])("should leave $name to the browser", ({ key, shiftKey }) => {
    vi.useFakeTimers();
    const element = document.querySelector(".tabs");
    tabs = new Tabs({
      tabsElement: element,
      initialize: true,
    });
    const [first, second] = tabs.elements.tabToggles;
    const tab = second.dom.toggle;
    const ancestorKeydown = vi.fn();
    const ancestorKeyup = vi.fn();
    element.addEventListener("keydown", ancestorKeydown);
    element.addEventListener("keyup", ancestorKeyup);
    tab.focus();

    const keydown = new KeyboardEvent("keydown", {
      key,
      shiftKey,
      bubbles: true,
      cancelable: true,
    });
    const keyup = new KeyboardEvent("keyup", {
      key,
      shiftKey,
      bubbles: true,
      cancelable: true,
    });

    tab.dispatchEvent(keydown);
    tab.dispatchEvent(keyup);
    vi.advanceTimersToNextFrame();

    expect(keydown.defaultPrevented).toBe(false);
    expect(keyup.defaultPrevented).toBe(false);
    expect(ancestorKeydown).toHaveBeenCalledExactlyOnceWith(keydown);
    expect(ancestorKeyup).toHaveBeenCalledExactlyOnceWith(keyup);
    expect(document.activeElement).toBe(tab);
    expect(first.isExpanded).toBe(true);
    expect(second.isExpanded).toBe(false);
  });
});
