/**
 * Three tabs without an initial selection.
 */
export const threeTabPanels = `
  <div class="tabs">
    <div class="tab-list" role="group" aria-label="Guides">
      <button type="button" class="tab-toggle">Overview</button>
      <button type="button" class="tab-toggle">Setup</button>
      <button type="button" class="tab-toggle">Examples</button>
    </div>
    <div class="tab-content"><p>Overview panel</p></div>
    <div class="tab-content"><p>Setup panel</p></div>
    <div class="tab-content"><p>Examples panel</p></div>
  </div>
`;

/**
 * Three tabs with the second tab selected in the markup.
 */
export const threeTabPanelsWithSelection = `
  <div class="tabs" id="existing-tabs">
    <div class="tab-list" id="existing-tab-list" role="tablist" aria-label="Guides">
      <button type="button" class="tab-toggle" id="overview-tab" role="tab" aria-controls="overview-panel" aria-selected="false" tabindex="-1">Overview</button>
      <button type="button" class="tab-toggle" id="setup-tab" role="tab" aria-controls="setup-panel" aria-selected="true" tabindex="0">Setup</button>
      <button type="button" class="tab-toggle" id="examples-tab" role="tab" aria-controls="examples-panel" aria-selected="false" tabindex="-1">Examples</button>
    </div>
    <div class="tab-content hide" id="overview-panel" role="tabpanel" aria-labelledby="overview-tab"><p>Overview panel</p></div>
    <div class="tab-content show" id="setup-panel" role="tabpanel" aria-labelledby="setup-tab"><p>Setup panel</p></div>
    <div class="tab-content hide" id="examples-panel" role="tabpanel" aria-labelledby="examples-tab"><p>Examples panel</p></div>
  </div>
`;
