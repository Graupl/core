/**
 * Initialization tests for the Disclosure class.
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
  vi.restoreAllMocks();
});

describe("Disclosure initialization", () => {
  describe("constructor", () => {
    it("should bootstrap without initializing by default", () => {
      const controller = document.querySelector(".disclosure-toggle");
      disclosure = new Disclosure({
        disclosureElement: document.querySelector(".disclosure"),
        controllerElement: controller,
      });

      expect(disclosure.isBootstrapped).toBe(true);
      expect(disclosure.isInitialized).toBe(false);
      expect(controller.hasAttribute("aria-controls")).toBe(false);
    });
  });

  describe("initialize", () => {
    it.each([
      ["true", true],
      ["false", false],
    ])(
      "should derive initial expansion from aria-expanded=%s",
      (ariaExpanded, expanded) => {
        const controller = document.querySelector(".disclosure-toggle");
        const element = document.querySelector(".disclosure");
        controller.setAttribute("aria-expanded", ariaExpanded);
        disclosure = new Disclosure({
          disclosureElement: element,
          controllerElement: controller,
          key: "example",
        });

        disclosure.initialize();

        expect(disclosure.isInitialized).toBe(true);
        expect(disclosure.isExpanded).toBe(expanded);
        expect(controller.getAttribute("aria-controls")).toBe(
          "disclosure-example"
        );
        expect(element.id).toBe("disclosure-example");
        expect(controller.getAttribute("aria-expanded")).toBe(ariaExpanded);
        expect(disclosure.dom.content.hasAttribute("inert")).toBe(!expanded);
      }
    );

    it("should initialize explicitly with a custom content selector", () => {
      const content = document.querySelector(".disclosure-content");
      content.classList.replace("disclosure-content", "custom-content");
      disclosure = new Disclosure({
        disclosureElement: document.querySelector(".disclosure"),
        controllerElement: document.querySelector(".disclosure-toggle"),
        disclosureContentSelector: ".custom-content",
      });

      disclosure.initialize();

      expect(disclosure.isInitialized).toBe(true);
      expect(disclosure.dom.content).toBe(content);
    });

    it("should apply inert when initializing collapsed", () => {
      const content = document.querySelector(".disclosure-content");
      content.removeAttribute("inert");
      disclosure = new Disclosure({
        disclosureElement: document.querySelector(".disclosure"),
        controllerElement: document.querySelector(".disclosure-toggle"),
      });

      disclosure.initialize();

      expect(disclosure.isInitialized).toBe(true);
      expect(disclosure.isExpanded).toBe(false);
      expect(content.hasAttribute("inert")).toBe(true);
    });

    it("should report an initialization error when the content is missing", () => {
      const error = vi.spyOn(console, "error").mockImplementation(() => {});
      document.querySelector(".disclosure-content").remove();
      disclosure = new Disclosure({
        disclosureElement: document.querySelector(".disclosure"),
        controllerElement: document.querySelector(".disclosure-toggle"),
      });

      disclosure.initialize();

      expect(disclosure.isInitialized).toBe(false);
      expect(disclosure.isValid).toBe(false);
      expect(error).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({
          name: "TypeError",
          message: expect.stringContaining("disclosureContentElement"),
        })
      );
    });

    it("should report a validation error when the controller is missing", () => {
      const error = vi.spyOn(console, "error").mockImplementation(() => {});
      disclosure = new Disclosure({
        disclosureElement: document.querySelector(".disclosure"),
        controllerElement: null,
      });

      disclosure.initialize();

      expect(disclosure.isInitialized).toBe(false);
      expect(disclosure.isValid).toBe(false);
      expect(disclosure.errors).toContainEqual(expect.any(TypeError));
      expect(error).toHaveBeenCalled();
    });
  });
});
