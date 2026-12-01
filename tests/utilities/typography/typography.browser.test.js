import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, screenshotOptions } from "../../visual-example.js";

describe("Typography Utilities", () => {
  // https://github.com/Graupl/graupl/issues/371
  it("Should match the screenshot with text styles, size, weight, italics, and transformation applied", async () => {
    const screen = await render(() =>
      h(Example, { style: { fontSize: "20px" } }, () => [
        h("div", { class: "text-paragraph" }, "Paragraph text"),
        h("div", { class: "text-small" }, "Small text"),
        h("div", { class: "text-h3" }, "Heading text"),
        h("div", { class: "text-xl" }, "Extra large text"),
        h("div", { class: "font-weight-bold" }, "Bold text"),
        h("div", { class: "font-style-italic" }, "Italic text"),
        h("div", { class: "text-uppercase" }, "Uppercase text"),
      ])
    );

    await document.fonts.ready;

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
