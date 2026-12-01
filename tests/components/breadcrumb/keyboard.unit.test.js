/**
 * Keyboard tests for the Breadcrumb class.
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

describe("Breadcrumb keyboard controls", () => {
  it.each([
    { key: "Enter", name: "Enter" },
    { key: " ", name: "Space" },
  ])("should expand and focus the next item on $name keyup", ({ key }) => {
    vi.useFakeTimers();
    const controller = document.querySelector(".breadcrumb-toggle");
    breadcrumb = new Breadcrumb({
      breadcrumbElement: document.querySelector(".breadcrumb"),
      controllerElement: controller,
      initialize: true,
    });
    const link = document.querySelector('a[href="/guides"]');
    vi.advanceTimersToNextFrame();
    controller.focus();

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

    controller.dispatchEvent(keydown);

    expect(keydown.defaultPrevented).toBe(true);
    expect(breadcrumb.isExpanded).toBe(false);

    controller.dispatchEvent(keyup);
    vi.advanceTimersToNextFrame();
    vi.advanceTimersToNextFrame();

    expect(keyup.defaultPrevented).toBe(true);
    expect(breadcrumb.isExpanded).toBe(true);
    expect(controller.getAttribute("aria-expanded")).toBe("true");
    expect(document.activeElement).toBe(link);
  });

  it.each([
    { key: "Enter", name: "Enter" },
    { key: " ", name: "Space" },
  ])("should collapse and focus the first item on $name keyup", ({ key }) => {
    vi.useFakeTimers();
    const controller = document.querySelector(".breadcrumb-toggle");
    breadcrumb = new Breadcrumb({
      breadcrumbElement: document.querySelector(".breadcrumb"),
      controllerElement: controller,
      initialize: true,
    });
    const link = document.querySelector('a[href="/"]');
    vi.advanceTimersToNextFrame();
    breadcrumb.expand();
    controller.focus();

    const event = new KeyboardEvent("keyup", {
      key,
      bubbles: true,
      cancelable: true,
    });

    expect(breadcrumb.isExpanded).toBe(true);

    controller.dispatchEvent(event);
    vi.advanceTimersToNextFrame();

    expect(event.defaultPrevented).toBe(true);
    expect(breadcrumb.isExpanded).toBe(false);
    expect(controller.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(link);
  });

  it.each([
    [
      "should leave Tab to the browser by default",
      { expanded: false, focusSelector: ".breadcrumb-toggle" },
    ],
    [
      "should expand and focus the next item on Tab when expandOnFocus is enabled",
      {
        expandOnFocus: true,
        expanded: true,
        focusSelector: 'a[href="/guides"]',
      },
    ],
  ])("%s", (_name, { expandOnFocus, expanded, focusSelector }) => {
    vi.useFakeTimers();
    const controller = document.querySelector(".breadcrumb-toggle");
    breadcrumb = new Breadcrumb({
      breadcrumbElement: document.querySelector(".breadcrumb"),
      controllerElement: controller,
      expandOnFocus,
      initialize: true,
    });
    const focusedElement = document.querySelector(focusSelector);
    vi.advanceTimersToNextFrame();
    controller.focus();

    const event = new KeyboardEvent("keyup", {
      key: "Tab",
      bubbles: true,
      cancelable: true,
    });

    controller.dispatchEvent(event);
    vi.advanceTimersToNextFrame();
    vi.advanceTimersToNextFrame();

    expect(event.defaultPrevented).toBe(expanded);
    expect(breadcrumb.isExpanded).toBe(expanded);
    expect(document.activeElement).toBe(focusedElement);
  });

  it("should collapse and return focus to the toggle on Escape from a later item", () => {
    vi.useFakeTimers();
    const controller = document.querySelector(".breadcrumb-toggle");
    breadcrumb = new Breadcrumb({
      breadcrumbElement: document.querySelector(".breadcrumb"),
      controllerElement: controller,
      initialize: true,
    });
    const link = document.querySelector('a[href="/guides"]');
    vi.advanceTimersToNextFrame();
    breadcrumb.expand();
    link.focus();

    const event = new KeyboardEvent("keyup", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    });

    link.dispatchEvent(event);
    vi.advanceTimersToNextFrame();
    vi.advanceTimersToNextFrame();

    expect(event.defaultPrevented).toBe(true);
    expect(breadcrumb.isExpanded).toBe(false);
    expect(controller.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(controller);
  });
});
