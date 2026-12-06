# Kateryna Savchenko — Portfolio

A one-page portfolio built with plain HTML, CSS and JavaScript. No build step, no dependencies.

```
index.html      markup and content
style.css       design tokens, layout, responsive rules
script.js       navigation, scroll reveals, project cursor
assets/
  favicon.svg
  portrait.jpg
  projects/     project covers (VOYNOV, Localize, The Pilates Class)
```

## Replace placeholders

- **Portrait:** the hero uses `assets/portrait.jpg`. To change it, replace that file
  (a vertical photo; the frame crops to 4:5, focus point set by `object-position` in `style.css`).
- **Projects:** put real screenshots in `assets/projects/` with the same aspect ratio
  (4:3, 4:5, 16:9), then update `src`, `alt`, title, category and `href` in the Projects section.
- **Social preview:** after publishing, add an `og:image` with an absolute URL in `<head>`.

## Publish on GitHub Pages

1. Push these files to a repository (for a personal site, name it `your-username.github.io`).
2. Go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`.
3. The site goes live at `https://your-username.github.io/` within a minute or two.
