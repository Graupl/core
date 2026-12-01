/**
 * Public method tests for the Breadcrumb class.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import Component from "@accessible-ecosystem/core/Component.js";
import CollapsibleComponent from "@accessible-ecosystem/core/CollapsibleComponent.js";
import Breadcrumb from "../../../src/js/breadcrumb/Breadcrumb.js";
import { breadcrumbWithToggle, setupMatchMedia } from "./fixtures.js";

let breadcrumb;

beforeEach(() => {
  document.body.innerHTML = breadcrumbWithToggle;
  setupMatchMedia();
});

afterEach(() => {
  breadcrumb?.dispose();
  breadcrumb = null;
  document.body.innerHTML = "";
  delete window.GrauplStorage;
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("Breadcrumb public methods", () => {
  describe("initialize", () => {
    it("should inherit Core initialization", () => {
      expect(Component.prototype.initialize).toBeTypeOf("function");
      expect(Breadcrumb.prototype.initialize).toBe(
        Component.prototype.initialize
      );
    });
  });

  describe.each(["expand", "collapse", "lock", "unlock"])("%s", (method) => {
    it("should inherit the Core implementation", () => {
      expect(CollapsibleComponent.prototype[method]).toBeTypeOf("function");
      expect(Breadcrumb.prototype[method]).toBe(
        CollapsibleComponent.prototype[method]
      );
    });
  });

  describe("focusChild", () => {
    it("should blur the previous item and focus the selected link", () => {
      vi.useFakeTimers();
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        collapseInsideBreakpoint: false,
        initialize: true,
      });
      const [first, , third] = breadcrumb.elements.breadcrumbItems;
      breadcrumb.currentEvent = "keyboard";

      first.focus();
      vi.advanceTimersToNextFrame();

      expect(document.activeElement).toBe(first.dom.link);

      breadcrumb.focusChild(2);
      vi.advanceTimersToNextFrame();

      expect(breadcrumb.currentChild).toBe(2);
      expect(first.focusState).toBe("none");
      expect(third.focusState).toBe("self");
      expect(document.activeElement).toBe(third.dom.link);
    });
  });

  describe("focusNextChild", () => {
    it("should move focus to the next item", () => {
      vi.useFakeTimers();
      const controller = document.querySelector(".breadcrumb-toggle");
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        controllerElement: controller,
        initialize: true,
      });
      const guides = breadcrumb.elements.breadcrumbItems[2];
      vi.advanceTimersToNextFrame();
      breadcrumb.expand();
      breadcrumb.currentEvent = "keyboard";
      controller.focus();

      breadcrumb.focusNextChild();
      vi.advanceTimersToNextFrame();

      expect(breadcrumb.currentChild).toBe(2);
      expect(document.activeElement).toBe(guides.dom.link);
    });

    it("should keep the last item selected without wrapping", () => {
      vi.useFakeTimers();
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        initialize: true,
      });
      const last = breadcrumb.elements.breadcrumbItems[3];
      breadcrumb.currentEvent = "keyboard";
      breadcrumb.currentChild = 3;

      breadcrumb.focusNextChild();
      vi.advanceTimersToNextFrame();

      expect(breadcrumb.currentChild).toBe(3);
      expect(last.focusState).toBe("self");
      expect(document.activeElement).toBe(document.body);
    });
  });

  describe("focusPreviousChild", () => {
    it.each([
      [2, 1],
      [0, 0],
    ])(
      "should move focus from index %i to index %i without wrapping",
      (initialIndex, expectedIndex) => {
        vi.useFakeTimers();
        const controller = document.querySelector(".breadcrumb-toggle");
        breadcrumb = new Breadcrumb({
          breadcrumbElement: document.querySelector(".breadcrumb"),
          controllerElement: controller,
          initialize: true,
        });
        const items = breadcrumb.elements.breadcrumbItems;
        vi.advanceTimersToNextFrame();
        breadcrumb.expand();
        breadcrumb.currentEvent = "keyboard";
        breadcrumb.currentChild = initialIndex;

        breadcrumb.focusPreviousChild();
        vi.advanceTimersToNextFrame();

        expect(breadcrumb.currentChild).toBe(expectedIndex);
        expect(document.activeElement).toBe(items[expectedIndex].dom.link);
      }
    );
  });

  describe("dispose", () => {
    it("should dispose children before disposing the parent", () => {
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        initialize: true,
      });
      const itemDisposals = breadcrumb.elements.breadcrumbItems.map((item) =>
        vi.spyOn(item, "dispose")
      );
      const parentDispose = vi.spyOn(Component.prototype, "dispose");

      breadcrumb.dispose();

      expect(itemDisposals).toHaveLength(4);
      expect(parentDispose.mock.contexts.at(-1)).toBe(breadcrumb);
      for (const itemDispose of itemDisposals) {
        expect(itemDispose).toHaveBeenCalledOnce();
        expect(itemDispose.mock.invocationCallOrder[0]).toBeLessThan(
          parentDispose.mock.invocationCallOrder.at(-1)
        );
      }
    });
  });
});
