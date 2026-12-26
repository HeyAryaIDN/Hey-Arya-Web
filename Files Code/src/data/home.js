/**
 * Home / hero section content.
 * The intro is a concise version of the approved introduction in PRD.md §7.1.
 * Replace `profile` image files in public/media/profile/ to update the photo.
 */
export const home = {
  eyebrow: 'Personal Portfolio',
  titleLead: 'Hey',
  titleAccent: 'Arya',
  role: 'Videographer & Video Editor · Cybersecurity Enthusiast',
  intro:
    "I'm a creative visual storyteller and technology enthusiast with interests in videography, video editing, photography, and cybersecurity. I capture moments and craft engaging visual stories — while exploring technology, digital infrastructure, and security.",
  ctas: [
    { label: 'View Portfolio', target: 'portfolio', variant: 'primary', icon: 'arrowRight' },
    { label: 'Contact Me', target: 'contact', variant: 'secondary', icon: 'arrowUpRight' },
  ],
  profile: {
    src: '/media/profile/arya-profile.webp',
    srcSet:
      '/media/profile/arya-profile.webp 600w, /media/profile/arya-profile@2x.webp 900w',
    sizes: '(max-width: 899px) 58vw, 280px',
    alt: 'Portrait of Arya in a white shirt at the beach',
  },
  cardBack: {
    src: '/media/cards/ace-of-spades-king-portrait.webp',
    alt: 'Ace of Spades King Portrait playing card',
  },
  idCard: {
    brand: 'HEY ARYA',
    series: 'ID Card · No. 01',
    cornerRank: 'A',
    cornerSuit: 'spade',
    name: 'Hey Arya',
    role: 'Visual Storyteller & Cybersecurity Enthusiast',
    specialties: ['Videography', 'Cyber Security'],
    sealTop: 'HEY ARYA',
    sealBottom: 'PORTFOLIO',
    footerLeft: 'CREATIVE · TECHNICAL',
    footerRight: 'A♠ · NO. 01',
    photoCaption: 'Visual Storyteller',
  },
  lanyard: {
    text: 'HEY ARYA',
    suit: 'spade',
    repeat: 7,
  },
};
