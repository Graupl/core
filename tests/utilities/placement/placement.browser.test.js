import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Placement Utilities", () => {
  // https://github.com/Graupl/graupl/issues/367
  it("Should match the screenshot with grid content and items placed on both axes", async () => {
    const screen = await render(() =>
      h(Example, null, () => [
        h(
          "div",
          {
            class: "place-content-between",
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(2, 44px)",
              gridTemplateRows: "repeat(2, 32px)",
              width: "156px",
              height: "100px",
              background: "#dbeafe",
            },
          },
          [
            box(),
            box({ style: { background: "#1e40af" } }),
            box({ style: { background: "#14b8a6" } }),
          ]
        ),
        h(
          "div",
          {
            class: "place-items-center",
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              width: "156px",
              height: "72px",
              marginTop: "8px",
              background: "#dbeafe",
            },
          },
          [
            box(),
            box({ class: "place-self-end", style: { background: "#1e40af" } }),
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
