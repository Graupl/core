import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import Component from "./colors.js";
import { variants } from "../defaults.js";

const shades = [100, 200, 300, 400, 500, 600, 700, 800, 900];

const swatchOptions = {
  comparatorOptions: {
    threshold: 0,
    allowedMismatchedPixelRatio: 0,
  },
};

describe("Colors Component", () => {
  describe.for(variants)("%s color", async (variant) => {
    if (variant != "default") {
      shades.forEach((shade) => {
        it(`Should match ${variant}-${shade}`, async () => {
          const screen = await render(Component, {
            props: {
              attributes: {
                class: [`bg-${variant}-${shade}`],
                "data-testid": "color",
                // Make a missing utility visible against any page background.
                // This matters for primary-100, which matches the page background.
                style: { backgroundColor: "magenta" },
              },
            },
          });

          await commands.movePointerAway();

          await expect(screen.getByTestId("color")).toMatchScreenshot(
            swatchOptions
          );
        });
      });
    } else {
      it("Should match screenshot", async () => {
        const screen = await render(Component, {
          props: {
            attributes: {
              "data-testid": "color",
            },
          },
        });

        await commands.movePointerAway();

        await expect(screen.getByTestId("color")).toMatchScreenshot(
          swatchOptions
        );
      });
    }
  });
});
