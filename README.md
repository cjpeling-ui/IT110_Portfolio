# IT110 Developer E-Portfolio (Nuxt 3 + PHP)

A minimalist, responsive, and accessible personal portfolio built with **Nuxt 3** and a **PHP 8** dynamic content backend, aligned with the Caraga State University IT110 Web Systems and Technologies documentation template.

## Features

- **Minimalist & Responsive**: Adapts cleanly from `360px` mobile screens to `1920px` desktops with zero horizontal scrolling.
- **Light & Dark Mode**: Accessible contrast (`>= 4.5:1`) with `localStorage` persistence and system preference detection.
- **Sections Included**: Home (Hero), About, Skills, Projects Gallery, Contact, and Footer.
- **PHP 8 Dynamic Content API**: `api/portfolio.php` serves profile, about, skills, and projects from `api/data/portfolio.json`, with server-side project filtering by technology tag (`?tag=`) and search query (`?q=`).
- **Easy to Customize**: Update your name, bio, skills, projects, and links in `api/data/portfolio.json` (and `data/portfolio.ts` for offline fallback).

## Project Structure

```text
portfoliofinalproj/
├── api/
│   ├── data/portfolio.json       # Dynamic portfolio data store
│   └── portfolio.php             # PHP 8 dynamic portfolio API endpoint
├── assets/css/main.css           # Design system variables & responsive styles
├── components/                   # Modular Vue/Nuxt components
├── composables/useTheme.ts       # Light/Dark mode state & persistence
├── data/portfolio.ts             # Centralized portfolio content
├── docs/Technical_Documentation.md # IT110 documentation template draft
├── public/images/                # Profile & project SVG illustrations
├── app.vue                       # Main page layout
└── nuxt.config.ts                # Nuxt 3 config & PHP dev proxy
```

## Running Locally

### 1. Start the PHP backend server
Using XAMPP PHP (or any PHP 8+ CLI):
```powershell
C:\xampp\php\php.exe -S 127.0.0.1:8000
```

### 2. Install dependencies and start Nuxt
```powershell
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Portfolio data and project filtering requests will be proxied to `http://127.0.0.1:8000/api/portfolio.php`.
