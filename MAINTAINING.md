# Maintaining the QuadFaultBench project page

- The site is static HTML, CSS, JavaScript, SVG, PNG and MP4. Open `docs/index.html` in a browser or serve the `docs/` directory locally. No build, simulator, GPU, or package installation is required.
- Keep GitHub Pages on its existing source and retain `docs/.nojekyll` and the current `noindex` setting. Use page-relative asset paths (for example, `static/img/figure.svg`) so the site works under `/QuadFaultBench/`.
- Keep the research descriptor, simulation scope, and release status in sync in `README.md` and `docs/index.html`. The shared teaser is `docs/assets/poster/E.jpg`. Add accessible alt text and a caption when replacing it.
- Once a figure is approved, add its asset locally with explicit dimensions and a caption. Use `loading="lazy"` below the fold. Reserve eager loading for the first-screen teaser. Give tables an explanatory caption and use scoped column or row headers.
- For an approved clip, provide a poster, an accessible title or description and accessible playback controls, and use `preload="metadata"` and `playsinline`. Supply captions where needed. Prefer local files, no autoplay, and no third-party embeds.
- Add paper metadata, named credits, and citation only when confirmed and cleared for release. Keep the introductory page complete on its own until then. Add new sections and their navigation links together; leave empty sections out of the public HTML rather than hiding them.
- Preserve the existing package destination folders and placeholders until reviewed release files are ready. Do not add private material to a commit even temporarily. Before any release, review tracked files, comments, media metadata, generated output, and the full set of commits to be sent.
