/**
 * Getter/Setter tests for the BreadcrumbItem class.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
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
});

describe("BreadcrumbItem getter/setters", () => {
  describe("currentEvent", () => {
    it("should read the parent's current event", () => {
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        initialize: true,
      });
      const item = breadcrumb.elements.breadcrumbItems[0];

      breadcrumb.currentEvent = "keyboard";

      expect(item.currentEvent).toBe("keyboard");
    });

    it("should update the parent's current event through the setter", () => {
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        initialize: true,
      });
      const [first, second] = breadcrumb.elements.breadcrumbItems;

      first.currentEvent = "mouse";

      expect(breadcrumb.currentEvent).toBe("mouse");
      expect(second.currentEvent).toBe("mouse");
    });
  });

  describe("shouldFocus", () => {
    it("should use the parent's focus permission", () => {
      breadcrumb = new Breadcrumb({
        breadcrumbElement: document.querySelector(".breadcrumb"),
        initialize: true,
      });
      const item = breadcrumb.elements.breadcrumbItems[0];
      breadcrumb.currentEvent = "keyboard";
      vi.spyOn(breadcrumb, "shouldFocus", "get").mockReturnValue(false);

      expect(item.shouldFocus).toBe(false);
    });
  });
});
