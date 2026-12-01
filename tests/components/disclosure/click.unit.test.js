/**
 * Click tests for the Disclosure class.
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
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

describe("Disclosure clicks", () => {
  describe("_handleClick", () => {
    it("should expand and collapse the disclosure when the controller is clicked", () => {
      const controller = document.querySelector(".disclosure-toggle");
      disclosure = new Disclosure({
        disclosureElement: document.querySelector(".disclosure"),
        controllerElement: controller,
        transitionClass: "",
        initialize: true,
      });
      const content = disclosure.dom.content;

      controller.click();

      expect(disclosure.isExpanded).toBe(true);
      expect(controller.getAttribute("aria-expanded")).toBe("true");
      expect(content.hasAttribute("inert")).toBe(false);

      controller.click();

      expect(disclosure.isExpanded).toBe(false);
      expect(controller.getAttribute("aria-expanded")).toBe("false");
      expect(content.hasAttribute("inert")).toBe(true);
    });

    it("should ignore a non-primary click on the controller", () => {
      const controller = document.querySelector(".disclosure-toggle");
      disclosure = new Disclosure({
        disclosureElement: document.querySelector(".disclosure"),
        controllerElement: controller,
        transitionClass: "",
        initialize: true,
      });
      const event = new MouseEvent("click", {
        button: 2,
        bubbles: true,
        cancelable: true,
      });

      controller.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(false);
      expect(disclosure.isExpanded).toBe(false);
    });

    it.each([
      [
        "should stay expanded on an outside click by default",
        { focusState: "self", expanded: true },
      ],
      [
        "should collapse on an outside click when collapseOnBlur is enabled",
        { collapseOnBlur: true, focusState: "self", expanded: false },
      ],
      [
        "should stay expanded on an outside click when its focus state is none",
        { collapseOnBlur: true, focusState: "none", expanded: true },
      ],
    ])("%s", (_name, { collapseOnBlur, focusState, expanded }) => {
      const controller = document.querySelector(".disclosure-toggle");
      const outside = document.querySelector("#outside-disclosure");
      disclosure = new Disclosure({
        disclosureElement: document.querySelector(".disclosure"),
        controllerElement: controller,
        collapseOnBlur,
        transitionClass: "",
        initialize: true,
      });
      const content = disclosure.dom.content;
      disclosure.expand();
      disclosure.focusState = focusState;

      expect(disclosure.isExpanded).toBe(true);

      content.click();

      expect(disclosure.isExpanded).toBe(true);

      outside.click();

      expect(disclosure.isExpanded).toBe(expanded);
    });
  });
});
