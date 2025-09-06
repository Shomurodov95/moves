import React from 'react'

const Navbar = () => {
  return (
    <nav>
    <div class="nav-wrapper">
      <a href="#" class="brand-logo right" id='color'>Logo</a>
      <ul id="nav-mobile" class="left hide-on-med-and-down">
        <li><a href="sass.html" id='color'>Sass</a></li>
        <li><a href="badges.html" id='color'>Components</a></li>
        <li><a href="collapsible.html" id='color'>JavaScript</a></li>
      </ul>
    </div>
  </nav>
  )
}

export default Navbar
