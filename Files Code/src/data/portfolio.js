/**
 * Portfolio content.
 *
 * Both categories use the same layout/components. To add an item, append an
 * object to `projects` or `certificates` with:
 *   { id, title, description, meta, stack: [], poster, video, url, alt }
 *
 * - `poster` / `video`: paths under /public (e.g. "/media/portfolio/...").
 *   Omit `poster` to show the illustrated card-back placeholder.
 * - `url`: the external Google Drive / GitHub destination opened by
 *   "View Detail". Leave it as `null` when no link has been supplied yet —
 *   the card will show a clearly non-interactive "link not added" state
 *   instead of a broken or invented link.
 *
 * The five videography items use the supplied portfolio videos; their
 * descriptions are intentionally factual to what is visible in each clip.
 * No certificates have been supplied yet, so those lists are empty and the
 * gallery shows an honest empty state.
 */
export const portfolio = {
  eyebrow: 'Portfolio',
  titleLead: 'Selected',
  titleAccent: 'work.',
  intro:
    'A closer look at the two sides of my work — visual stories shaped in the edit, and the technical foundations I am building in cybersecurity.',
  categories: [
    {
      id: 'videography',
      label: 'Videography',
      icon: 'camera',
      title: 'Videography',
      description:
        'Short-form edits, event documentation, and profile videos — each piece shaped around rhythm, clarity, and a story worth watching.',
      stackLabel: 'Focus & Craft',
      stack: [
        'Video Editing',
        'Short-Form Storytelling',
        'Event Coverage',
        'Interview Editing',
        'Titles & Captions',
      ],
      projects: [
        {
          id: 'comedy-short-form',
          type: 'Project',
          title: 'Short-Form Comedy Edits',
          description:
            'A set of punchy vertical edits built around comedic timing, expressive captions, and playful sound-synced cuts.',
          meta: 'Short-Form · Editing',
          stack: ['Video Editing', 'Captions', 'Sound Sync'],
          poster: '/media/portfolio/project-1-poster.webp',
          video: '/media/portfolio/project-1-preview.mp4',
          url: null,
          alt: 'Preview frame from a short-form comedy edit featuring a chef in white attire',
        },
        {
          id: 'story-short-form',
          type: 'Project',
          title: 'Story-Driven Short-Form Edits',
          description:
            'Narrative vertical cuts that pair bold typography and colour grading with pacing designed to hold attention from the first second.',
          meta: 'Short-Form · Storytelling',
          stack: ['Video Editing', 'Colour Grading', 'Typography'],
          poster: '/media/portfolio/project-2-poster.webp',
          video: '/media/portfolio/project-2-preview.mp4',
          url: null,
          alt: 'Preview frame from a story-driven short with purple-graded interview footage',
        },
        {
          id: 'awareness-explainer',
          type: 'Project',
          title: 'Financial Awareness Short',
          description:
            'A talking-head explainer edited for clarity and retention, with clean pacing, on-screen callouts, and a strong opening hook.',
          meta: 'Talking Head · Explainer',
          stack: ['Video Editing', 'Text Animation', 'Pacing'],
          poster: '/media/portfolio/project-3-poster.webp',
          video: '/media/portfolio/project-3-preview.mp4',
          url: null,
          alt: 'Preview frame from an awareness video showing a presenter in a dark shirt',
        },
        {
          id: 'training-coverage',
          type: 'Project',
          title: 'In-House Training — Event Coverage',
          description:
            'A complete event recap that follows the day from registration to closing — speeches, sessions, and participant moments edited into one cohesive record.',
          meta: 'Event · Documentation',
          stack: ['Event Coverage', 'Video Editing', 'Recap'],
          poster: '/media/portfolio/project-4-poster.webp',
          video: '/media/portfolio/project-4-preview.mp4',
          url: null,
          alt: 'Preview frame from event coverage showing a speaker at a podium',
        },
        {
          id: 'profile-interview',
          type: 'Project',
          title: 'Institution Profile & Interview Edit',
          description:
            'A profile piece weaving interviews, workplace walkthroughs, and title cards into a clear, professional organisational story.',
          meta: 'Profile · Interview',
          stack: ['Interview Editing', 'B-Roll', 'Titles'],
          poster: '/media/portfolio/project-5-poster.webp',
          video: '/media/portfolio/project-5-preview.mp4',
          url: null,
          alt: 'Preview frame from a profile video showing an interview subject in a lounge',
        },
      ],
      certificates: [],
      certificatesEmpty:
        'Certificates will be listed here once they are published. Nothing has been added yet.',
    },
    {
      id: 'cybersecurity',
      label: 'Cyber Security',
      icon: 'shield',
      title: 'Cyber Security',
      description:
        'Documenting my journey into information security — building foundations in networking, Linux, and Python while sharing what I learn along the way.',
      stackLabel: 'Currently Learning',
      stack: ['Linux', 'Python', 'Wireshark', 'Network Security', 'Ethical Hacking Basics', 'CTF Challenges'],
      projects: [
        {
          id: 'learning-in-public',
          type: 'Project',
          title: 'Learning in Public — Cybersecurity Journey',
          description:
            'A public GitHub space documenting my cybersecurity journey through content — exploring network security, ethical hacking basics, and CTF challenges in the open.',
          meta: 'GitHub · Ongoing',
          stack: ['GitHub', 'Linux', 'Python', 'Wireshark'],
          poster: null,
          video: null,
          url: 'https://github.com/HeyAryaIDN/HeyAryaIDN',
          alt: 'Illustrated playing-card back representing the Learning in Public GitHub project',
        },
      ],
      certificates: [],
      certificatesEmpty:
        'Certificates will be listed here once they are published. Nothing has been added yet.',
    },
  ],
};
