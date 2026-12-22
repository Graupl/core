import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-vue";
import { commands, userEvent } from "vitest/browser";
import Component from "./pagination.js";

const stateScreenshotOptions = {
  comparatorOptions: {
    allowedMismatchedPixelRatio: 0.001,
  },
};

describe("Pagination Component", () => {
  it("Should match screenshot with the current page focused", async () => {
    const screen = await render(Component);

    await document.fonts.ready;
    await commands.movePointerAway();
    await userEvent.tab();

    await expect(screen.getByTestId("pagination-preview")).toMatchScreenshot(
      stateScreenshotOptions
    );
  });

  it.each(["hover", "active"])(
    "Should match screenshot with state: %s",
    async (state) => {
      const screen = await render(Component, {
        props: {
          state,
        },
      });

      await document.fonts.ready;
      await commands.movePointerAway();

      await expect(screen.getByTestId("pagination-preview")).toMatchScreenshot(
        stateScreenshotOptions
      );
    }
  );

  it("Should match screenshot in a narrow container", async () => {
    const screen = await render(Component, {
      props: {
        page: 3,
        width: "256px",
        scheme: "dark-mode",
      },
    });

    await document.fonts.ready;
    await commands.movePointerAway();

    await expect(screen.getByTestId("pagination-preview")).toMatchScreenshot();
  });

  it("Should match screenshot with skipped page ranges", async () => {
    const screen = await render(Component, {
      props: {
        page: 5,
        lastPage: 12,
        width: "40rem",
        items: ["Pages 1 to 3 omitted", 4, 5, 6, "Pages 7 to 12 omitted"],
      },
    });

    await document.fonts.ready;
    await commands.movePointerAway();

    await expect(screen.getByTestId("pagination-preview")).toMatchScreenshot();
  });
});
