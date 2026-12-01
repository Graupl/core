/**
 * Click tests for the Tooltip class.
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

describe("Tooltip clicks", () => {
  describe("_handleClick", () => {
    it("should ignore a non-primary click on the trigger", () => {
      const trigger = document.querySelector(".tooltip-toggle");
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: trigger,
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        transitionClass: "",
        initialize: true,
      });
      const event = new MouseEvent("click", {
        button: 2,
        bubbles: true,
        cancelable: true,
      });

      trigger.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(false);
      expect(tooltip.isExpanded).toBe(false);
      expect(tooltip.isSoftLocked).toBe(false);
    });

    it.each([
      [
        "should set the focus state to self on a primary click on the description",
        { button: 0, focusState: "self" },
      ],
      [
        "should leave the focus state alone on a non-primary click on the description",
        { button: 2, focusState: "none" },
      ],
    ])("%s", (_name, { button, focusState }) => {
      const description = document.querySelector(".tooltip-description");
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: description,
        transitionClass: "",
        initialize: true,
      });
      tooltip.preview();
      tooltip.currentEvent = "keyboard";

      expect(tooltip.isExpanded).toBe(true);
      expect(tooltip.focusState).toBe("none");

      description.dispatchEvent(
        new MouseEvent("click", { button, bubbles: true, cancelable: true })
      );

      expect(tooltip.currentEvent).toBe("mouse");
      expect(tooltip.focusState).toBe(focusState);
      expect(tooltip.isExpanded).toBe(true);
    });

    it.each([
      [
        "should collapse on an outside click by default",
        { focusState: "self", expanded: false },
      ],
      [
        "should stay expanded on an outside click when collapseOnBlur is disabled",
        { collapseOnBlur: false, focusState: "self", expanded: true },
      ],
      [
        "should stay expanded on an outside click when its focus state is none",
        { focusState: "none", expanded: true },
      ],
    ])("%s", (_name, { collapseOnBlur, focusState, expanded }) => {
      const outside = document.querySelector("#outside-tooltip");
      tooltip = new Tooltip({
        tooltipElement: document.querySelector(".tooltip"),
        tooltipToggleElement: document.querySelector(".tooltip-toggle"),
        tooltipDescriptionElement: document.querySelector(
          ".tooltip-description"
        ),
        collapseOnBlur,
        transitionClass: "",
        initialize: true,
      });
      tooltip.expand();
      tooltip.focusState = focusState;

      expect(tooltip.isExpanded).toBe(true);

      outside.click();

      expect(tooltip.isExpanded).toBe(expanded);
    });
  });
});
