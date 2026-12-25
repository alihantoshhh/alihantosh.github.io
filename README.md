# My personal website

Portfolio site built with Astro, React, and SCSS. Light and dark themes, English and Chinese (`?lang=zh`).
Based on the MIT-licensed source of https://github.com/stevenf7/stevenf7.github.io (all personal content removed).

## 1. Put in your own content
1. **Text**: edit `src/data.js`. Every `en:` / `zh:` pair is one piece of text. Search for "Your Name" and the other placeholders.
2. **Photos, videos, logos**: replace the files in `src/images/` keeping the **same file names** (or edit the imports at the top of `src/data.js` and `src/media.js`).
   - `SelfPhoto4.jpg`: social preview image. `headerphoto2.webp`: hero photo. `GoosePhoto.jpg`: favicon.
   - `resume.pdf`: your resume.
   - `nvidia/`, `publications/`, `ProjectPhotos/`, `workPhotos/`: demo videos and project images.
   - `company/`, `school/`: logos and photos.
3. **Site address**: replace `YOUR-USERNAME` in `astro.config.mjs`, `public/robots.txt`, `src/layouts/BaseLayout.astro`, and `package.json`.
4. **Footer/header links**: LinkedIn links are in `src/components/Header.astro` and `src/components/Footer.astro`. Social icons are in `src/data.js` (`social`).
5. The placeholder videos and images are tiny stand-ins. Replace every one before publishing.

## 2. Run locally
Requires Node.js 22 or newer.
```
npm install
npm run dev        # http://localhost:4321
npm test           # content checks
npm run build      # output goes to dist/
```

## 3. Publish on GitHub Pages
1. Create a public repo named `YOUR-USERNAME.github.io`.
2. Push this project to its **`production`** branch (`git branch -M production`).
3. Repo Settings > Pages > Source: **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and deploys the site on every push to `production`.

Tip: if you rename the branch, change `production` in `.github/workflows/deploy.yml` too.

## Notes
- Some file and component names still say "nvidia" or a company name (for example `NVIDIA.jsx`, `Tesla.webp`). They are just names. The files now contain placeholders, and you can rename them if you update the imports.
- Skill and social icons (`src/images/skillsIcon`, `contactIcon`, `backgroundIcons`) belong to their owners. Swap any you don't want.
