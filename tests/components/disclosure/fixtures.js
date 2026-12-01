/**
 * A disclosure with a separate controller and initially collapsed content.
 */
export const disclosureWithController = `
  <div class="disclosure-fixture">
    <button type="button" class="disclosure-toggle" aria-expanded="false">More information</button>
    <div class="disclosure">
      <div class="disclosure-content" inert>
        <a href="/guides">Read the guides</a>
      </div>
    </div>
  </div>
  <button type="button" id="outside-disclosure">Continue</button>
`;
