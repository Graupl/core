/**
 * Public method tests for the TabToggle class.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import Component from "@accessible-ecosystem/core/Component.js";
import CollapsibleComponent from "@accessible-ecosystem/core/CollapsibleComponent.js";
import Tabs from "../../../src/js/tabs/Tabs.js";
import TabToggle from "../../../src/js/tabs/TabToggle.js";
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

describe("TabToggle public methods", () => {
  describe.each(["initialize", "dispose"])("%s", (method) => {
    it("should inherit the Core implementation", () => {
      expect(Component.prototype[method]).toBeTypeOf("function");
      expect(TabToggle.prototype[method]).toBe(Component.prototype[method]);
    });
  });

  describe.each(["collapse", "focus", "blur", "lock", "unlock"])(
    "%s",
    (method) => {
      it("should inherit the Core implementation", () => {
        expect(CollapsibleComponent.prototype[method]).toBeTypeOf("function");
        expect(TabToggle.prototype[method]).toBe(
          CollapsibleComponent.prototype[method]
        );
      });
    }
  );

  describe("expand", () => {
    it("should update selection and tabindex when a different tab expands", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      const [firstToggle, secondToggle] = tabs.elements.tabToggles;
      const firstTab = firstToggle.dom.toggle;
      const secondTab = secondToggle.dom.toggle;

      secondToggle.expand();

      expect(firstTab.getAttribute("aria-selected")).toBe("false");
      expect(firstTab.getAttribute("tabindex")).toBe("-1");
      expect(secondTab.getAttribute("aria-selected")).toBe("true");
      expect(secondTab.getAttribute("tabindex")).toBe("0");
    });
  });

  describe("expand and preview", () => {
    it.each(["expand", "preview"])(
      "should preserve a locked sibling's selection unless %s is forced",
      (method) => {
        tabs = new Tabs({
          tabsElement: document.querySelector(".tabs"),
          initialize: true,
        });
        const [firstToggle, secondToggle] = tabs.elements.tabToggles;
        firstToggle.lock();

        secondToggle[method]();

        expect(firstToggle.isLocked).toBe(true);
        expect(firstToggle.isExpanded).toBe(true);
        expect(secondToggle.isExpanded).toBe(false);

        secondToggle[method]({ force: true });

        expect(firstToggle.isExpanded).toBe(false);
        expect(secondToggle.isExpanded).toBe(true);
      }
    );
  });

  describe("collapseSiblings", () => {
    it("should forward options to expanded siblings without collapsing itself", () => {
      tabs = new Tabs({
        tabsElement: document.querySelector(".tabs"),
        initialize: true,
      });
      const [first, second, third] = tabs.elements.tabToggles;
      const firstCollapse = vi.spyOn(first, "collapse");
      const secondCollapse = vi.spyOn(second, "collapse");
      const thirdCollapse = vi.spyOn(third, "collapse");
      const options = { emit: false, transition: false };

      first.collapseSiblings(options);

      expect(firstCollapse).not.toHaveBeenCalled();
      expect(secondCollapse).not.toHaveBeenCalled();
      expect(thirdCollapse).not.toHaveBeenCalled();

      second.collapseSiblings(options);

      expect(firstCollapse).toHaveBeenCalledExactlyOnceWith(options);
      expect(secondCollapse).not.toHaveBeenCalled();
      expect(thirdCollapse).not.toHaveBeenCalled();
    });
  });
});
