# Hey Arya Web

Luxury playing-card inspired personal portfolio for **Arya** — videographer & video editor, cybersecurity enthusiast. One page, four sections (Home, About, Portfolio, Contact) plus a footer, with a desktop glass navbar and a mobile gear menu.

Built with **React 19**, **Vite 8**, **GSAP 3** (`gsap`, `@gsap/react`) and plain CSS. No UI, animation or CSS framework.

---

## 1. Requirements & commands

- Node.js **20.19+ or 22.12+** (required by Vite 8)
- npm (comes with Node)

```bash
npm install        # install dependencies
npm run dev        # dev server -> http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the production build locally
```

Copy `.env.example` to `.env.local` only if you want to configure the contact form endpoint (see [§8](#8-contact-form--email-delivery)). No environment variables are required for the site to run.

---

## 2. Project map

```
Files Code/
├─ index.html                  HTML shell: title, meta description, Open Graph basics, favicon, Google Fonts
├─ vite.config.js              Vite + React plugin (dev port 5173)
├─ .env.example                Template for VITE_CONTACT_FORM_ENDPOINT
├─ public/
│  ├─ favicon.svg
│  ├─ audio/
│  │  ├─ gear.mp3              Gear rotation sound (looped, rate-synced)
│  │  └─ click.mp3             Button / nav click sound
│  └─ media/
│     ├─ profile/              Home ID-badge portrait (1x + @2x WebP)
│     ├─ about/                Two About fan card images (5:7 portrait WebP)
│     └─ portfolio/            Poster WebP + muted MP4 preview for each project
└─ src/
   ├─ main.jsx                 Entry: StrictMode > SoundProvider > App, CSS imports
   ├─ App.jsx                  Active-section tracking, deep-link hash jump, layout order
   ├─ data/                    ← ALL editable text and links live here
   │  ├─ site.js               Brand name, tagline, email, nav items, sound paths
   │  ├─ home.js               Hero copy, CTAs, ID card text, profile photo
   │  ├─ about.js              About cards + written blocks
   │  ├─ portfolio.js          Categories, stacks, projects, certificates
   │  └─ contact.js            Contact copy, form labels, social URLs
   ├─ sections/                Home, About, Portfolio, Contact, Footer
   ├─ components/              Navbar, SoundToggle, GearMenu, CustomCursor,
   │                           AmbientBackdrop, Ornaments, Icons, Suit
   ├─ animations/
   │  ├─ gsap.js               Registers useGSAP, ScrollTrigger, ScrollToPlugin
   │  └─ useStaticReveals.js   Replay-on-re-entry reveals for [data-reveal] elements
   ├─ sound/
   │  ├─ audioEngine.js        Web Audio engine (single gear source, single click)
   │  └─ SoundProvider.jsx     enabled/toggle state + localStorage persistence
   ├─ hooks/                   useActiveSection, useMediaQuery
   ├─ utils/scroll.js          scrollToSection, scrollToTop, scrollToHashOnLoad
   └─ styles/                  global.css (tokens, base, utilities) + one CSS file per area
```

Section ids are `home`, `about`, `portfolio`, `contact`; the footer is `<footer id="site-footer">`. Deep links such as `/#portfolio` or `/#contact` jump to the right section after mount.

---

## 3. Editing copy & links

| I want to change… | Edit |
|---|---|
| Brand name, tagline, contact email, nav labels/suit marks, sound file paths | `src/data/site.js` |
| Hero eyebrow, heading, role line, intro, CTA labels/targets, profile photo, lanyard + ID card text | `src/data/home.js` |
| About heading/copy, fan card labels, images, written blocks | `src/data/about.js` |
| Portfolio intro, category copy, focus stacks, projects, certificates | `src/data/portfolio.js` |
| Contact heading/copy, form labels/placeholders, social channels & URLs | `src/data/contact.js` |
| Footer links / socials | Footer reuses `site.nav` and `contact.socials`; copy lives in `src/sections/Footer.jsx` |
| Page title, meta description, Open Graph basics, fonts | `index.html` |
| Colours, type scale, spacing, radii, motion tokens | `src/styles/global.css` (`:root` custom properties) |
| Layout or animation of one area | matching `src/sections/*.jsx` + `src/styles/*.css` |

> **Changing the email address:** `site.email` is the single source used by the form's mailto fallback, the "Email me directly" links and the footer. The `contact.js` header comment also mentions the address; update it too if you like.

> **Changing section ids:** `site.nav[].id` must stay in sync with the `<section id="…">` attributes in `src/sections/*.jsx` and `SECTION_IDS`. The desktop navbar is designed for exactly four links; the mobile gear menu renders exactly four options (`site.nav`) around the ring. Adding a fifth section means redesigning both navigations.

---

## 4. Portfolio: adding projects & certificates

Both categories (`videography`, `cybersecurity`) use the same layout and the same card component, so anything below applies to either.

### Category shape (`src/data/portfolio.js`)

```js
{
  id: 'videography',            // keep 'videography' / 'cybersecurity' — drives tab ids + suit marks
  label: 'Videography',         // tab label
  icon: 'camera',               // 'camera' or 'shield'
  title: 'Videography',
  description: '…',             // paragraph under the category title
  stackLabel: 'Focus & Craft',  // heading above the stack chips
  stack: ['Video Editing', …],
  projects: [ /* items */ ],
  certificates: [ /* items, same shape */ ],
  certificatesEmpty: 'Certificates will be listed here once they are published. Nothing has been added yet.',
}
```

### Item shape (projects and certificates)

```js
{
  id: 'my-project',                     // unique key within the list
  type: 'Project',                      // small badge text (use 'Certificate' for certificates)
  title: 'Project title',
  description: 'One or two factual sentences about the piece.',
  meta: 'Short-Form · Editing',         // small line above the title
  stack: ['Video Editing', 'Captions'], // tags shown as chips
  poster: '/media/portfolio/my-project-poster.webp', // optional — omit to show the card-back placeholder
  video: '/media/portfolio/my-project-preview.mp4',  // optional — muted looping preview
  url: 'https://example.com/…',         // "View Detail" destination, opens in a new tab
  alt: 'Description of the poster / placeholder image',
}
```

**How each field behaves**

- **`poster`** — shown as the card image. When omitted (or `null`), the card shows the illustrated playing-card-back placeholder (`CardBackArt`) labelled by `alt`.
- **`video`** — when present, a small play/pause control appears on the media. Mouse hover plays/pauses the muted loop; touch/pen users tap the control to toggle it. Nothing downloads until hovered or tapped (`preload="none"`).
- **`url`** — `View Detail` is an `<a href target="_blank" rel="noopener noreferrer">` and the card footer shows **External link**. While `url` is `null` (or empty), the button is rendered **disabled**, the footer reads **Link pending**, and nothing pretends to be clickable. Nothing in the site invents a URL.
- **`stack`** — optional; omitted or empty hides the tag row.
- **`certificates: []`** — an honest empty state ("Certificates coming soon") is shown with `certificatesEmpty` as supporting copy. Add items to replace it; the counter next to the heading updates automatically.

### Example: adding a project

```js
// inside categories → videography → projects
{
  id: 'new-event-recap',
  type: 'Project',
  title: 'Community Meetup Recap',
  description: 'A two-minute recap following the evening from doors opening to the closing panel.',
  meta: 'Event · Recap',
  stack: ['Event Coverage', 'Video Editing'],
  poster: '/media/portfolio/new-event-recap-poster.webp',
  video: '/media/portfolio/new-event-recap-preview.mp4',
  url: 'https://drive.google.com/…',
  alt: 'Guests talking at a community meetup',
},
```

### Example: adding a certificate

```js
// inside categories → cybersecurity → certificates
{
  id: 'cert-network-basics',
  type: 'Certificate',
  title: 'Networking Basics',
  description: 'Foundational course covering IP addressing, routing and network models.',
  meta: 'Issued 2026',
  stack: ['Networking'],
  poster: '/media/portfolio/cert-network-basics.webp',
  video: null,
  url: 'https://www.credly.com/…',
  alt: 'Networking Basics certificate badge',
},
```

### Media files

Put images/videos in `public/media/portfolio/` and reference them with a root-relative path such as `/media/portfolio/file-name.webp`. Files in `public/` are copied to `dist/` unchanged.

- Posters are cropped into the card's media window by CSS. The current posters are 720×1280 (9:16) WebP files, 33–74 KB each, sitting in `public/media/portfolio/` — swap in whatever real frames you prefer.
- Previews are silent H.264 MP4 files played muted; the supplied ones are 480–540 px wide portrait videos running 49–119 seconds at 1.6–6.7 MB each. Keep new previews similarly web-friendly.

---

## 5. Home, About & media

### Home profile photo

`home.profile` points at two WebP files in `public/media/profile/` (`arya-profile.webp`, `arya-profile@2x.webp`). The front badge uses the full portrait without cropping; replace both files with the same names (or update `src`, `srcSet`, `sizes` and `alt` in `src/data/home.js`). The lanyard/card can be dragged with pointer or touch, and the card flip control reveals the supplied Ace of Spades King portrait on its reverse. Front-side badge copy and lanyard text are in `home.js` under `idCard`, `lanyard` and `ctas`.

### About fan cards

- `about.cards` must contain **exactly two** cards — the fan geometry and 5-second shuffle are built for two.
- Each card: `id` (`videography` / `cybersecurity`, also used for the CSS hook `fan-card--<id>`), `rank`, `suit` (`heart`, `spade`, `diamond`, `club`), `title`, `subtitle`, `image`, `alt`.
- Card images are 5:7 portrait WebP files in `public/media/about/` (`about-videography.webp`, `about-cybersecurity.webp`; currently 640×853, displayed at a 720×960 layout ratio). Keep the 5:7 ratio when replacing them.
- Both cards' captions sit in the left ~71 % of each card so the title and subtitle stay readable even when that card is behind the other. Keep `title` short (one or two words); longer titles wrap.
- The written blocks (`about.blocks`) are ordered **Videography, Cyber Security** on every screen size, appear below the cards on mobile, and use `icon: 'camera' | 'shield'`, `title`, `text`, `tagline`.

---

## 6. Sound effects

- Files: `public/audio/gear.mp3` and `public/audio/click.mp3`. Their URLs are listed in `src/data/site.js` → `sound`.
- Sounds are **off by default** and nothing plays on page load. The visitor enables them from the desktop navbar speaker button or the mobile gear overlay's "Sound off/on" button; the choice is stored in `localStorage` under `hey-arya:sound`.
- The first user click/tap creates the single `AudioContext` (browser autoplay policy) and preloads both files.
- Gear sound: one looping buffer source for the whole visit. While a gear rotation or drag is in progress its `playbackRate` is animated between ~0.55× and ~2.4× following angular speed, and the source fades out and stops as soon as rotation ends — instances never stack.
- Click sound: one short source, previous instance stopped first.
- All audio calls fail silently if Web Audio or an asset is unavailable.
- Replacing the sounds: overwrite the two files in `public/audio/` (keep the names, or update `site.sound`). Keep the gear clip loop-friendly (steady rhythm/texture) since it loops while the gear rotates.

---

## 7. Animations, motion & accessibility

- **GSAP only:** `src/animations/gsap.js` registers `useGSAP`, `ScrollTrigger` and `ScrollToPlugin`. All animation code runs inside `useGSAP(...)`/`gsap.context` with cleanup; no other animation library is used.
- **Reveals:** elements marked `data-reveal` (and optional `data-reveal-delay="0.12"` in seconds) start hidden, animate in when they reach 88 % of the viewport height, reset when they leave, and replay on re-entry. Elements already in view on load (including after a deep-link jump) reveal immediately. `useStaticReveals` lives in `src/animations/useStaticReveals.js`.
- **About shuffle:** every 5 s the back card arcs through a 1.05 s GSAP timeline to the front slot while the old front card slides underneath. The incoming card stays on top (`z-index: 4 → 3`) and the outgoing card drops to `z-index: 2` only on completion, so there is no z-flicker. Resize re-measures and resets the layout.
- **Scroll:** navbar, footer, hero CTAs and the gear `SELECT` use `scrollToSection` / `scrollToTop` (GSAP `ScrollToPlugin`, 0.95 s `power3.inOut`, `history.replaceState` to `#id`). Deep links (`/#portfolio`) are aligned after mount and once more after fonts load.
- **Reduced motion (`prefers-reduced-motion: reduce`):** static About fan (no shuffle), reveals are never hidden, scrolling jumps instantly, gear rotation snaps, CSS animations/transitions are reduced to 0.01 ms, custom cursor is disabled. Verified via media emulation.
- **Custom cursor:** only rendered when `(pointer: fine)` matches and reduced motion is off; it never blocks pointer events and the native cursor stays usable.
- **Keyboard & semantics:** skip link to `#main-content`; desktop navbar links are plain anchors; portfolio tabs implement `role="tablist"` with roving `tabindex` and Arrow/Home/End keys; horizontal collections are native scroll areas with labelled previous/next buttons that disable at the edges; the contact form has real `<label>`s, `aria-invalid`, `aria-describedby`, focuses the first invalid field on submit, and reports status through an always-mounted `role="status"` region; disabled "Link pending" CTAs are real disabled buttons.
- **Mobile gear menu:** opens as a `role="dialog"` `aria-modal="true"` overlay, sets focus to `SELECT` once it is visible, traps Tab/Shift+Tab among the real buttons, rotates the selection with the Arrow keys, closes on Escape/backdrop/close button, locks body scroll, and returns focus to the gear button. It announces the selected section and rotation hint through a polite live region; nothing relies on drag alone (tap options, `SELECT`, Enter/Space and keyboard arrows all work).
- **Focus visibility:** global `:focus-visible` outline (2 px ivory, 3 px offset).

---

## 8. Contact form & email delivery

The form lives in `src/sections/Contact.jsx`. Destination email: `site.email` (`heyaryaidn@gmail.com`).

### Fields & validation

- **Name** (min 2 characters), **Email address** (validated format), **Message** (min 10 characters).
- Errors appear after a field is touched/blurred or on submit, are linked with `aria-describedby`, and the first invalid field gets focus when the form is submitted.

### Two delivery modes

| `VITE_CONTACT_FORM_ENDPOINT` | Behaviour on valid submit |
|---|---|
| **Empty (default)** | The form opens the visitor's email app with `mailto:heyaryaidn@gmail.com?subject=…&body=…` (name, email and message pre-filled) and shows a status that says clearly **nothing has been sent yet** and that the email app is opening. Inputs stay filled; an "Open email app again" link is offered in the status. Note above the submit button explains this mode. |
| **Set** | The form POSTs JSON to the endpoint with `Accept: application/json` and `Content-Type: application/json`. Body: `{ "name": "...", "email": "...", "message": "...", "_subject": "Portfolio message from <name>" }`. While in flight the fields and button are disabled and the button reads **Sending…**. Only a `2xx` response produces the success message and clears the form. Any non-2xx status or network error shows a truthful error ("could not be sent … has not been delivered"), keeps every keystroke, re-enables the form, offers a direct `mailto:` link, and the visitor can retry. |

### Configuring an endpoint

1. Create a form backend that accepts a JSON `POST` and returns `2xx` on success. This works with form services that accept JSON (for example a Formspree form URL such as `https://formspree.io/f/yourFormId`) or your own serverless function / API route.
   - If the endpoint is on another origin, it must allow CORS (`Access-Control-Allow-Origin` for your site's origin, `POST`, `Content-Type`/`Accept` headers, and `OPTIONS` preflight).
2. Create `Files Code/.env.local` (already git-ignored) with:

   ```bash
   VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/yourFormId
   ```

3. Restart `npm run dev` (the value is read when Vite starts) or rebuild/redeploy for production. On Vercel/Netlify add the same variable in the project's environment settings.
4. The `.env.example` file documents the variable. **Never put secrets or private API keys in a `VITE_*` variable** — they are bundled into the public site. Use a public form ID / endpoint URL or proxy through your own backend.

> The endpoint was verified end-to-end against a local mock server: loading state, JSON payload, success on 2xx (form cleared), and error on 5xx (input preserved, retry enabled) all behave as described.

### Direct contact links

`src/data/contact.js` holds the five social channels with the owner-supplied URLs (do not shorten or rewrite the WhatsApp URL — its full percent-encoded `text=` parameter is intentional):

- WhatsApp — `https://wa.me/6288985105520?text=…`
- GitHub — `https://github.com/HeyAryaIDN/`
- Instagram — `https://www.instagram.com/@hey_arya.idn/`
- YouTube — `https://www.youtube.com/@HeyAryaIDN/`
- TikTok — `https://www.tiktok.com/@hey_arya.idn/`

All social links open in a new tab with `rel="noopener noreferrer"`; icons are inline SVGs in `src/components/Icons.jsx`.

---

## 9. Deployment (static hosting / Vercel)

The site is a single static page; any static host works.

- **Install:** `npm install`
- **Build:** `npm run build`
- **Output directory:** `dist`
- **Node:** 20.19+ or 22.12+
- **Vercel:** import the repository. If the repository root is the workspace root (the folder containing `Documents/` and `Files Code/`), set **Root Directory** to `Files Code`; the Vite preset then picks up `npm run build` and `dist` automatically. Add `VITE_CONTACT_FORM_ENDPOINT` under Project → Settings → Environment Variables when you have an endpoint.
- **Sub-paths:** media, audio and favicon are referenced from the site root (`/media/…`, `/audio/…`). Host the build at a domain root, or configure Vite's `base` and those paths if you must serve it from a sub-folder.
- **Navigation:** all section navigation uses hash fragments (`/#portfolio`), so no SPA rewrite rule is needed.

---

## 10. Owner checklist / known placeholders

| Item | Current state | Where to update |
|---|---|---|
| External URLs for the 5 videography projects | `url: null` → cards show a disabled **Link pending** button | `src/data/portfolio.js` |
| Certificates (both categories) | Empty lists → **Certificates coming soon** card | `src/data/portfolio.js` (+ posters in `public/media/portfolio/`) |
| Contact form delivery | No endpoint → truthful mailto fallback | `.env.local` / host env: `VITE_CONTACT_FORM_ENDPOINT` |
| Custom domain, canonical URL, social share image | Not set | `index.html` (`<link rel="canonical">`, `og:url`, `og:image`, `twitter:*`) once the domain exists |
| Sound assets | `gear.mp3` / `click.mp3` used as supplied; behaviour verified programmatically, not auditioned by ear | Replace files in `public/audio/` |

## 11. What has been verified

Checked in headless Chromium (CDP) against the running site, with zero console errors or failed requests (other than the intentional failure case against the mock endpoint):

- **Desktop 1440×900** — hero/lanyard/card layout, no horizontal overflow, reveal hide → play on scroll, About shuffle (front/back swap every 5 s, distinct rotations, caption legibility in both states), portfolio tabs (mouse + keyboard + roving focus), 5 project cards, disabled CTAs with `url: null`, hover preview play/reset, collection arrows + edge disabling + scroll-snap, Cyber Security panel with its real GitHub link (`target="_blank"` + `noopener noreferrer`), certificate empty states, contact direct email + 5 social URLs, validation focus/errors, mailto fallback truthfulness + preserved inputs, footer dynamic year, Back to Top, sound toggle persistence with a single lazily created `AudioContext`.
- **Tablet 820×1100** — gear trigger instead of navbar, layout of every section, no overflow, tab switching and arrow-key focus.
- **Mobile 390×844 (touch emulation)** — navbar hidden, gear overlay dialog: focus on `SELECT`, focus/scroll lock, tap option rotation (selected option lands at top), drag rotation + snapping, gear sound single source with playback-rate automation and stop after release, sound toggle creating audio only on gesture, `SELECT` navigating and restoring scroll, Escape/keyboard/backdrop close + focus return, portfolio tab taps, touch swipe on collection, tap preview toggle, contact fallback, About fan bounds/shuffle/caption legibility, no horizontal overflow. Also spot-checked at 360×780.
- **Reduced motion** — all reveal content visible immediately, static About fan, instant nav jump.
- **Deep link** `/#portfolio` — lands with the section top at the viewport top, active nav link = Portfolio, in-view reveals visible, below-fold reveals still hidden until entry, reveals reset and replay on re-entry.
- **Endpoint mode** — against a local mock server on a second dev instance: mode note changes, loading state (`aria-busy`, disabled fields, "Sending…"), JSON payload includes `name`, `email`, `message`, `_subject`, success only on 2xx with cleared form, error status on 5xx preserving input, retry succeeding.
- **Production build** — `npm run build` completes cleanly (output in `dist/`).

Not covered by automation: real screen-reader sessions, Safari/Firefox visual passes, real email-service delivery, and listening to the audio output by ear.
