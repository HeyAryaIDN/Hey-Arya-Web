/**
 * About section content.
 * - `cards`: exactly two image cards, fanned and reshuffled every 5 seconds.
 * - `blocks`: the two written descriptions (Videography, Cyber Security).
 */
export const about = {
  eyebrow: 'About Me',
  titleLead: 'Creative eye,',
  titleAccent: 'technical mind.',
  subtitle: 'Two interests that shape how I tell stories and solve problems.',
  cards: [
    {
      id: 'videography',
      rank: 'A',
      suit: 'heart',
      title: 'Videography',
      subtitle: 'Visual Storytelling',
      image: '/media/about/about-videography.webp',
      alt: 'Arya seen from behind, facing a tiered temple roof and a lily pond',
    },
    {
      id: 'cybersecurity',
      rank: 'K',
      suit: 'heart',
      title: 'Cyber Security',
      subtitle: 'Digital Defense',
      image: '/media/about/about-cybersecurity.webp',
      alt: 'Arya seated at a restaurant table with a drink in hand',
    },
  ],
  blocks: [
    {
      id: 'videography',
      rank: 'A',
      suit: 'heart',
      icon: 'camera',
      title: 'Videography',
      text: "I'm a videographer and video editor passionate about capturing stories through visual storytelling. I enjoy turning ideas and moments into meaningful visuals, combining creativity, composition, and editing to create engaging cinematic experiences.",
      tagline: 'Shoot · Edit · Inspire',
    },
    {
      id: 'cybersecurity',
      rank: 'K',
      suit: 'spade',
      icon: 'shield',
      title: 'Cyber Security',
      text: "With a strong interest in cybersecurity, I'm continuously exploring and deepening my understanding of information security, computer systems, networking, system analysis, vulnerability assessment, and the technologies behind digital infrastructure. I enjoy learning about security, solving complex problems, and building a safer digital world.",
      tagline: 'Learn · Secure · Innovate',
    },
  ],
};
