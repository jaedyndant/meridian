# MERIDIAN

Website for MERIDIAN, a deep ocean research institute based in Bergen, Norway. The homepage is built as a descent: as you scroll, the background darkens, a depth counter runs from 0 to 4,500 m, and different sea creatures fade in and out at their own depths.

It is a client-side React app with no backend. All copy and data live in the page and component files, and photos load from Unsplash.

## Pages

| Route | Page | Contents |
| --- | --- | --- |
| `/` | Home | Scroll descent, featured expeditions, key figures |
| `/expeditions` | Expeditions | Horizontally scrolling expedition cards and a timeline |
| `/research` | Research | Four research areas and selected publications |
| `/vessel` | Vessel | Specifications of the RV Meridian |
| `/contact` | Contact | Contact details and an enquiry form (front end only, it does not send anything yet) |

Routes are defined in `src/App.jsx`.

## Stack

- [React 19](https://react.dev) with [React Router](https://reactrouter.com) for the pages
- [GSAP](https://gsap.com) and ScrollTrigger for scroll-driven animation: parallax, pinning and reveals
- [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling, driven by the GSAP ticker
- [Framer Motion](https://motion.dev) for page transitions
- [Vite](https://vite.dev) for development and builds, [ESLint](https://eslint.org) for linting
- Plain CSS in `src/App.css`

Smooth scrolling and the scroll animations are turned off when the visitor has `prefers-reduced-motion` enabled.

## Development

Requires Node.js 20.19+, 22.13+ or 24+.

```sh
git clone https://github.com/jaedyndant/meridian.git
cd meridian
npm ci
npm run dev
```

The dev server prints its URL, by default <http://localhost:5173/meridian/>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Base path

The site is served from `/meridian/`, not from the domain root. The path is set in two places that have to match:

- `base: '/meridian/'` in `vite.config.js`, used for asset URLs
- `basename="/meridian"` on `BrowserRouter` in `src/main.jsx`, used for routes

To host the site at a different path, change both. Routing happens in the browser, so the host also has to return `index.html` for unknown paths under `/meridian/`. Otherwise, opening a page such as `/meridian/research` directly gives a 404.
