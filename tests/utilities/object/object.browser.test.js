import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import {
  Example,
  screenshotOptions,
  stripedImage,
} from "../../visual-example.js";

describe("Object Utilities", () => {
  // https://github.com/Graupl/graupl/issues/364
  it("Should match the screenshot with an image cropped and aligned to the right", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h("img", {
          class: "object-fit-cover object-position-right",
          src: stripedImage,
          alt: "Blue, teal, and orange stripes",
          style: {
            display: "block",
            width: "84px",
            height: "80px",
          },
        })
      )
    );

    await screen.getByRole("img").element().decode();

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
