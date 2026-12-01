/**
 * Protected method tests for the Tooltip class.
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
});

describe("Tooltip protected methods", () => {
  describe("_setIds", () => {
    it("should preserve existing IDs and use them in the ARIA relationship", () => {
      const wrapper = document.querySelector(".tooltip");
      const trigger = document.querySelector(".tooltip-toggle");
      const description = document.querySelector(".tooltip-description");
      wrapper.id = "existing-tooltip";
      trigger.id = "existing-trigger";
      description.id = "existing-description";
      tooltip = new Tooltip({
        tooltipElement: wrapper,
        tooltipToggleElement: trigger,
        tooltipDescriptionElement: description,
        key: "example",
        initialize: true,
      });

      expect(tooltip.isInitialized).toBe(true);
      expect(tooltip.id).toBe("existing-tooltip");
      expect(wrapper.id).toBe("existing-tooltip");
      expect(trigger.id).toBe("existing-trigger");
      expect(description.id).toBe("existing-description");
      expect(trigger.getAttribute("aria-describedby")).toBe(
        "existing-description"
      );
    });
  });

  describe("_setAriaAttributes", () => {
    it("should give a non-native trigger the button role", () => {
      const button = document.querySelector(".tooltip-toggle");
      const trigger = document.createElement("span");
      trigger.className = "tooltip-toggle";
      trigger.tabIndex = 0;
      trigger.textContent = "More information";
      button.replaceWith(trigger);
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: trigger,
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        key: "example",
        initialize: true,
      });

      expect(tooltip.isInitialized).toBe(true);
      expect(trigger.getAttribute("role")).toBe("button");
      expect(trigger.id).toBe("tooltip-toggle-example");
    });
  });

  describe("_setCustomProps", () => {
    it("should use the configured prefix and fallback durations", () => {
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        prefix: "custom-",
        transitionDuration: 120,
        expandDuration: 80,
        initialize: true,
      });
      const style = tooltip.dom.tooltip.style;

      expect(
        style.getPropertyValue("--custom-tooltip-transition-duration")
      ).toBe("120ms");
      expect(
        style.getPropertyValue("--custom-tooltip-show-transition-duration")
      ).toBe("80ms");
      expect(
        style.getPropertyValue("--custom-tooltip-hide-transition-duration")
      ).toBe("120ms");

      tooltip.transitionDuration = 180;

      expect(
        style.getPropertyValue("--custom-tooltip-transition-duration")
      ).toBe("180ms");
      expect(
        style.getPropertyValue("--custom-tooltip-show-transition-duration")
      ).toBe("80ms");
      expect(
        style.getPropertyValue("--custom-tooltip-hide-transition-duration")
      ).toBe("180ms");
    });
  });

  describe("_registerEvents", () => {
    it("should clear the soft lock when collapsing with emit set to false", () => {
      const wrapper = document.querySelector(".tooltip");
      const trigger = document.querySelector(".tooltip-toggle");
      tooltip = new Tooltip({
        tooltipElement: wrapper,
        tooltipToggleElement: trigger,
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        transitionClass: "",
        initialize: true,
      });
      const listener = vi.fn();
      wrapper.addEventListener(tooltip.getEventName("collapse"), listener);
      trigger.click();

      expect(tooltip.isExpanded).toBe(true);
      expect(tooltip.isSoftLocked).toBe(true);

      tooltip.collapse({ emit: false });

      expect(tooltip.isExpanded).toBe(false);
      expect(tooltip.isSoftLocked).toBe(false);
      expect(listener).not.toHaveBeenCalled();
    });
  });

  describe("_handleFocus", () => {
    it.each([
      [
        "should stay expanded when keyboard focus leaves and collapseOnBlur is disabled",
        { collapseOnBlur: false, currentEvent: "keyboard" },
      ],
      [
        "should stay expanded when focus leaves after mouse input",
        { currentEvent: "mouse" },
      ],
    ])("%s", (_name, { collapseOnBlur, currentEvent }) => {
      const trigger = document.querySelector(".tooltip-toggle");
      const outside = document.querySelector("#outside-tooltip");
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: trigger,
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        collapseOnBlur,
        transitionClass: "",
        initialize: true,
      });
      tooltip.expand();
      trigger.focus();
      tooltip.currentEvent = currentEvent;

      expect(document.activeElement).toBe(trigger);
      expect(tooltip.isExpanded).toBe(true);

      outside.focus();

      expect(document.activeElement).toBe(outside);
      expect(tooltip.isExpanded).toBe(true);
    });

    it("should keep the tooltip expanded when focus leaves without a destination", () => {
      const wrapper = document.querySelector(".tooltip");
      const trigger = document.querySelector(".tooltip-toggle");
      tooltip = new Tooltip({
        tooltipElement: wrapper,
        tooltipToggleElement: trigger,
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        transitionClass: "",
        initialize: true,
      });
      const listener = vi.fn();
      wrapper.addEventListener("focusout", listener);
      tooltip.expand();
      trigger.focus();
      tooltip.currentEvent = "keyboard";

      expect(document.activeElement).toBe(trigger);
      expect(tooltip.isExpanded).toBe(true);

      trigger.blur();

      expect(listener).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({ relatedTarget: null })
      );
      expect(tooltip.isExpanded).toBe(true);
    });
  });
});
