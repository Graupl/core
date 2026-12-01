import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Justification Utilities", () => {
  // https://github.com/Graupl/graupl/issues/362
  it("Should match the screenshot with content, items, and an individual item justified", async () => {
    const screen = await render(() =>
      h(Example, null, () => [
        h(
          "div",
          {
            class: "justify-content-between",
            style: { display: "flex", width: "156px", background: "#dbeafe" },
          },
          [box(), box({ style: { background: "#1e40af" } })]
        ),
        h(
          "div",
          {
            class: "justify-items-end",
            style: {
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              width: "156px",
              marginTop: "8px",
              background: "#dbeafe",
            },
          },
          [
            box({
              class: "justify-self-start",
              style: { background: "#14b8a6" },
            }),
            box(),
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
