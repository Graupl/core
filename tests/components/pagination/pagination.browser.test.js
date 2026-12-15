import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";
import { commands, userEvent } from "vitest/browser";
import Component from "./pagination.js";

describe("Pagination component", () => {
  it("shows focus on the current page and skips unavailable Previous", async () => {
    const screen = await render(Component);

    const current = screen.getByRole("link", { name: "Page 1" });

    await document.fonts.ready;
    await commands.movePointerAway();
    await userEvent.tab();

    const outline = getComputedStyle(current.element());

    await expect.element(current).toHaveFocus();
    expect(outline.outlineStyle).toBe("dotted");
    expect(outline.outlineOffset).toBe("0px");
    expect(Number.parseFloat(outline.outlineWidth)).toBeGreaterThan(0);
    await expect(screen.getByTestId("pagination-preview")).toMatchScreenshot();
  });

  it("wraps the secondary variant in a narrow container in dark mode", async () => {
    const screen = await render(Component, {
      props: {
        page: 3,
        width: "256px",
        variant: "secondary",
        scheme: "dark-mode",
      },
    });

    const previous = screen.getByRole("link", { name: "Previous" });
    const next = screen.getByRole("link", { name: "Next" });
    const list = screen.getByRole("list");

    await document.fonts.ready;
    await commands.movePointerAway();

    expect(next.element().getBoundingClientRect().top).toBeGreaterThan(
      previous.element().getBoundingClientRect().top
    );
    expect(list.element().scrollWidth).toBe(list.element().clientWidth);
    await expect(screen.getByTestId("pagination-preview")).toMatchScreenshot();
  });

  it("shows skipped page ranges and keeps them out of the tab order", async () => {
    const screen = await render(Component, {
      props: {
        page: 5,
        lastPage: 12,
        width: "34rem",
        items: ["Pages 1 to 3 omitted", 4, 5, 6, "Pages 7 to 12 omitted"],
      },
    });

    const previous = screen.getByRole("link", { name: "Previous" });
    const pageBeforeCurrent = screen.getByRole("link", { name: "Page 4" });
    const pageAfterCurrent = screen.getByRole("link", { name: "Page 6" });
    const next = screen.getByRole("link", { name: "Next" });

    await document.fonts.ready;
    await commands.movePointerAway();

    previous.element().focus();
    await userEvent.tab();

    await expect.element(pageBeforeCurrent).toHaveFocus();

    pageAfterCurrent.element().focus();
    await userEvent.tab();

    await expect.element(next).toHaveFocus();
    await expect(screen.getByTestId("pagination-preview")).toMatchScreenshot();
  });
});
