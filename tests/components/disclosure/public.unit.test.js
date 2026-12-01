/**
 * Public method tests for the Disclosure class.
 */

import { describe, it, expect } from "vitest";
import Component from "@accessible-ecosystem/core/Component.js";
import CollapsibleComponent from "@accessible-ecosystem/core/CollapsibleComponent.js";
import Disclosure from "../../../src/js/disclosure/Disclosure.js";

describe("Disclosure public methods", () => {
  describe.each(["initialize", "dispose"])("%s", (method) => {
    it("should inherit the Core implementation", () => {
      expect(Component.prototype[method]).toBeTypeOf("function");
      expect(Disclosure.prototype[method]).toBe(Component.prototype[method]);
    });
  });

  describe.each(["expand", "collapse", "lock", "unlock"])("%s", (method) => {
    it("should inherit the Core implementation", () => {
      expect(CollapsibleComponent.prototype[method]).toBeTypeOf("function");
      expect(Disclosure.prototype[method]).toBe(
        CollapsibleComponent.prototype[method]
      );
    });
  });
});
