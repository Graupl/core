/**
 * A tooltip with a button trigger and a separate button to move focus to.
 */
export const tooltipWithTrigger = `
  <div class="tooltip-fixture">
    <span class="tooltip">
      <button type="button" class="tooltip-toggle">More information</button>
      <span class="tooltip-description">Settings apply to this page.</span>
    </span>
    <button type="button" id="outside-tooltip">Continue</button>
  </div>
`;
