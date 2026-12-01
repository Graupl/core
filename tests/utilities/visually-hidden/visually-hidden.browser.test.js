import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands, userEvent } from "vitest/browser";
import { Example, screenshotOptions } from "../../visual-example.js";

describe("Visually Hidden Utilities", () => {
  // https://github.com/Graupl/graupl/issues/373
  it("Should match the screenshots before and after the link receives keyboard focus", async () => {
    const screen = await render(() =>
      h(Example, { style: { width: "200px" } }, () => [
        h("span", { class: "visually-hidden" }, "Hidden text"),
        h(
          "a",
          { class: "visually-hidden focusable", href: "#main" },
          "Skip to content"
        ),
        h("main", { id: "main" }, "Main content"),
      ])
    );
    const link = screen.getByRole("link", { name: "Skip to content" });
    const example = screen.getByTestId("example");

    await document.fonts.ready;

    await commands.movePointerAway();

    await expect.element(link).toBeInTheDocument();
    await expect(example).toMatchScreenshot("before-focus", screenshotOptions);

    await userEvent.tab();

    await expect.element(link).toHaveFocus();
    await expect(example).toMatchScreenshot("after-focus", screenshotOptions);
  });
});
