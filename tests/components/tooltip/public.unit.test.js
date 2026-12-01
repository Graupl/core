/**
 * Public method tests for the Tooltip class.
 */

import { describe, it, expect } from "vitest";
import Component from "@accessible-ecosystem/core/Component.js";
import CollapsibleComponent from "@accessible-ecosystem/core/CollapsibleComponent.js";
import Tooltip from "../../../src/js/tooltip/Tooltip.js";

describe("Tooltip public methods", () => {
  describe.each(["initialize", "dispose"])("%s", (method) => {
    it("should inherit the Core implementation", () => {
      expect(Component.prototype[method]).toBeTypeOf("function");
      expect(Tooltip.prototype[method]).toBe(Component.prototype[method]);
    });
  });

  describe.each(["expand", "collapse", "focus", "blur"])("%s", (method) => {
    it("should inherit the Core implementation", () => {
      expect(CollapsibleComponent.prototype[method]).toBeTypeOf("function");
      expect(Tooltip.prototype[method]).toBe(
        CollapsibleComponent.prototype[method]
      );
    });
  });
});
