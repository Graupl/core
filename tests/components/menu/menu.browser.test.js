import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import Component from "./menu.js";

describe("Menu Closed Component", () => {
  it("Should match screenshot while closed:", async () => {
    const screen = await render(Component);

    const wrapper = screen.getByTestId("component-test-wrapper");

    await document.fonts.ready;
    await commands.movePointerAway();

    await expect(wrapper).toMatchScreenshot();
  });
});

describe("Menu Open Component", () => {
  it("Should match screenshot while open:", async () => {
    const screen = await render(Component, {
      props: {
        open: true,
        attributes: {
          style: {
            fontFamily: "Liberation Sans, sans-serif",
          },
        },
      },
    });

    const wrapper = screen.getByTestId("component-test-wrapper");

    await document.fonts.ready;
    await commands.movePointerAway();

    await expect(wrapper).toMatchScreenshot({
      comparatorOptions: {
        allowedMismatchedPixelRatio: 0.001,
      },
    });
  });
});
