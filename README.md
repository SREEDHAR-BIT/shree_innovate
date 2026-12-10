# Shree Innovate

A responsive, multi-page React and TypeScript website for Shree Innovate, built with Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Site structure

- `/` — home, services overview, selected project concepts and work process
- `/about` — company introduction and values
- `/services` — service details
- `/projects` — filterable project gallery
- `/process` — four-step project process
- `/contact` — inquiry form and contact information

## Updating the portfolio and brand

Service and representative project content lives in `src/data.ts`. Replace the project examples and their placeholder image URLs with approved project information and optimized images before launch. The logo mark and palette are defined in `src/components.tsx`, `src/index.css` and `public/favicon.svg`.

## Contact setup

The inquiry form validates its fields and opens a prefilled email in the visitor’s email app; it does not store or submit data to a backend. Connect a secure form endpoint before presenting it as an online submission service. Update the placeholder phone number and website in `src/pages.tsx` and `src/components.tsx`. Update the WhatsApp number in `src/components.tsx`. Social links currently point to the respective platform homepages and should be replaced with company profiles.

No office address was provided, so a map is not embedded.
