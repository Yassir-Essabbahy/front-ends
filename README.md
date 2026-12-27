# ThePortfolio.cv

Open [index.html](index.html) in a modern browser. Select an image for a working preview. Use the gallery arrows to compare the current selection, Back to return, the heart to shortlist, or the download icon to get a standalone ZIP. Saved choices stay in this browser when local storage is available. For the most reliable persistence, serve the folder over HTTP.

## Personalize a studio portfolio

1. Choose a folder below or extract the corresponding ZIP. Work on a copy.
2. Edit its content.js (js/content.js in the game developer template) in a text editor, using the examples as a guide. Keep quotes, commas and brackets intact. Replace all sample names, email addresses, project descriptions, credits, CV entries and artwork. Check the HTML title, metadata and image descriptions as well.
3. Follow the template README for specialty controls. Preview on a phone and a laptop, check the CV and email link, then upload just the contents of that portfolio folder to a static host. The gallery and Python are optional for a single client site.
4. Only remove the fictional sample disclosure when real approved content is in place. Confirm publication permission for every image, font, project and client reference. Retain license files.

| Studio example | Personalization guide | Download |
| --- | --- | --- |
| [Game developer](templates/gaming/index.html) | [Gameplay and projects](templates/gaming/README.md) | [ZIP](downloads/gaming.zip) |
| [3D artist](templates/3d/index.html) | [Renders and studies](templates/3d/README.md) | [ZIP](downloads/3d.zip) |
| [UI and graphic designer](templates/design/index.html) | [Case studies](templates/design/README.md) | [ZIP](downloads/design.zip) |
| [Writer and copywriter](templates/writer/index.html) | [Stories and copy](templates/writer/README.md) | [ZIP](downloads/writer.zip) |

Five simpler starter designs are included in templates/mira, north, flux, forma and muse. Edit their index.html, style.css and three local JPGs directly. Their README.txt files include the Unsplash source URLs. All people and portfolios are examples. The gallery uses Public Sans under the [OFL](gallery/OFL.txt).

## Build and publish the collection

Use Python 3.10+ from the repository root. No third-party Python packages are required.

    python scripts/package.py
    python -m http.server 4173 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:4173/ and publish the contents of dist to a static host. The build regenerates downloads, verifies archive contents against their sources and replaces the generated dist directory. Keep edits in templates and gallery. Research screenshots and internal notes are excluded from the build.

To add another design, copy a template into a new lowercase folder under templates, edit the profile and add a matching entry to the studio or starters array in gallery/app.js. Save a 1080 Ã— 648 browser capture as gallery/previews/your-id.webp. Use the same ID for the folder and catalog. Rebuild and test the new ZIP. The gallery only loads the full site when a visitor opens it.

## Project notes

Read the [research](docs/research.md) and [design decisions](DESIGN.md). Reference screenshots document research and are excluded from template downloads. Design skills are local development aids. To reinstall, run the following from the project root.

    npx skills add Leonxlnx/taste-skill --skill design-taste-frontend -a codex -y
    npx impeccable install --providers=codex --project -y

## Verification and client handoff

- [Independent browser QA and screenshots](docs/qa.md) and [recruiter assessment with initial and revised scores](docs/recruiter.md).
- Gaming uses profile and game settings in js/content.js. Update the scene controls in js/game.js only when changing gameplay.
- 3D uses persona, heroPiece, materialsBoard, secondaryPieces and pipeline. Keep the angle sequence consistent across all four passes. Check captions and the static fallback in index.html after changing a model.
- Design uses profile, project data and cv in content.js. Education stays hidden until entries are supplied. Keep section IDs consistent with the CV study links.
- Writer computes reading time from the sample body. Keep sample IDs stable for links from the CV. Update websiteDisplay and email in profile.
- Print CVs from the final hosted URLs to preserve relative links in PDFs. Check links on another device before sending. Contact actions launch the visitor’s email application or copy a draft. No form submissions are stored.
