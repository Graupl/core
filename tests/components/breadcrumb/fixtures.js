import { vi } from "vitest";

/**
 * A breadcrumb with an expansion button, a current page, and a separate button to move focus to.
 */
export const breadcrumbWithToggle = `
  <nav aria-label="Breadcrumb">
    <ol class="breadcrumb">
      <li class="breadcrumb-item"><a class="breadcrumb-link" href="/">Home</a></li>
      <li class="breadcrumb-item">
        <button type="button" class="breadcrumb-toggle" aria-expanded="false">More pages</button>
      </li>
      <li class="breadcrumb-item"><a class="breadcrumb-link" href="/guides">Guides</a></li>
      <li class="breadcrumb-item" aria-current="page">Components</li>
    </ol>
  </nav>
  <button type="button" id="outside-breadcrumb">Continue</button>
`;

/**
 * Stubs matchMedia with the given initial breakpoint state.
 *
 * @param {boolean} [matches] - Whether the media query initially matches.
 */
export function setupMatchMedia(matches = true) {
  const list = new EventTarget();
  Object.assign(list, { matches, media: "(width <= 856px)" });
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => list)
  );
}
