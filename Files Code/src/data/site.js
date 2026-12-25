/**
 * Global site settings shared by the Navbar, Gear menu, Footer and metadata.
 * Edit text/links here — components read from this file.
 */
export const site = {
  name: 'Hey Arya',
  tagline: 'Capturing stories. Exploring security. Always learning.',
  email: 'heyaryaidn@gmail.com',
  nav: [
    { id: 'home', label: 'Home', suit: 'spade' },
    { id: 'about', label: 'About', suit: 'heart' },
    { id: 'portfolio', label: 'Portfolio', suit: 'diamond' },
    { id: 'contact', label: 'Contact', suit: 'club' },
  ],
  sound: {
    gear: '/audio/gear.mp3',
    click: '/audio/click.mp3',
  },
};

export const SECTION_IDS = site.nav.map((item) => item.id);
