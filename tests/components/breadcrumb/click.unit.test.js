/**
 * Click tests for the Breadcrumb class.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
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
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("Breadcrumb clicks", () => {
  describe("_handleClick", () => {
    it("should expand and collapse the breadcrumb when the toggle is clicked", () => {
      vi.useFakeTimers();
      const controller = document.querySelector(".breadcrumb-toggle");
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        controllerElement: controller,
        initialize: true,
      });
      vi.advanceTimersToNextFrame();

      controller.click();

      expect(breadcrumb.isExpanded).toBe(true);
      expect(controller.getAttribute("aria-expanded")).toBe("true");

      controller.click();

      expect(breadcrumb.isExpanded).toBe(false);
      expect(controller.getAttribute("aria-expanded")).toBe("false");
    });

    it("should ignore a non-primary click on the toggle", () => {
      const controller = document.querySelector(".breadcrumb-toggle");
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        controllerElement: controller,
        initialize: true,
      });
      const event = new MouseEvent("click", {
        button: 2,
        bubbles: true,
        cancelable: true,
      });

      controller.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(false);
      expect(breadcrumb.isExpanded).toBe(false);
    });

    it.each([
      [
        "should stay expanded on an outside click by default",
        { expanded: true },
      ],
      [
        "should collapse on an outside click when collapseOnBlur is enabled",
        { collapseOnBlur: true, expanded: false },
      ],
    ])("%s", (_name, { collapseOnBlur, expanded }) => {
      vi.useFakeTimers();
      const controller = document.querySelector(".breadcrumb-toggle");
      const inside = document.querySelector("[aria-current]");
      const outside = document.querySelector("#outside-breadcrumb");
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        controllerElement: controller,
        collapseOnBlur,
        initialize: true,
      });
      vi.advanceTimersToNextFrame();
      controller.focus();
      breadcrumb.expand();

      expect(breadcrumb.isExpanded).toBe(true);

      inside.click();

      expect(breadcrumb.isExpanded).toBe(true);

      outside.click();

      expect(breadcrumb.isExpanded).toBe(expanded);
    });
  });
});
