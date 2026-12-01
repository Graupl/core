import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Alignment Utilities", () => {
  // https://github.com/Graupl/graupl/issues/346
  it("Should match the screenshot with flex items aligned on the cross axis", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            class: "align-items-end align-content-between",
            style: {
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              width: "100px",
              height: "144px",
              background: "#dbeafe",
            },
          },
          [
            box({ style: { height: "54px" } }),
            box({ style: { background: "#1e40af" } }),
            box({ class: "align-self-start" }),
            box({ style: { height: "54px", background: "#1e40af" } }),
          ]
        )
      )
    );

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
