/**
 * Protected method tests for the Breadcrumb class.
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

describe("Breadcrumb protected methods", () => {
  describe("_setIds", () => {
    it("should preserve existing IDs and use them in the ARIA relationship", () => {
      const list = document.querySelector(".breadcrumb");
      const controller = document.querySelector(".breadcrumb-toggle");
      list.id = "existing-breadcrumb";
      controller.id = "existing-toggle";
      breadcrumb = new Breadcrumb({
        breadcrumbElement: list,
        controllerElement: controller,
        key: "example",
        initialize: true,
      });

      expect(breadcrumb.id).toBe("existing-breadcrumb");
      expect(list.id).toBe("existing-breadcrumb");
      expect(controller.id).toBe("existing-toggle");
      expect(controller.getAttribute("aria-controls")).toBe(
        "existing-breadcrumb"
      );
    });
  });

  describe("_setAriaAttributes", () => {
    it("should give a non-native toggle the button role", () => {
      const button = document.querySelector(".breadcrumb-toggle");
      const controller = document.createElement("span");
      controller.className = "breadcrumb-toggle";
      controller.tabIndex = 0;
      controller.textContent = "More pages";
      button.replaceWith(controller);
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        controllerElement: controller,
        key: "example",
        initialize: true,
      });

      expect(breadcrumb.isInitialized).toBe(true);
      expect(controller.getAttribute("role")).toBe("button");
      expect(controller.getAttribute("aria-expanded")).toBe("false");
      expect(controller.id).toBe("breadcrumb-toggle-example");
    });
  });

  describe("_setCustomProps", () => {
    it("should use the configured prefix and durations", () => {
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        prefix: "custom-",
        transitionDuration: 120,
        expandDuration: 80,
        initialize: true,
      });
      const style = breadcrumb.dom.breadcrumb.style;

      expect(
        style.getPropertyValue("--custom-breadcrumb-transition-duration")
      ).toBe("120ms");
      expect(
        style.getPropertyValue("--custom-breadcrumb-open-transition-duration")
      ).toBe("80ms");
      expect(
        style.getPropertyValue("--custom-breadcrumb-close-transition-duration")
      ).toBe("120ms");

      breadcrumb.transitionDuration = 180;

      expect(
        style.getPropertyValue("--custom-breadcrumb-transition-duration")
      ).toBe("180ms");
      expect(
        style.getPropertyValue("--custom-breadcrumb-open-transition-duration")
      ).toBe("80ms");
      expect(
        style.getPropertyValue("--custom-breadcrumb-close-transition-duration")
      ).toBe("180ms");
    });
  });

  describe("_handleFocus", () => {
    it.each([
      [
        "should stay expanded by default when keyboard focus leaves",
        { currentEvent: "keyboard", expanded: true },
      ],
      [
        "should collapse when keyboard focus leaves and collapseOnBlur is enabled",
        { collapseOnBlur: true, currentEvent: "keyboard", expanded: false },
      ],
      [
        "should stay expanded when focus leaves after mouse input",
        { collapseOnBlur: true, currentEvent: "mouse", expanded: true },
      ],
    ])("%s", (_name, { collapseOnBlur, currentEvent, expanded }) => {
      vi.useFakeTimers();
      const controller = document.querySelector(".breadcrumb-toggle");
      const link = document.querySelector('a[href="/guides"]');
      const home = document.querySelector('a[href="/"]');
      const outside = document.querySelector("#outside-breadcrumb");
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        controllerElement: controller,
        collapseOnBlur,
        initialize: true,
      });
      vi.advanceTimersToNextFrame();
      breadcrumb.expand();
      breadcrumb.currentEvent = currentEvent;

      link.focus();

      expect(breadcrumb.currentChild).toBe(2);
      expect(breadcrumb.isExpanded).toBe(true);

      home.focus();

      expect(breadcrumb.isExpanded).toBe(true);

      outside.focus();

      expect(breadcrumb.isExpanded).toBe(expanded);
    });
  });
});
