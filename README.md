# Pardazeh Journal

Official website of **Pardazeh**, the Computer Engineering Faculty publication at Shahrood University of Technology.

## Features

- Responsive Persian (RTL) interface
- Dark and light themes with saved preference
- Interactive archive for published issues
- Faculty-themed hero section
- Telegram channel links

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
public/
  covers/
  images/
src/
  App.jsx
  main.jsx
  style.css
index.html
package.json
```

## Deployment

The Vite configuration uses the `/pardazeh/` base path for the GitHub Pages project site.

## Content updates

- Update issue information and links in `src/App.jsx`.
- Replace publication covers in `public/covers/`.
- Replace site images in `public/images/`.
