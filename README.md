# Personal Website

Source for [jaxsongauthier.com](https://www.jaxsongauthier.com), my personal portfolio. It shows my experience as a timeline and goes deeper on my projects and research.

## Pages

- **Home (`/`)**: a timeline of key events, most recent first.
- **Projects (`/projects`)**: project and research cards with media, technologies used, and links.

Both pages end with a contact footer linking to GitHub, LinkedIn, email, and my resume (`public/JaxsonGauthierResume.pdf`).

## Stack

React 18 + TypeScript, built with Vite, styled with Tailwind CSS, animated with Framer Motion. Routing uses React Router; `vercel.json` rewrites every path to `index.html` so client-side routes work on refresh.

## Project layout

```
src/
  App.tsx                 Header, navigation, and routes
  components/
    Home.tsx              Timeline data and page
    TimelineItem.tsx      A single timeline entry
    Projects.tsx          Project data and cards
    FooterBar.tsx         Contact footer
  assets/                 Images and videos
public/                   Resume PDF, OG image, robots.txt, sitemap.xml
```

To add a timeline entry or project, add an object to the array at the top of `Home.tsx` or `Projects.tsx`.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-check and build to dist/
npm run lint
```
