/**
 * Generator tests for Navigation.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import generate from "../../../src/js/navigation/generator.js";
import { headerAndFooterNavigation } from "./fixtures.js";

beforeEach(() => {
  document.body.innerHTML = headerAndFooterNavigation;
});

afterEach(() => {
  document.body.innerHTML = "";
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Navigation generator", () => {
  it("should pass the navigation elements and selectors to DisclosureMenu", () => {
    const DisclosureMenu = vi.fn(class {});
    vi.stubGlobal("DisclosureMenu", DisclosureMenu);
    const navigation = document.querySelector(".navigation");
    const menu = navigation.querySelector(".menu");
    const controller = navigation.querySelector(".navigation-toggle");

    generate({ selector: "#header .navigation" });

    expect(DisclosureMenu).toHaveBeenCalledExactlyOnceWith({
      menuElement: menu,
      controllerElement: controller,
      containerElement: navigation,
      menuItemSelector: ".menu-item",
      menuLinkSelector: ".menu-link",
      submenuItemSelector: ".submenu-item",
      submenuToggleSelector: ".submenu-toggle",
      menuItemsSelector: ".menu-item",
      menuLinksSelector: ".menu-link",
      submenuItemsSelector: ".submenu-item",
      submenuTogglesSelector: ".submenu-toggle",
    });
  });

  it.each([
    ["menuItemSelector", "submenuToggleSelector"],
    ["menuItemsSelector", "submenuTogglesSelector"],
  ])(
    "should use custom selectors supplied for %s and %s",
    (itemSelector, toggleSelector) => {
      const DisclosureMenu = vi.fn(class {});
      vi.stubGlobal("DisclosureMenu", DisclosureMenu);
      const navigation = document.querySelector("#header .navigation");
      navigation.dataset.grauplMenuOptions = JSON.stringify({
        [toggleSelector]: ".custom-toggle",
      });

      generate({
        selector: "#header .navigation",
        options: { [itemSelector]: ".custom-item" },
      });

      expect(DisclosureMenu).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({
          [itemSelector]: ".custom-item",
          [toggleSelector]: ".custom-toggle",
        })
      );
    }
  );

  it("should use the requested menu type and prefer options from the element", () => {
    const DisclosureMenu = vi.fn(class {});
    const Treeview = vi.fn(class {});
    vi.stubGlobal("DisclosureMenu", DisclosureMenu);
    vi.stubGlobal("Treeview", Treeview);
    const navigation = document.querySelector('[aria-label="Footer"]');
    const menu = navigation.querySelector(".menu");
    navigation.dataset.grauplMenuType = "Treeview";
    navigation.dataset.grauplMenuOptions = '{"hoverType":"on"}';

    generate({
      selector: '[aria-label="Footer"]',
      options: { hoverType: "off", hoverDelay: 200 },
    });

    expect(DisclosureMenu).not.toHaveBeenCalled();
    expect(Treeview).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        menuElement: menu,
        controllerElement: null,
        containerElement: null,
        hoverType: "on",
        hoverDelay: 200,
      })
    );
  });

  it("should call the menu constructor for each navigation in the document by default", () => {
    const DisclosureMenu = vi.fn(class {});
    vi.stubGlobal("DisclosureMenu", DisclosureMenu);
    const headerMenu = document.querySelector("#header .menu");
    const footerMenu = document.querySelector('[aria-label="Footer"] .menu');

    generate();

    expect(DisclosureMenu).toHaveBeenCalledTimes(2);
    expect(DisclosureMenu).toHaveBeenCalledWith(
      expect.objectContaining({ menuElement: headerMenu })
    );
    expect(DisclosureMenu).toHaveBeenCalledWith(
      expect.objectContaining({ menuElement: footerMenu })
    );
  });

  it("should call the menu constructor once for each navigation within the supplied context", () => {
    const DisclosureMenu = vi.fn(class {});
    vi.stubGlobal("DisclosureMenu", DisclosureMenu);
    const context = document.querySelector("#header");
    const menu = context.querySelector(".menu");

    generate({ context });
    generate({ context });

    expect(DisclosureMenu).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ menuElement: menu })
    );
  });

  it("should warn when the requested menu constructor is missing", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.stubGlobal("DisclosureMenu", undefined);

    generate({ selector: "#header .navigation" });

    expect(warn).toHaveBeenCalledExactlyOnceWith(
      "Graupl navigation requires accessible-menu's DisclosureMenu. Please make sure to include it on this page."
    );
  });

  it("should warn about an unavailable menu type and call the constructor for the next navigation", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const DisclosureMenu = vi.fn(class {});
    vi.stubGlobal("DisclosureMenu", DisclosureMenu);
    vi.stubGlobal("Treeview", undefined);
    const navigation = document.querySelector("#header .navigation");
    const footerMenu = document.querySelector('[aria-label="Footer"] .menu');
    navigation.dataset.grauplMenuType = "Treeview";

    generate();

    expect(warn).toHaveBeenCalledExactlyOnceWith(
      "Graupl navigation requires accessible-menu's Treeview. Please make sure to include it on this page."
    );
    expect(DisclosureMenu).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ menuElement: footerMenu })
    );
  });
});
