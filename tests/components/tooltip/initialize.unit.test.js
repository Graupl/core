/**
 * Initialization tests for the Tooltip class.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import Tooltip from "../../../src/js/tooltip/Tooltip.js";
import { tooltipWithTrigger } from "./fixtures.js";

let tooltip;

beforeEach(() => {
  document.body.innerHTML = tooltipWithTrigger;
});

afterEach(() => {
  tooltip?.dispose();
  tooltip = null;
  document.body.innerHTML = "";
  delete window.GrauplStorage;
  vi.restoreAllMocks();
});

describe("Tooltip initialization", () => {
  describe("constructor", () => {
    it("should bootstrap without initializing by default", () => {
      const trigger = document.querySelector(".tooltip-toggle");
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: trigger,
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
      });

      expect(tooltip.isBootstrapped).toBe(true);
      expect(tooltip.isInitialized).toBe(false);
      expect(trigger.hasAttribute("aria-describedby")).toBe(false);
    });
  });

  describe("initialize", () => {
    it("should associate the trigger with the tooltip description", () => {
      const trigger = document.querySelector(".tooltip-toggle");
      const description = document.querySelector(".tooltip-description");
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: trigger,
        tooltipDescriptionElement: description,
        key: "example",
      });

      tooltip.initialize();

      expect(tooltip.isInitialized).toBe(true);
      expect(description.id).toBe("tooltip-description-example");
      expect(description.getAttribute("role")).toBe("tooltip");
      expect(trigger.getAttribute("aria-describedby")).toBe(description.id);
      expect(tooltip.isExpanded).toBe(false);
    });

    it("should report a validation error for an invalid hover type", () => {
      const error = vi.spyOn(console, "error").mockImplementation(() => {});
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        hoverType: "invalid",
      });

      tooltip.initialize();

      expect(tooltip.isInitialized).toBe(false);
      expect(tooltip.isValid).toBe(false);
      expect(tooltip.errors).toContainEqual(expect.any(Error));
      expect(error).toHaveBeenCalled();
    });
  });
});
