# Hey Arya — Personal Portfolio Website

A luxury, playing-card inspired personal portfolio for **Arya** — videographer & video editor and cybersecurity enthusiast. It is a single-page React application with four sections (**Home, About, Portfolio, Contact**) plus a footer, built to the brief in [`Documents/PRD.md`](Documents/PRD.md) and the visual language in [`Documents/DESIGN.md`](Documents/DESIGN.md).

## Repository layout

| Path | What it is |
|---|---|
| `Files Code/` | The website — React 19 + Vite 8 + GSAP 3, plain CSS. **All application code lives here.** |
| `Files Code/README.md` | Full documentation: content editing, adding projects & certificates, form endpoint setup, deployment. |
| `Documents/` | Product requirements (`PRD.md`) and design specification (`DESIGN.md`). |
| `Reference Visual/` | Visual references supplied for the design. Source material — left untouched. |
| `Sound Effect/` | Audio files supplied for the gear and click sounds. Source material — left untouched. |
| `Files Code/public/audio/` | Web-ready copies of the sound effects loaded by the site. |

## Run it locally

Requires **Node.js 20.19+ or 22.12+** (Vite 8 requirement).

```powershell
cd "Files Code"
npm install        # first time only
npm run dev        # http://localhost:5173
npm run build      # production build -> "Files Code/dist"
npm run preview    # serve the production build locally
```

## What is in the site

- **Desktop navbar (≥ 900px):** floating translucent bar with Home / About / Portfolio / Contact, a suit-marked active indicator that follows the section in view, and a sound toggle (off by default).
- **Mobile & tablet gear menu (< 900px):** the navbar is replaced by a gear button. It opens a frosted overlay with four upright label bubbles orbiting a central `SELECT` button; the selected option sits at the top with a crimson bubble background while the other three keep dark pill backgrounds. Rotate by drag, tap, or keyboard, then press `SELECT` to go. Escape, backdrop click, or the close button dismisses it and returns focus to the gear button.
- **Home:** eyebrow, `Hey Arya` heading, role line, intro covering videography + cybersecurity, `View Portfolio` and `Contact Me` CTAs, and an interactive `HEY ARYA` lanyard holding a two-sided playing-card ID badge with the profile photo and supplied Ace of Spades King portrait on the reverse.
- **About:** two fan-arranged image cards (A♥ Videography, K♥ Cyber Security) that physically shuffle front/back every five seconds without flicker, beside the two written blocks (Videography, Cyber Security). Mobile order is cards → Videography → Cyber Security.
- **Portfolio:** `Videography` / `Cyber Security` selector, then the same layout per category — intro, focus/learning stack, **Projects** and **Certificates** horizontal collections with arrow controls, scroll-snap and touch scrolling. Hovering (mouse) or tapping the play control plays a muted looping preview. `View Detail` opens the configured external URL in a new tab, or shows a clearly non-interactive "Link pending" state when no URL has been supplied.
- **Contact:** heading and invitation copy, direct email link, the five supplied social channels with their exact URLs, and a validated Name / Email / Message form. With no delivery service configured, submitting truthfully opens the visitor's email app pre-filled for `heyaryaidn@gmail.com` and says so; with `VITE_CONTACT_FORM_ENDPOINT` set, the form POSTs JSON and only reports success on a confirmed 2xx response.
- **Footer:** brand, tagline, suit row, section shortcuts, social links, dynamic copyright year, `Back to Top`, and a restrained king / card-back motif.
- **Sound effects:** optional gear rotation sound (pitch and speed follow rotation speed, single source, never overlapping) and a click sound. Nothing plays until the visitor turns sound on; the preference is remembered in `localStorage`.

## Still needed from the owner

1. **Project links** — the five videography projects currently have `url: null` (they show "Link pending"). Add the real external URLs in `Files Code/src/data/portfolio.js`.
2. **Certificates** — no certificates have been supplied yet, so the Certificates collections show an honest empty state. Add entries (and poster/preview assets) to `certificates` in `portfolio.js`.
3. **Contact form delivery** — no form service is connected yet, so the form uses the mailto fallback. Create an endpoint that accepts a JSON POST (for example a Formspree form or your own serverless function) and set `VITE_CONTACT_FORM_ENDPOINT` in `Files Code/.env.local` (and in your host's environment settings).
4. **Custom domain / social image (optional)** — `index.html` has title, description and basic Open Graph tags; add a canonical URL, `og:url`, `og:image` and `twitter:*` tags once the final domain and share image exist.
5. **Sound check by ear** — `gear.mp3` and `click.mp3` were integrated as supplied and verified at the Web Audio API level (single gear source, playback-rate automation, stop on release), but they could not be auditioned by the person who wired them up. Give them a listen and swap the files in `Files Code/public/audio/` if you want a different character.

## Documentation

Everything about editing copy, swapping media, adding portfolio items, configuring the contact endpoint, accessibility/behaviour notes and deployment lives in [`Files Code/README.md`](Files Code/README.md).
