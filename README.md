# rely.studio

[Live portfolio](https://rely-s.github.io/PORTOFOLIO/)

GitHub Actions builds and publishes the site on every push to `main`. Check deployment status or run the [Pages workflow](https://github.com/rely-s/PORTOFOLIO/actions/workflows/pages.yml) manually from `main`. Keep the Pages publishing source set to GitHub Actions.

To regenerate the static files locally in PowerShell, set `$env:GITHUB_PAGES='true'`, run `npm run build`, then `node pages-export.cjs`. Clear the variable with `Remove-Item Env:GITHUB_PAGES` before local development.

Run `npm ci` and `npm run dev` from the project directory. The app uses local font packages and static content in `app/data.ts`. No environment variables or external services are required.

## Review

Run `npm run lint`, `npm run build` and `npm run typecheck`. Start the build with `npm run start -- -p 3137 -H 127.0.0.1`. In another terminal run `node review.cjs` with Microsoft Edge installed. Review console output and screenshots in qa/. The script checks route responses, width and heading count, runs desktop axe checks, and exercises menu, filters, empty state and project links.

## Content and images

Project summaries draw on the supplied brief and the public README files linked from each project. Confirm individual responsibilities, team credits, publication clearance, status, dates, results and lessons before adding them. The traffic and forecasting entries are short previews. Add approved screenshots or field photos via cover and alt. Confirm the professional contact address, CV, LinkedIn, education dates and experience timeline before publication.

The two SVG plates are editorial illustrations of district boundaries from [Rely's GIS project](https://github.com/rely-s/GIS-KEBENCANAAN-SUMBAR-MOBILE/blob/HEAD/frontend/public/data/sumbar_kecamatan.geojson). The mesh is illustrative. Colors do not encode hazard levels. To regenerate, save the linked GeoJSON as map.json in this folder and run `node atlas.cjs`. The site only serves the generated SVGs.
