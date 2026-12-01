import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Display Utilities", () => {
  // https://github.com/Graupl/graupl/issues/353
  it("Should match the screenshot with grid boxes, inline-block boxes, and a box removed from the layout", async () => {
    const screen = await render(() =>
      h(Example, null, () => [
        h(
          "div",
          {
            class: "display-grid",
            style: {
              width: "144px",
              gridTemplateColumns: "1fr 1fr",
              gap: "8px",
            },
          },
          [box(), box({ style: { background: "#1e40af" } })]
        ),
        h("div", { style: { marginTop: "8px" } }, [
          box({ class: "display-inline-block" }),
          box({ class: "display-none", style: { background: "#f43f5e" } }),
          box({
            class: "display-inline-block",
            style: { background: "#14b8a6" },
          }),
        ]),
      ])
    );

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
