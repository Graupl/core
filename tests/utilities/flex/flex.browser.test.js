import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Flex Utilities", () => {
  // https://github.com/Graupl/graupl/issues/354
  it("Should match the screenshot with direction, wrapping, and item sizing applied", async () => {
    const screen = await render(() =>
      h(Example, null, () => [
        h(
          "div",
          {
            class: "flex-col-reverse",
            style: { display: "flex", width: "156px", background: "#dbeafe" },
          },
          [box(), box({ style: { background: "#1e40af" } })]
        ),
        h(
          "div",
          {
            class: "flex-wrap",
            style: {
              display: "flex",
              gap: "4px",
              marginTop: "8px",
              width: "156px",
              background: "#dbeafe",
            },
          },
          [
            box({ class: "flex-0 flex-grow", style: { width: "120px" } }),
            box({ style: { background: "#1e40af" } }),
            box({ style: { width: "136px", background: "#14b8a6" } }),
          ]
        ),
        h(
          "div",
          {
            style: {
              display: "flex",
              marginTop: "8px",
              width: "156px",
              background: "#dbeafe",
            },
          },
          [
            box({ class: "flex-no-shrink", style: { width: "104px" } }),
            box({ style: { width: "104px", background: "#1e40af" } }),
          ]
        ),
      ])
    );

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
