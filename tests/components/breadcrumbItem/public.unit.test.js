/**
 * Public method tests for the BreadcrumbItem class.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import Component from "@accessible-ecosystem/core/Component.js";
import BreadcrumbItem from "../../../src/js/breadcrumb/BreadcrumbItem.js";
import Breadcrumb from "../../../src/js/breadcrumb/Breadcrumb.js";
import {
  breadcrumbWithToggle,
  setupMatchMedia,
} from "../breadcrumb/fixtures.js";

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

describe("BreadcrumbItem public methods", () => {
  describe.each(["initialize", "dispose"])("%s", (method) => {
    it("should inherit the Core implementation", () => {
      expect(Component.prototype[method]).toBeTypeOf("function");
      expect(BreadcrumbItem.prototype[method]).toBe(
        Component.prototype[method]
      );
    });
  });

  describe("focus and blur", () => {
    it("should move DOM focus when the parent's current event is keyboard", () => {
      vi.useFakeTimers();
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        controllerElement: document.querySelector(".breadcrumb-toggle"),
        initialize: true,
      });
      const item = breadcrumb.elements.breadcrumbItems[0];
      breadcrumb.currentEvent = "keyboard";

      item.focus();
      vi.advanceTimersToNextFrame();

      expect(item.focusState).toBe("self");
      expect(document.activeElement).toBe(item.dom.link);

      item.blur();
      vi.advanceTimersToNextFrame();

      expect(item.focusState).toBe("none");
      expect(document.activeElement).toBe(document.body);
    });

    it("should update focus state without moving DOM focus when the parent's current event is mouse", () => {
      vi.useFakeTimers();
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        controllerElement: document.querySelector(".breadcrumb-toggle"),
        initialize: true,
      });
      const item = breadcrumb.elements.breadcrumbItems[0];
      breadcrumb.currentEvent = "mouse";

      item.focus();
      vi.advanceTimersToNextFrame();

      expect(item.focusState).toBe("self");
      expect(document.activeElement).toBe(document.body);

      item.dom.link.focus();

      item.blur();
      vi.advanceTimersToNextFrame();

      expect(item.focusState).toBe("none");
      expect(document.activeElement).toBe(item.dom.link);
    });

    it("should cancel pending focus when the item is blurred", () => {
      vi.useFakeTimers();
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        initialize: true,
      });
      const item = breadcrumb.elements.breadcrumbItems[0];
      breadcrumb.currentEvent = "keyboard";
      const focus = vi.spyOn(item.dom.link, "focus");

      item.focus();
      item.blur();
      vi.advanceTimersToNextFrame();

      expect(focus).not.toHaveBeenCalled();
      expect(item.focusState).toBe("none");
      expect(document.activeElement).toBe(document.body);
    });

    it("should cancel pending blur when the item is focused", () => {
      vi.useFakeTimers();
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        initialize: true,
      });
      const item = breadcrumb.elements.breadcrumbItems[0];
      breadcrumb.currentEvent = "keyboard";
      item.dom.link.focus();
      const blur = vi.spyOn(item.dom.link, "blur");

      item.blur();
      item.focus();
      vi.advanceTimersToNextFrame();

      expect(blur).not.toHaveBeenCalled();
      expect(item.focusState).toBe("self");
      expect(document.activeElement).toBe(item.dom.link);
    });
  });
});
