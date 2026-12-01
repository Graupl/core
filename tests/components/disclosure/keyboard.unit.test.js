/**
 * Keyboard tests for the Disclosure class.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import Disclosure from "../../../src/js/disclosure/Disclosure.js";
import { disclosureWithController } from "./fixtures.js";

let disclosure;

beforeEach(() => {
  document.body.innerHTML = disclosureWithController;
});

afterEach(() => {
  disclosure?.dispose();
  disclosure = null;
  document.body.innerHTML = "";
  delete window.GrauplStorage;
});

describe("Disclosure keyboard controls", () => {
  it.each([
    [
      "should expand the disclosure on Enter keyup",
      {
        key: "Enter",
        ariaExpanded: "false",
        initiallyExpanded: false,
        expanded: true,
      },
    ],
    [
      "should expand the disclosure on Space keyup",
      {
        key: " ",
        ariaExpanded: "false",
        initiallyExpanded: false,
        expanded: true,
      },
    ],
    [
      "should collapse the disclosure on Enter keyup",
      {
        key: "Enter",
        ariaExpanded: "true",
        initiallyExpanded: true,
        expanded: false,
      },
    ],
    [
      "should collapse the disclosure on Space keyup",
      {
        key: " ",
        ariaExpanded: "true",
        initiallyExpanded: true,
        expanded: false,
      },
    ],
  ])("%s", (_name, { key, ariaExpanded, initiallyExpanded, expanded }) => {
    const controller = document.querySelector(".disclosure-toggle");
    controller.setAttribute("aria-expanded", ariaExpanded);
    disclosure = new Disclosure({
      disclosureElement: document.querySelector(".disclosure"),
      controllerElement: controller,
      transitionClass: "",
      initialize: true,
    });
    const ancestor = document.querySelector(".disclosure-fixture");
    const ancestorKeydown = vi.fn();
    const ancestorKeyup = vi.fn();
    ancestor.addEventListener("keydown", ancestorKeydown);
    ancestor.addEventListener("keyup", ancestorKeyup);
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
    expect(ancestorKeydown).not.toHaveBeenCalled();
    expect(disclosure.isExpanded).toBe(initiallyExpanded);

    controller.dispatchEvent(keyup);

    expect(keyup.defaultPrevented).toBe(true);
    expect(ancestorKeyup).not.toHaveBeenCalled();
    expect(disclosure.isExpanded).toBe(expanded);
    expect(document.activeElement).toBe(controller);
  });

  it("should collapse the disclosure on Escape from its content", () => {
    const controller = document.querySelector(".disclosure-toggle");
    const link = document.querySelector(".disclosure-content a");
    controller.setAttribute("aria-expanded", "true");
    disclosure = new Disclosure({
      disclosureElement: document.querySelector(".disclosure"),
      controllerElement: controller,
      transitionClass: "",
      initialize: true,
    });
    const ancestor = document.querySelector(".disclosure-fixture");
    const ancestorKeydown = vi.fn();
    const ancestorKeyup = vi.fn();
    ancestor.addEventListener("keydown", ancestorKeydown);
    ancestor.addEventListener("keyup", ancestorKeyup);
    link.focus();

    const keydown = new KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    });
    const keyup = new KeyboardEvent("keyup", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    });

    link.dispatchEvent(keydown);

    expect(keydown.defaultPrevented).toBe(true);
    expect(ancestorKeydown).not.toHaveBeenCalled();
    expect(disclosure.isExpanded).toBe(true);

    link.dispatchEvent(keyup);

    expect(keyup.defaultPrevented).toBe(true);
    expect(ancestorKeyup).not.toHaveBeenCalled();
    expect(disclosure.isExpanded).toBe(false);
  });

  it.each([
    ["should leave Tab to the browser by default", { expanded: false }],
    [
      "should expand on Tab when expandOnFocus is enabled",
      { expandOnFocus: true, expanded: true },
    ],
  ])("%s", (_name, { expandOnFocus, expanded }) => {
    const controller = document.querySelector(".disclosure-toggle");
    disclosure = new Disclosure({
      disclosureElement: document.querySelector(".disclosure"),
      controllerElement: controller,
      expandOnFocus,
      transitionClass: "",
      initialize: true,
    });
    controller.focus();

    const event = new KeyboardEvent("keyup", {
      key: "Tab",
      bubbles: true,
      cancelable: true,
    });

    controller.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(expanded);
    expect(disclosure.isExpanded).toBe(expanded);
    expect(document.activeElement).toBe(controller);
  });

  it.each([
    { target: "the controller", selector: ".disclosure-toggle" },
    { target: "a link in the content", selector: ".disclosure-content a" },
  ])(
    "should leave unrelated keys to the browser when focus is on $target",
    ({ selector }) => {
      const controller = document.querySelector(".disclosure-toggle");
      const target = document.querySelector(selector);
      controller.setAttribute("aria-expanded", "true");
      disclosure = new Disclosure({
        disclosureElement: document.querySelector(".disclosure"),
        controllerElement: controller,
        transitionClass: "",
        initialize: true,
      });
      const ancestor = document.querySelector(".disclosure-fixture");
      const ancestorKeydown = vi.fn();
      const ancestorKeyup = vi.fn();
      ancestor.addEventListener("keydown", ancestorKeydown);
      ancestor.addEventListener("keyup", ancestorKeyup);
      target.focus();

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

      target.dispatchEvent(keydown);
      target.dispatchEvent(keyup);

      expect(keydown.defaultPrevented).toBe(false);
      expect(keyup.defaultPrevented).toBe(false);
      expect(ancestorKeydown).toHaveBeenCalledExactlyOnceWith(keydown);
      expect(ancestorKeyup).toHaveBeenCalledExactlyOnceWith(keyup);
      expect(disclosure.isExpanded).toBe(true);
    }
  );
});
