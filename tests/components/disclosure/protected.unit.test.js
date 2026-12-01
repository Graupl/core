/**
 * Protected method tests for the Disclosure class.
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

describe("Disclosure protected methods", () => {
  describe("_setIds", () => {
    it("should preserve existing IDs and use them in the ARIA relationship", () => {
      const element = document.querySelector(".disclosure");
      const controller = document.querySelector(".disclosure-toggle");
      element.id = "existing-disclosure";
      controller.id = "existing-controller";
      disclosure = new Disclosure({
        disclosureElement: element,
        controllerElement: controller,
        key: "example",
        initialize: true,
      });

      expect(disclosure.id).toBe("existing-disclosure");
      expect(element.id).toBe("existing-disclosure");
      expect(controller.id).toBe("existing-controller");
      expect(controller.getAttribute("aria-controls")).toBe(
        "existing-disclosure"
      );
    });
  });

  describe("_setAriaAttributes", () => {
    it("should give a non-native controller the button role", () => {
      const button = document.querySelector(".disclosure-toggle");
      const controller = document.createElement("span");
      controller.className = "disclosure-toggle";
      controller.tabIndex = 0;
      controller.textContent = "More information";
      button.replaceWith(controller);
      disclosure = new Disclosure({
        disclosureElement: document.querySelector(".disclosure"),
        controllerElement: controller,
        key: "example",
        initialize: true,
      });

      expect(disclosure.isInitialized).toBe(true);
      expect(controller.getAttribute("role")).toBe("button");
      expect(controller.getAttribute("aria-expanded")).toBe("false");
      expect(controller.id).toBe("disclosure-controller-example");
    });
  });

  describe("_setCustomProps", () => {
    it("should use the configured prefix and durations", () => {
      disclosure = new Disclosure({
        disclosureElement: document.querySelector(".disclosure"),
        controllerElement: document.querySelector(".disclosure-toggle"),
        prefix: "custom-",
        transitionDuration: 120,
        expandDuration: 80,
        initialize: true,
      });
      const style = disclosure.dom.disclosure.style;

      expect(
        style.getPropertyValue("--custom-disclosure-transition-duration")
      ).toBe("120ms");
      expect(
        style.getPropertyValue("--custom-disclosure-open-transition-duration")
      ).toBe("80ms");
      expect(
        style.getPropertyValue("--custom-disclosure-close-transition-duration")
      ).toBe("120ms");

      disclosure.transitionDuration = 180;

      expect(
        style.getPropertyValue("--custom-disclosure-transition-duration")
      ).toBe("180ms");
      expect(
        style.getPropertyValue("--custom-disclosure-open-transition-duration")
      ).toBe("80ms");
      expect(
        style.getPropertyValue("--custom-disclosure-close-transition-duration")
      ).toBe("180ms");
    });
  });

  describe("_registerEvents", () => {
    it.each([
      ["expand", "grauplDisclosureExpand", "false", false],
      ["collapse", "grauplDisclosureCollapse", "true", false],
      ["lock", "grauplDisclosureLock", "false", false],
      ["unlock", "grauplDisclosureUnlock", "false", true],
    ])(
      "should dispatch %s as %s on the disclosure",
      (method, eventName, ariaExpanded, locked) => {
        const element = document.querySelector(".disclosure");
        const controller = document.querySelector(".disclosure-toggle");
        controller.setAttribute("aria-expanded", ariaExpanded);
        disclosure = new Disclosure({
          disclosureElement: element,
          controllerElement: controller,
          locked,
          transitionClass: "",
          initialize: true,
        });
        const listener = vi.fn();
        element.addEventListener(eventName, listener);

        disclosure[method]();

        const event = listener.mock.lastCall?.[0];

        expect(listener).toHaveBeenCalledOnce();
        expect(event.target).toBe(element);
        expect(event.detail.disclosure).toBe(disclosure);
      }
    );

    it.each([
      ["expand", "false", "true", false, "grauplDisclosureExpand"],
      ["collapse", "true", "false", true, "grauplDisclosureCollapse"],
    ])(
      "should update ARIA and inert when calling %s with emit set to false",
      (method, ariaExpanded, expectedAria, inert, eventName) => {
        const element = document.querySelector(".disclosure");
        const controller = document.querySelector(".disclosure-toggle");
        controller.setAttribute("aria-expanded", ariaExpanded);
        disclosure = new Disclosure({
          disclosureElement: element,
          controllerElement: controller,
          transitionClass: "",
          initialize: true,
        });
        const content = disclosure.dom.content;
        const listener = vi.fn();
        element.addEventListener(eventName, listener);

        expect(controller.getAttribute("aria-expanded")).toBe(ariaExpanded);
        expect(content.hasAttribute("inert")).toBe(!inert);

        disclosure[method]({ emit: false });

        expect(controller.getAttribute("aria-expanded")).toBe(expectedAria);
        expect(content.hasAttribute("inert")).toBe(inert);
        expect(listener).not.toHaveBeenCalled();
      }
    );
  });

  describe("_handleFocus", () => {
    describe.each([
      ["controller", ".disclosure-toggle", ".disclosure-content a"],
      ["content", ".disclosure-content a", ".disclosure-toggle"],
    ])("when focus leaves the %s", (_name, fromSelector, otherSelector) => {
      it.each([
        [
          "should stay expanded by default when keyboard focus leaves",
          { currentEvent: "keyboard", expanded: true },
        ],
        [
          "should collapse when keyboard focus leaves and collapseOnBlur is enabled",
          { collapseOnBlur: true, currentEvent: "keyboard", expanded: false },
        ],
        [
          "should stay expanded when focus leaves after mouse input",
          { collapseOnBlur: true, currentEvent: "mouse", expanded: true },
        ],
      ])("%s", (_name, { collapseOnBlur, currentEvent, expanded }) => {
        const focusTarget = document.querySelector(fromSelector);
        const other = document.querySelector(otherSelector);
        const outside = document.querySelector("#outside-disclosure");
        disclosure = new Disclosure({
          disclosureElement: document.querySelector(".disclosure"),
          controllerElement: document.querySelector(".disclosure-toggle"),
          collapseOnBlur,
          transitionClass: "",
          initialize: true,
        });
        disclosure.expand();
        disclosure.currentEvent = currentEvent;

        other.focus();
        focusTarget.focus();

        expect(document.activeElement).toBe(focusTarget);
        expect(disclosure.isExpanded).toBe(true);

        outside.focus();

        expect(document.activeElement).toBe(outside);
        expect(disclosure.isExpanded).toBe(expanded);
      });
    });
  });
});
