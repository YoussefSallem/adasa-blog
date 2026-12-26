# Adasa (عدسة) — Photography Blog & Learning Platform

**[Live Demo ↗](https://adasa-blog-lovat.vercel.app/)**

**Adasa (عدسة)** is a modern, **fully responsive**, bilingual (Arabic/English) photography blog and educational platform built with **React**, **TypeScript**, **React Router**, **i18next**, and **React Bits**. Designed to adapt seamlessly across desktop, tablet, and mobile screens, this project showcases client-side routing, dynamic filtering, interactive UI animations, and full right-to-left (RTL) and left-to-right (LTR) localization.

---

## Screenshots

| Home Page (English LTR) | Arabic RTL Support |
| :---: | :---: |
| ![Home Page](docs/screenshots/home-ltr.png) | ![Arabic RTL View](docs/screenshots/home-rtl.png) |

| Blog Feed (Search, Filter & Grid/List View) | Blog Post Details |
| :---: | :---: |
| ![Blog Page](docs/screenshots/blog-rtl.png) | ![Blog Details Page](docs/screenshots/blog-details.png) |

---

## Key Features
* **Fully Responsive Design:** Mobile-first, adaptive layouts optimized for smartphones, tablets, and desktops across all pages, navigation menus, and article views.
* **Bilingual Support & RTL/LTR Layout (`i18n`):** Seamless language switching between **Arabic (RTL)** and **English (LTR)** using `i18next`, dynamically adjusting layout direction, typography, and directional UI icons.
* **Interactive Animations (`React Bits`):** Smooth, modern UI transitions and micro-interactions powered by the **React Bits** component library.
* **Client-Side Routing (`React Router`):** Multi-page navigation including:
  * **Home Page:** Curated hero section, featured photography articles, topic explorer, and newsletter call-to-action.
  * **Blog Page:** Interactive article discovery featuring real-time search, category filtering, responsive **Grid / List view toggle**, and **pagination** (6 posts per page).
  * **Blog Details Page:** Dynamic routing displaying full article content, author details, reading time, and related posts.
* **Local JSON Data Layer:** Consumes structured local JSON data simulating a REST API response without external backend dependencies.

---

## Tech Stack
* **Frontend:** React, TypeScript, Vite
* **Routing:** React Router
* **Internationalization:** i18next / react-i18next (Arabic RTL & English LTR)
* **Animations:** React Bits
* **Styling:** Tailwind CSS / daisyUI
* **Deployment:** Vercel

---

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com
cd adasa-blog
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```
