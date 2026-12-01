import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import {
  Example,
  box,
  screenshotOptions,
  stripedImage,
} from "../../visual-example.js";

describe("Background Utilities", () => {
  // https://github.com/Graupl/graupl/issues/347
  it("Should match the screenshot with background image styles applied", async () => {
    const backgroundImage = `url("${stripedImage}")`;
    const image = new Image();
    image.src = stripedImage;

    const screen = await render(() =>
      h(Example, { style: { display: "grid", gap: "8px" } }, () => [
        box({
          class: "bg-position-right bg-repeat-no-repeat bg-size-contain",
          style: {
            width: "168px",
            height: "56px",
            background: "#dbeafe",
            backgroundImage,
            backgroundSize: "40px 20px",
          },
        }),
        box({
          class: "bg-clip-content-box bg-origin-content-box",
          style: {
            width: "168px",
            height: "80px",
            padding: "12px",
            border: "4px dashed #1e40af",
            background: "#dbeafe",
            backgroundImage,
            backgroundSize: "40px 20px",
          },
        }),
        box({
          class: "bg-image-none",
          style: {
            width: "168px",
            height: "32px",
            background: "#dbeafe",
            backgroundImage,
          },
        }),
      ])
    );

    await image.decode();

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });

  // https://github.com/Graupl/graupl/issues/347
  it("Should match the screenshot with the background scrolled with the content", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            class: "bg-attachment-local",
            "data-testid": "scroll-container",
            style: {
              width: "168px",
              height: "72px",
              overflow: "auto",
              scrollbarWidth: "none",
              backgroundImage: "linear-gradient(#60a5fa 50%, #1e40af 50%)",
              backgroundSize: "100% 48px",
            },
          },
          [h("div", { style: { height: "160px" } })]
        )
      )
    );
    const scrollContainer = screen.getByTestId("scroll-container");

    await commands.movePointerAway();

    scrollContainer.element().scrollTop = 24;

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
