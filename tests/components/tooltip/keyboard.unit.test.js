/**
 * Keyboard tests for the Tooltip class.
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

describe("Tooltip keyboard controls", () => {
  it("should expand on Tab and collapse on Escape while focus stays on the trigger", () => {
    const trigger = document.querySelector(".tooltip-toggle");
    tooltip = new Tooltip({
      tooltipElement: document.querySelector(".tooltip"),
      tooltipToggleElement: trigger,
      tooltipDescriptionElement: document.querySelector(".tooltip-description"),
      transitionClass: "",
      initialize: true,
    });
    const ancestor = document.querySelector(".tooltip-fixture");
    const ancestorKeydown = vi.fn();
    const ancestorKeyup = vi.fn();
    ancestor.addEventListener("keydown", ancestorKeydown);
    ancestor.addEventListener("keyup", ancestorKeyup);
    trigger.focus();

    const tab = new KeyboardEvent("keyup", {
      key: "Tab",
      bubbles: true,
      cancelable: true,
    });

    trigger.dispatchEvent(tab);

    expect(tab.defaultPrevented).toBe(true);
    expect(ancestorKeyup).not.toHaveBeenCalled();
    expect(tooltip.isExpanded).toBe(true);
    expect(document.activeElement).toBe(trigger);

    const keydown = new KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    });
    const escape = new KeyboardEvent("keyup", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    });

    trigger.dispatchEvent(keydown);

    expect(keydown.defaultPrevented).toBe(true);
    expect(ancestorKeydown).not.toHaveBeenCalled();
    expect(tooltip.isExpanded).toBe(true);

    trigger.dispatchEvent(escape);

    expect(escape.defaultPrevented).toBe(true);
    expect(ancestorKeyup).not.toHaveBeenCalled();
    expect(tooltip.isExpanded).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it("should collapse when keyboard focus moves outside the tooltip", () => {
    const trigger = document.querySelector(".tooltip-toggle");
    const outside = document.querySelector("#outside-tooltip");
    tooltip = new Tooltip({
      tooltipElement: document.querySelector(".tooltip"),
      tooltipToggleElement: trigger,
      tooltipDescriptionElement: document.querySelector(".tooltip-description"),
      transitionClass: "",
      initialize: true,
    });
    trigger.focus();
    trigger.dispatchEvent(
      new KeyboardEvent("keyup", {
        key: "Tab",
        bubbles: true,
        cancelable: true,
      })
    );

    expect(tooltip.isExpanded).toBe(true);

    outside.focus();

    expect(document.activeElement).toBe(outside);
    expect(tooltip.isExpanded).toBe(false);
  });

  it.each([
    { key: "Enter", name: "Enter" },
    { key: " ", name: "Space" },
  ])("should expand the tooltip on $name keyup", ({ key }) => {
    const trigger = document.querySelector(".tooltip-toggle");
    tooltip = new Tooltip({
      tooltipElement: document.querySelector(".tooltip"),
      tooltipToggleElement: trigger,
      tooltipDescriptionElement: document.querySelector(".tooltip-description"),
      transitionClass: "",
      initialize: true,
    });
    const ancestor = document.querySelector(".tooltip-fixture");
    const ancestorKeydown = vi.fn();
    const ancestorKeyup = vi.fn();
    ancestor.addEventListener("keydown", ancestorKeydown);
    ancestor.addEventListener("keyup", ancestorKeyup);
    trigger.focus();

    expect(tooltip.isExpanded).toBe(false);

    const keydown = new KeyboardEvent("keydown", {
      key,
      bubbles: true,
      cancelable: true,
    });
    const keyup = new KeyboardEvent("keyup", {
      key,
      bubbles: true,
      cancelable: true,
    });

    trigger.dispatchEvent(keydown);

    expect(keydown.defaultPrevented).toBe(true);
    expect(ancestorKeydown).not.toHaveBeenCalled();
    expect(tooltip.isExpanded).toBe(false);

    trigger.dispatchEvent(keyup);

    expect(keyup.defaultPrevented).toBe(true);
    expect(ancestorKeyup).not.toHaveBeenCalled();
    expect(tooltip.isExpanded).toBe(true);
    expect(document.activeElement).toBe(trigger);
  });

  it.each([
    { key: "Enter", name: "Enter" },
    { key: " ", name: "Space" },
  ])("should collapse the tooltip on $name keyup", ({ key }) => {
    const trigger = document.querySelector(".tooltip-toggle");
    tooltip = new Tooltip({
      tooltipElement: document.querySelector(".tooltip"),
      tooltipToggleElement: trigger,
      tooltipDescriptionElement: document.querySelector(".tooltip-description"),
      transitionClass: "",
      initialize: true,
    });
    const ancestor = document.querySelector(".tooltip-fixture");
    const ancestorKeydown = vi.fn();
    const ancestorKeyup = vi.fn();
    ancestor.addEventListener("keydown", ancestorKeydown);
    ancestor.addEventListener("keyup", ancestorKeyup);
    trigger.focus();
    tooltip.expand();

    expect(tooltip.isExpanded).toBe(true);

    const keydown = new KeyboardEvent("keydown", {
      key,
      bubbles: true,
      cancelable: true,
    });
    const keyup = new KeyboardEvent("keyup", {
      key,
      bubbles: true,
      cancelable: true,
    });

    trigger.dispatchEvent(keydown);

    expect(keydown.defaultPrevented).toBe(true);
    expect(ancestorKeydown).not.toHaveBeenCalled();
    expect(tooltip.isExpanded).toBe(true);

    trigger.dispatchEvent(keyup);

    expect(keyup.defaultPrevented).toBe(true);
    expect(ancestorKeyup).not.toHaveBeenCalled();
    expect(tooltip.isExpanded).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it("should leave Tab to the browser when expandOnFocus is false", () => {
    const trigger = document.querySelector(".tooltip-toggle");
    tooltip = new Tooltip({
      tooltipElement: document.querySelector(".tooltip"),
      tooltipToggleElement: trigger,
      tooltipDescriptionElement: document.querySelector(".tooltip-description"),
      expandOnFocus: false,
      transitionClass: "",
      initialize: true,
    });
    const ancestor = document.querySelector(".tooltip-fixture");
    const ancestorKeydown = vi.fn();
    const ancestorKeyup = vi.fn();
    ancestor.addEventListener("keydown", ancestorKeydown);
    ancestor.addEventListener("keyup", ancestorKeyup);
    trigger.focus();

    const keydown = new KeyboardEvent("keydown", {
      key: "Tab",
      bubbles: true,
      cancelable: true,
    });
    const keyup = new KeyboardEvent("keyup", {
      key: "Tab",
      bubbles: true,
      cancelable: true,
    });

    trigger.dispatchEvent(keydown);
    trigger.dispatchEvent(keyup);

    expect(keydown.defaultPrevented).toBe(false);
    expect(keyup.defaultPrevented).toBe(false);
    expect(ancestorKeydown).toHaveBeenCalledExactlyOnceWith(keydown);
    expect(ancestorKeyup).toHaveBeenCalledExactlyOnceWith(keyup);
    expect(tooltip.isExpanded).toBe(false);
  });

  it.each([
    [
      "should collapse on Escape outside the tooltip when hover is on",
      { hoverType: "on", focusState: "none", expanded: false },
    ],
    [
      "should collapse on Escape outside the tooltip with hover off and a focus state of self",
      { hoverType: "off", focusState: "self", expanded: false },
    ],
    [
      "should stay expanded on Escape outside the tooltip when hover is off and its focus state is none",
      { hoverType: "off", focusState: "none", expanded: true },
    ],
  ])("%s", (_name, { hoverType, focusState, expanded }) => {
    const outside = document.querySelector("#outside-tooltip");
    tooltip = new Tooltip({
      tooltipElement: document.querySelector(".tooltip"),
      tooltipToggleElement: document.querySelector(".tooltip-toggle"),
      tooltipDescriptionElement: document.querySelector(".tooltip-description"),
      hoverType,
      transitionClass: "",
      initialize: true,
    });
    outside.focus();
    tooltip.expand();
    tooltip.focusState = focusState;

    expect(tooltip.isExpanded).toBe(true);

    outside.dispatchEvent(
      new KeyboardEvent("keyup", {
        key: "Escape",
        bubbles: true,
        cancelable: true,
      })
    );

    expect(tooltip.isExpanded).toBe(expanded);
    expect(document.activeElement).toBe(outside);
  });

  it("should leave unrelated keys to the browser", () => {
    const trigger = document.querySelector(".tooltip-toggle");
    tooltip = new Tooltip({
      tooltipElement: document.querySelector(".tooltip"),
      tooltipToggleElement: trigger,
      tooltipDescriptionElement: document.querySelector(".tooltip-description"),
      transitionClass: "",
      initialize: true,
    });
    const ancestor = document.querySelector(".tooltip-fixture");
    const ancestorKeydown = vi.fn();
    const ancestorKeyup = vi.fn();
    ancestor.addEventListener("keydown", ancestorKeydown);
    ancestor.addEventListener("keyup", ancestorKeyup);
    trigger.focus();
    tooltip.expand();

    const keydown = new KeyboardEvent("keydown", {
      key: "ArrowDown",
      bubbles: true,
      cancelable: true,
    });
    const keyup = new KeyboardEvent("keyup", {
      key: "ArrowDown",
      bubbles: true,
      cancelable: true,
    });

    trigger.dispatchEvent(keydown);
    trigger.dispatchEvent(keyup);

    expect(keydown.defaultPrevented).toBe(false);
    expect(keyup.defaultPrevented).toBe(false);
    expect(ancestorKeydown).toHaveBeenCalledExactlyOnceWith(keydown);
    expect(ancestorKeyup).toHaveBeenCalledExactlyOnceWith(keyup);
    expect(tooltip.isExpanded).toBe(true);
  });
});
