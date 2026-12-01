/**
 * Header and footer navigations with Graupl markup, and a navigation without it.
 */
export const headerAndFooterNavigation = `
  <div id="header">
    <nav class="navigation" aria-label="Main">
      <button type="button" class="navigation-toggle">Menu</button>
      <ul class="menu" id="main-menu">
        <li class="menu-item"><a class="menu-link" href="/">Home</a></li>
        <li class="menu-item submenu-item">
          <button type="button" class="menu-link submenu-toggle">Guides</button>
          <ul class="submenu" id="guides-menu">
            <li class="menu-item"><a class="menu-link" href="/guides">All guides</a></li>
          </ul>
        </li>
      </ul>
    </nav>
  </div>
  <nav class="navigation" aria-label="Footer">
    <ul class="menu">
      <li class="menu-item"><a class="menu-link" href="/contact">Contact</a></li>
    </ul>
  </nav>
  <nav aria-label="Related pages">
    <ul class="menu">
      <li class="menu-item"><a class="menu-link" href="/about">About</a></li>
    </ul>
  </nav>
`;
