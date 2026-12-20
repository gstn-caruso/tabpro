# Maintaining the [tabpro manual](https://gstn-caruso.github.io/tabpro/)

Use Node.js 24. From this directory, run `npm ci` and `npm run dev`.
Open the printed URL under `/tabpro/`. The site has its own dependencies and
lockfile. Keep the Vite override until VitePress includes a patched Vite release.

1. Document each new feature in the same pull request as the feature. Include a
   short task, example and expected result. Verify menu names against both
   `menus*.properties` files and keys against `Commands.java` and `KeyboardEditing.java`.
2. Update `docs/<topic>.md` and `docs/es/<topic>.md` together. For a new chapter,
   use the same filename and add the slug and both labels to `chapters` in
   `docs/.vitepress/config.mts`. Use relative links such as `[Mixer](./mixer)`.
3. Put real app captures in `docs/public/screenshots/`. Reference them as
   `![Track controls](/screenshots/mix-table.png)` with localized alt text.
   Refresh copies from the repository's `docs/screenshots/` when the UI changes.
4. Run `npm run build` and `npm run preview`. Check search, the language switch,
   light and dark themes, and narrow screens in both languages.

The User manual workflow checks pull requests touching the site or workflow.
After merge to main it publishes the built site to GitHub Pages. Check the
deployment URL and its `es/` page. To retry publication, run User manual
manually on main. The repository Pages source must be GitHub Actions.
