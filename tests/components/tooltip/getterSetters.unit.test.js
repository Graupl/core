/**
 * Getter/Setter tests for the Tooltip class.
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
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
});

describe("Tooltip getter/setters", () => {
  describe("hoverType", () => {
    it("should update the hover type", () => {
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
      });

      expect(tooltip.hoverType).toBe("on");

      tooltip.hoverType = "off";

      expect(tooltip.hoverType).toBe("off");
    });

    it("should reject an invalid hover type without changing the value", () => {
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        hoverType: "off",
      });

      expect(() => {
        tooltip.hoverType = "invalid";
      }).toThrow(TypeError);
      expect(tooltip.hoverType).toBe("off");
    });
  });

  describe("hoverDelay", () => {
    it("should update the hover delay", () => {
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
      });

      expect(tooltip.hoverDelay).toBe(250);

      tooltip.hoverDelay = 80;

      expect(tooltip.hoverDelay).toBe(80);
    });

    it("should reject an invalid hover delay without changing the value", () => {
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        hoverDelay: 80,
      });

      expect(() => {
        tooltip.hoverDelay = "100";
      }).toThrow(TypeError);
      expect(tooltip.hoverDelay).toBe(80);
    });
  });

  describe.each(["enterDelay", "leaveDelay"])("%s", (property) => {
    it("should use the current hover delay by default", () => {
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        hoverDelay: 80,
      });

      expect(tooltip[property]).toBe(80);

      tooltip.hoverDelay = 100;

      expect(tooltip[property]).toBe(100);
    });

    it.each([0, 75])(
      "should use the explicit delay %i in place of hoverDelay",
      (delay) => {
        tooltip = new Tooltip({
          tooltipElement: document.querySelector(".tooltip"),
          tooltipToggleElement: document.querySelector(".tooltip-toggle"),
          tooltipDescriptionElement: document.querySelector(
            ".tooltip-description"
          ),
          hoverDelay: 80,
        });

        tooltip[property] = delay;

        expect(tooltip[property]).toBe(delay);
      }
    );

    it("should use hoverDelay again when the delay is set to -1", () => {
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        hoverDelay: 80,
        [property]: 40,
      });

      tooltip[property] = -1;

      expect(tooltip[property]).toBe(80);
    });

    it("should reject an invalid delay without changing the value", () => {
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        [property]: 40,
      });

      expect(() => {
        tooltip[property] = "100";
      }).toThrow(TypeError);
      expect(tooltip[property]).toBe(40);
    });
  });
});
