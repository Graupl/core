/// <reference types="vitest/config" />
import { NodePackageImporter } from "sass-embedded";
import { defineConfig } from "vite";
import { Features } from "lightningcss";
import { playwright } from "@vitest/browser-playwright";

// https://vitejs.dev/config/
export default defineConfig({
  define: {
    __VUE_OPTIONS_API__: true,
    __VUE_PROD_DEVTOOLS__: false,
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
  },
  css: {
    transformer: "lightningcss",
    lightningcss: {
      exclude: Features.LightDark,
    },
    preprocessorOptions: {
      scss: {
        importers: [new NodePackageImporter()],
      },
    },
  },
  test: {
    projects: [
      {
        test: {
          name: "unit",
          environment: "jsdom",
          environmentOptions: {
            pretendToBeVisual: true,
          },
          include: ["tests/**/*.unit.{test,spec}.{js,ts,jsx,tsx}"],
        },
      },
      {
        test: {
          name: "browser",
          browser: {
            enabled: true,
            provider: playwright({
              contextOptions: {
                deviceScaleFactor: 1,
              },
            }),
            commands: {
              // Move the pointer without scrolling a locator into view.
              movePointerAway: ({ page }) => page.mouse.move(0, 0),
            },
            expect: {
              toMatchScreenshot: {
                screenshotOptions: {
                  // Fit screenshots to the 1280 by 720 window Vitest 4 used.
                  style: `
                    iframe[data-vitest="true"] {
                      transform-origin: top left;
                      transform: scale(min(
                        1,
                        tan(atan2(1280px, var(--viewport-width))),
                        tan(atan2(720px, var(--viewport-height)))
                      ));
                    }
                  `,
                },
                comparatorOptions: {
                  threshold: 0.1,
                  allowedMismatchedPixelRatio: 0.01,
                },
              },
            },
            viewport: { width: 1920, height: 1080 },
            headless: true,
            instances: [
              {
                browser: "chromium",
              },
              {
                browser: "firefox",
              },
              {
                browser: "webkit",
              },
            ],
          },
          include: ["tests/**/*.browser.{test,spec}.{js,ts,jsx,tsx}"],
        },
      },
    ],
  },
});
