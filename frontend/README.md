# Frontend

See the [repository README](../README.md) for setup, production builds, and
GitHub Pages deployment.

- External references live in `src/data/references.js`. Use ISO dates only
  when a source establishes them. Use `videoIds` for YouTube associations and
  `bookId` for academic references to books. The homepage uses the
  `featured` flag.
- Shared homepage, book, and timeline content lives in
  `src/data/editorial.js`. Video topics and optional notes live in
  `src/data/documentaries.js`. The article collection uses `youtubeUrl` to
  associate posts with videos.
- Standard pages are built at their existing routes and their Spanish
  equivalents under `/es/`. Video URLs and both versions of translated
  articles keep their existing paths. Add bilingual UI copy through
  `src/i18n/translations.js` or the relevant content dataset.
- Project images in `public/projects` come from the Kukeon and sbsh
  repositories. The sbsh image is a still from the Terraform demo linked
  on the Projects page.

- Research records and localized thesis summaries live in `src/data/research.js`.
  Run `yarn test` after `yarn build` to check generated academic and social metadata.
