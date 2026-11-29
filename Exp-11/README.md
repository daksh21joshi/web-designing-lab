# Experiment 11: Website Optimization

**Aim:** Optimize an existing website using caching, CSS/JS minification and lazy loading of images.

## Demonstrated in this folder
- Images use `loading="lazy"`.
- Images have explicit width and height to reduce layout shifts.
- CSS is kept in a separate file and written compactly.
- The page explains minification and browser caching.

## Caching and minification
GitHub Pages is a static host and does not let this project set arbitrary server response headers. In a production host, configure cache-control headers for static files and use a build tool such as esbuild or a minifier to generate compressed CSS/JS files. Do not cache HTML for a long time when frequent updates are expected.
