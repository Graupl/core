import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands, userEvent } from "vitest/browser";
import { Example, screenshotOptions } from "../../visual-example.js";

const buttonStyle = {
  borderWidth: "1px",
  borderStyle: "solid",
  padding: "8px 16px",
  background: "#dbeafe",
  color: "#172554",
};

describe("Focus State", () => {
  // https://github.com/Graupl/graupl/issues/343
  it("Should match the screenshots before and after the button receives keyboard focus", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h("button", { type: "button", style: buttonStyle }, "Continue")
      )
    );
    const button = screen.getByRole("button", { name: "Continue" });
    const example = screen.getByTestId("example");

    await document.fonts.ready;

    await commands.movePointerAway();

    await expect(example).toMatchScreenshot("before-focus", screenshotOptions);

    await userEvent.tab();

    await expect.element(button).toHaveFocus();
    await expect(example).toMatchScreenshot("after-focus", screenshotOptions);
  });

  // https://github.com/Graupl/graupl/issues/343
  it("Should match the screenshot with the focus class applied", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "button",
          { type: "button", class: "focus", style: buttonStyle },
          "Continue"
        )
      )
    );

    await document.fonts.ready;

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
