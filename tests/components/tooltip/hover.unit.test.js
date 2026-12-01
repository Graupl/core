/**
 * Hover tests for the Tooltip class.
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
  vi.useRealTimers();
});

describe("Tooltip hover", () => {
  describe("_handleHover", () => {
    it("should expand and collapse after the configured pointer delays", () => {
      vi.useFakeTimers();
      const wrapper = document.querySelector(".tooltip");
      tooltip = new Tooltip({
        tooltipElement: wrapper,
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        transitionClass: "",
        enterDelay: 100,
        leaveDelay: 200,
        initialize: true,
      });

      wrapper.dispatchEvent(
        new PointerEvent("pointerenter", { pointerType: "mouse" })
      );
      vi.advanceTimersByTime(99);

      expect(tooltip.isExpanded).toBe(false);

      vi.advanceTimersByTime(1);

      expect(tooltip.isExpanded).toBe(true);

      wrapper.dispatchEvent(
        new PointerEvent("pointerleave", { pointerType: "mouse" })
      );
      vi.advanceTimersByTime(199);

      expect(tooltip.isExpanded).toBe(true);

      vi.advanceTimersByTime(1);

      expect(tooltip.isExpanded).toBe(false);
    });

    it("should apply a zero enterDelay and use hoverDelay on pointerleave", () => {
      vi.useFakeTimers();
      const wrapper = document.querySelector(".tooltip");
      tooltip = new Tooltip({
        tooltipElement: wrapper,
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        transitionClass: "",
        hoverDelay: 80,
        enterDelay: 0,
        initialize: true,
      });

      wrapper.dispatchEvent(
        new PointerEvent("pointerenter", { pointerType: "mouse" })
      );

      expect(tooltip.isExpanded).toBe(true);

      wrapper.dispatchEvent(
        new PointerEvent("pointerleave", { pointerType: "mouse" })
      );
      vi.advanceTimersByTime(79);

      expect(tooltip.isExpanded).toBe(true);

      vi.advanceTimersByTime(1);

      expect(tooltip.isExpanded).toBe(false);
    });

    it("should use hoverDelay on pointerenter and apply a zero leaveDelay", () => {
      vi.useFakeTimers();
      const wrapper = document.querySelector(".tooltip");
      tooltip = new Tooltip({
        tooltipElement: wrapper,
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        transitionClass: "",
        hoverDelay: 80,
        leaveDelay: 0,
        initialize: true,
      });

      wrapper.dispatchEvent(
        new PointerEvent("pointerenter", { pointerType: "mouse" })
      );
      vi.advanceTimersByTime(79);

      expect(tooltip.isExpanded).toBe(false);

      vi.advanceTimersByTime(1);

      expect(tooltip.isExpanded).toBe(true);

      wrapper.dispatchEvent(
        new PointerEvent("pointerleave", { pointerType: "mouse" })
      );

      expect(tooltip.isExpanded).toBe(false);
    });

    it("should cancel pending expansion when the mouse leaves before the enter delay", () => {
      vi.useFakeTimers();
      const wrapper = document.querySelector(".tooltip");
      tooltip = new Tooltip({
        tooltipElement: wrapper,
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        transitionClass: "",
        enterDelay: 100,
        leaveDelay: 200,
        initialize: true,
      });

      wrapper.dispatchEvent(
        new PointerEvent("pointerenter", { pointerType: "mouse" })
      );
      vi.advanceTimersByTime(40);

      expect(tooltip.isExpanded).toBe(false);

      wrapper.dispatchEvent(
        new PointerEvent("pointerleave", { pointerType: "mouse" })
      );
      vi.advanceTimersByTime(60);

      expect(tooltip.isExpanded).toBe(false);
    });

    it("should cancel pending collapse when the mouse reenters before the leave delay", () => {
      vi.useFakeTimers();
      const wrapper = document.querySelector(".tooltip");
      tooltip = new Tooltip({
        tooltipElement: wrapper,
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        transitionClass: "",
        enterDelay: 200,
        leaveDelay: 100,
        initialize: true,
      });
      tooltip.expand();

      wrapper.dispatchEvent(
        new PointerEvent("pointerleave", { pointerType: "mouse" })
      );
      vi.advanceTimersByTime(40);

      expect(tooltip.isExpanded).toBe(true);

      wrapper.dispatchEvent(
        new PointerEvent("pointerenter", { pointerType: "mouse" })
      );
      vi.advanceTimersByTime(60);

      expect(tooltip.isExpanded).toBe(true);
    });

    it("should stay collapsed when the mouse leaves before opening and leaveDelay is zero", () => {
      vi.useFakeTimers();
      const wrapper = document.querySelector(".tooltip");
      tooltip = new Tooltip({
        tooltipElement: wrapper,
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        transitionClass: "",
        enterDelay: 100,
        leaveDelay: 0,
        initialize: true,
      });

      expect(tooltip.isInitialized).toBe(true);
      expect(tooltip.isExpanded).toBe(false);

      wrapper.dispatchEvent(
        new PointerEvent("pointerenter", { pointerType: "mouse" })
      );
      vi.advanceTimersByTime(40);

      expect(tooltip.isExpanded).toBe(false);

      wrapper.dispatchEvent(
        new PointerEvent("pointerleave", { pointerType: "mouse" })
      );

      expect(tooltip.isExpanded).toBe(false);

      vi.advanceTimersByTime(61);

      expect(tooltip.isExpanded).toBe(false);
    });

    it("should stay expanded when the mouse reenters before closing and enterDelay is zero", () => {
      vi.useFakeTimers();
      const wrapper = document.querySelector(".tooltip");
      tooltip = new Tooltip({
        tooltipElement: wrapper,
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        transitionClass: "",
        enterDelay: 0,
        leaveDelay: 100,
        initialize: true,
      });
      tooltip.expand();

      expect(tooltip.isInitialized).toBe(true);
      expect(tooltip.isExpanded).toBe(true);

      wrapper.dispatchEvent(
        new PointerEvent("pointerleave", { pointerType: "mouse" })
      );
      vi.advanceTimersByTime(40);

      expect(tooltip.isExpanded).toBe(true);

      wrapper.dispatchEvent(
        new PointerEvent("pointerenter", { pointerType: "mouse" })
      );

      expect(tooltip.isExpanded).toBe(true);

      vi.advanceTimersByTime(61);

      expect(tooltip.isExpanded).toBe(true);
    });

    it.each([
      ["pen", "on"],
      ["touch", "on"],
      ["mouse", "off"],
    ])(
      "should ignore %s pointer events when hoverType is %s",
      (pointerType, hoverType) => {
        const wrapper = document.querySelector(".tooltip");
        tooltip = new Tooltip({
          tooltipElement: wrapper,
          tooltipToggleElement: document.querySelector(".tooltip-toggle"),
          tooltipDescriptionElement: document.querySelector(
            ".tooltip-description"
          ),
          transitionClass: "",
          hoverType,
          hoverDelay: 0,
          initialize: true,
        });

        expect(tooltip.isInitialized).toBe(true);

        wrapper.dispatchEvent(
          new PointerEvent("pointerenter", { pointerType })
        );

        expect(tooltip.isExpanded).toBe(false);

        tooltip.expand();

        wrapper.dispatchEvent(
          new PointerEvent("pointerleave", { pointerType })
        );

        expect(tooltip.isExpanded).toBe(true);
      }
    );

    it("should keep the tooltip expanded on pointerleave after the trigger is clicked", () => {
      const wrapper = document.querySelector(".tooltip");
      const trigger = document.querySelector(".tooltip-toggle");
      tooltip = new Tooltip({
        tooltipElement: wrapper,
        tooltipToggleElement: trigger,
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        transitionClass: "",
        hoverDelay: 0,
        initialize: true,
      });
      trigger.click();

      expect(tooltip.isExpanded).toBe(true);

      wrapper.dispatchEvent(
        new PointerEvent("pointerleave", { pointerType: "mouse" })
      );

      expect(tooltip.isExpanded).toBe(true);

      trigger.click();

      expect(tooltip.isExpanded).toBe(false);
      expect(tooltip.isSoftLocked).toBe(false);
    });
  });
});
