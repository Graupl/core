import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import {
  Example,
  screenshotOptions,
  stripedImage,
} from "../../visual-example.js";

const ratios = [
  "one-by-one",
  "two-by-one",
  "four-by-three",
  "four-by-one",
  "sixteen-by-nine",
  "three-by-two",
  "eight-by-five",
];

describe("Ratio Utilities", () => {
  // https://github.com/Graupl/graupl/issues/369
  it("Should match the screenshot with each aspect ratio applied", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            style: { display: "flex", gap: "8px", alignItems: "start" },
          },
          ratios.map((ratio) =>
            h("div", { style: { width: "92px", background: "#dbeafe" } }, [
              h("div", {
                class: ["ratio", ratio],
                style: { width: "42px", background: "#60a5fa" },
              }),
              h("div", { style: { height: "6px", background: "#1e40af" } }),
            ])
          )
        )
      )
    );

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });

  // https://github.com/Graupl/graupl/issues/369
  it("Should match the screenshot with an image filling its ratio box", async () => {
    const screen = await render(() =>
      h(Example, { style: { position: "relative" } }, () =>
        h("div", { style: { width: "92px" } }, [
          h(
            "div",
            {
              class: "ratio one-by-one",
              style: {
                background: "#dbeafe",
                overflow: "hidden",
              },
            },
            [
              h("img", {
                class: "force-ratio",
                src: stripedImage,
                alt: "Blue, teal, and orange stripes",
              }),
            ]
          ),
        ])
      )
    );

    await screen.getByRole("img").element().decode();

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
