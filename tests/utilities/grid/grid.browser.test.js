import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, screenshotOptions } from "../../visual-example.js";

describe("Grid Utilities", () => {
  // https://github.com/Graupl/graupl/issues/357
  it("Should match the screenshot with grid columns, rows, and spans", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            class: "grid-cols-2 grid-rows-3",
            style: {
              display: "grid",
              // Uneven tracks make a missing grid utility visible.
              gridTemplateColumns: "48px 102px",
              gridTemplateRows: "24px 48px 42px",
              gap: "6px",
              width: "156px",
              height: "130px",
              background: "#dbeafe",
            },
          },
          [
            h("div", {
              class: "col-span-2",
              style: { background: "#60a5fa" },
            }),
            h("div", {
              class: "row-span-2",
              style: { background: "#1e40af" },
            }),
            h("div", { style: { background: "#14b8a6" } }),
            h("div", { style: { background: "#f59e0b" } }),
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
