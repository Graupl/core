/**
 * Getter/Setter tests for the Breadcrumb class.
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
});

describe("Breadcrumb getter/setters", () => {
  describe("currentChild", () => {
    it("should update the current index", () => {
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        initialize: true,
      });

      breadcrumb.currentChild = 2;

      expect(breadcrumb.currentChild).toBe(2);
    });

    it.each([-1, 4])("should ignore the out-of-range index %i", (index) => {
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        initialize: true,
      });
      breadcrumb.currentChild = 2;

      breadcrumb.currentChild = index;

      expect(breadcrumb.currentChild).toBe(2);
    });

    it("should reject an invalid index type without changing the current index", () => {
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        initialize: true,
      });
      breadcrumb.currentChild = 2;

      expect(() => {
        breadcrumb.currentChild = "1";
      }).toThrow(TypeError);
      expect(breadcrumb.currentChild).toBe(2);
    });
  });

  describe("currentBreadcrumbItem", () => {
    it("should return the item at the current index", () => {
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        initialize: true,
      });
      const guides = breadcrumb.elements.breadcrumbItems[2];

      breadcrumb.currentChild = 2;

      expect(breadcrumb.currentBreadcrumbItem).toBe(guides);
    });
  });
});
