# IT110 Developer E-Portfolio

A minimalist, responsive developer portfolio built with **Nuxt 3**, **Vue 3**, and **TypeScript**.

## Features

- Responsive layout for mobile, tablet, and desktop screens
- Light and dark themes with saved user preference
- Fixed navigation with smooth scrolling
- Circular profile image
- About, combined skills/certificates, projects, and contact sections
- Responsive certificate gallery using local image assets
- Portfolio content sourced from local TypeScript data
- Optional PHP API support for dynamic portfolio data

## Sections

- **Home** - Introduction, profile image, and navigation actions
- **About** - Education, focus, and availability
- **Skills** - Languages, frontend, backend, and tools
- **Skills & Certificates** - Technical stack and three certificate cards
- **Projects** - Pangisda, Campus Bike Rental, and portfolio project details
- **Contact** - Email, Facebook, GitHub, and LinkedIn

## Project Structure

```text
portfoliofinalproj/
├── api/
│   ├── data/portfolio.json
│   └── portfolio.php
├── assets/css/main.css
├── components/
├── composables/
├── data/portfolio.ts
├── public/images/
├── app.vue
├── nuxt.config.ts
└── package.json
```

## Local Setup

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```powershell
npm run build
```

Preview the production build:

```powershell
npm run preview
```

## Content Updates

Update the main portfolio content in [data/portfolio.ts](data/portfolio.ts).

Certificate images are stored in [public/images](public/images):

- `cert1.jpg`
- `cert2.jpg`
- `cert3.jpg`

The optional PHP endpoint is available at [api/portfolio.php](api/portfolio.php) and reads from [api/data/portfolio.json](api/data/portfolio.json). The application uses local data by default, so PHP is not required to run the portfolio.

## Technologies

- Nuxt 3
- Vue 3
- TypeScript
- CSS
- PHP API option
