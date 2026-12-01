/**
 * Initialization tests for the Breadcrumb class.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import Breadcrumb from "../../../src/js/breadcrumb/Breadcrumb.js";
import BreadcrumbItem from "../../../src/js/breadcrumb/BreadcrumbItem.js";
import { breadcrumbWithToggle, setupMatchMedia } from "./fixtures.js";

let breadcrumb;

beforeEach(() => {
  document.body.innerHTML = breadcrumbWithToggle;
});

afterEach(() => {
  breadcrumb?.dispose();
  breadcrumb = null;
  document.body.innerHTML = "";
  delete window.GrauplStorage;
  vi.unstubAllGlobals();
});

describe("Breadcrumb initialization", () => {
  describe("constructor", () => {
    it("should bootstrap without initializing by default", () => {
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
      });

      expect(breadcrumb.isBootstrapped).toBe(true);
      expect(breadcrumb.isInitialized).toBe(false);
      expect(breadcrumb.elements.breadcrumbItems).toEqual([]);
    });
  });

  describe("initialize", () => {
    it("should initialize explicitly with custom selectors", () => {
      setupMatchMedia();
      const list = document.querySelector(".breadcrumb");
      const item = list.querySelector(".breadcrumb-item");
      const link = item.querySelector(".breadcrumb-link");
      item.classList.replace("breadcrumb-item", "custom-item");
      link.classList.replace("breadcrumb-link", "custom-link");
      breadcrumb = new Breadcrumb({
        breadcrumbElement: list,
        breadcrumbItemsSelector: ".custom-item",
        breadcrumbLinksSelector: ".custom-link",
      });

      breadcrumb.initialize();

      const [child] = breadcrumb.elements.breadcrumbItems;

      expect(breadcrumb.isInitialized).toBe(true);
      expect(breadcrumb.dom.breadcrumbItems).toEqual([item]);
      expect(breadcrumb.dom.breadcrumbLinks).toEqual([link]);
      expect(breadcrumb.elements.breadcrumbItems).toHaveLength(1);
      expect(child.dom.link).toBe(link);
      expect(child.elements.parent).toBe(breadcrumb);
    });

    it.each([
      [
        "should initialize collapsed and unlocked inside the breakpoint",
        {
          matches: true,
          expanded: false,
          locked: false,
          ariaExpanded: "false",
        },
      ],
      [
        "should initialize expanded and locked outside the breakpoint",
        { matches: false, expanded: true, locked: true, ariaExpanded: "true" },
      ],
    ])("%s", (_name, { matches, expanded, locked, ariaExpanded }) => {
      setupMatchMedia(matches);
      const controller = document.querySelector(".breadcrumb-toggle");
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        controllerElement: controller,
        initialize: true,
      });

      expect(breadcrumb.isInitialized).toBe(true);
      expect(breadcrumb.isExpanded).toBe(expanded);
      expect(breadcrumb.isLocked).toBe(locked);
      expect(controller.getAttribute("aria-expanded")).toBe(ariaExpanded);
    });

    it("should initialize expanded when the toggle has aria-expanded set to true", () => {
      setupMatchMedia();
      const controller = document.querySelector(".breadcrumb-toggle");
      controller.setAttribute("aria-expanded", "true");
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        controllerElement: controller,
        collapseInsideBreakpoint: false,
        initialize: true,
      });

      expect(breadcrumb.isInitialized).toBe(true);
      expect(breadcrumb.isExpanded).toBe(true);
      expect(breadcrumb.isLocked).toBe(false);
      expect(controller.getAttribute("aria-expanded")).toBe("true");
    });

    it("should associate the controller with the breadcrumb and create the toggle item", () => {
      setupMatchMedia();
      const list = document.querySelector(".breadcrumb");
      const controller = document.querySelector(".breadcrumb-toggle");
      breadcrumb = new Breadcrumb({
        breadcrumbElement: list,
        controllerElement: controller,
        key: "example",
        initialize: true,
      });
      const items = breadcrumb.elements.breadcrumbItems;
      const toggle = breadcrumb.elements.breadcrumbToggle;

      expect(breadcrumb.isInitialized).toBe(true);
      expect(controller.getAttribute("aria-controls")).toBe(
        "breadcrumb-example"
      );
      expect(list.id).toBe("breadcrumb-example");
      expect(items).toHaveLength(4);
      expect(toggle).toBeInstanceOf(BreadcrumbItem);
      expect(toggle).toBe(items[1]);
      expect(toggle.isInitialized).toBe(true);
      expect(toggle.isToggle).toBe(true);
      expect(toggle.dom.link).toBe(controller);
      expect(items[3].dom.link).toBe(null);
    });

    it("should initialize expanded without a controller", () => {
      setupMatchMedia();
      document.querySelector(".breadcrumb-toggle").parentElement.remove();
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        initialize: true,
      });

      expect(breadcrumb.isInitialized).toBe(true);
      expect(breadcrumb.isExpanded).toBe(true);
      expect(breadcrumb.dom.controller).toBe(null);
      expect(breadcrumb.elements.breadcrumbToggle).toBe(null);
    });
  });
});
