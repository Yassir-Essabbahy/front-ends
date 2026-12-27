# Studio portfolio QA

Reviewed the packaged pages under `dist/templates/` against [the briefs](../DESIGN.md) on 27 December 2026. Used T3 Preview and Chromium with keyboard and emulated touch. Scores are editorial judgments out of 10. Each row links to first-screen captures at 1440×900, 768×1024 and 360×800.

| Portfolio | Visual quality | Originality | Functionality | Responsiveness | Screenshots |
| --- | ---: | ---: | ---: | ---: | --- |
| Gaming | 9 | 10 | 9 | 9 | [Desktop](qa/gaming-1440.png) · [Tablet](qa/gaming-768.png) · [Mobile](qa/gaming-360.png) |
| 3D | 9 | 9 | 9 | 9 | [Desktop](qa/3d-1440.png) · [Tablet](qa/3d-768.png) · [Mobile](qa/3d-360.png) |
| Design | 9 | 9 | 9 | 9 | [Desktop](qa/design-1440.png) · [Tablet](qa/design-768.png) · [Mobile](qa/design-360.png) |
| Writer | 9 | 9 | 9 | 9 | [Desktop](qa/writer-1440.png) · [Tablet](qa/writer-768.png) · [Mobile](qa/writer-360.png) |

## Browser checks

- No page-level horizontal overflow across the 12 captures or at 1080×648. All four CVs fit at 360px. Chromium printed nonempty A4 pages for Gaming (2), 3D (2), Design (1) and Writer (3).
- Checked visible skip-link focus, mobile menu dismissal and focus return, contact scrolling, fragment targets, sample mail links, CV navigation, image loading and alt attributes. Opened each portfolio directly from disk. No external requests or uncaught script errors observed. Simultaneous reloads occasionally hit local server connection refusals. Staggered final runs loaded cleanly.
- Emulated reduced motion. All pages used native instant scrolling and Frostline started paused. No physical-device, screen-reader or cross-browser testing. No emails sent.

## Findings and retests

- **Gaming.** The fjord doubles as a live demo. Tested demo pause, play, keyboard pause, touch jump, exit and Ironwake selection. Verified fixes for Escape on the menu, hidden title buttons receiving focus during play, and the wide CV table. Focus now moves to the canvas and returns to Play on exit. At 360px the title and controls leave the middle of the scene clear. Tapping Play focused the canvas.
- **3D.** The vermilion speaker anchors the show. All four passes changed the image, spin advanced frames and Escape returned focus from the enlarged plate. The revised mobile label row clears the speaker. At 360×800 all four passes and the rotation controls fit on the first screen. Spin responded to touch. Wireframe wraps onto a separate line.
- **Design.** The poster, ticket and record sleeve establish one identity at different scales. Tested both comparison presets, Digital UI filtering, sheet view and keyboard dismissal of a project specification. The availability placeholder was replaced. Consider a larger mobile detail crop for the poster lettering.
- **Writer.** The headline, drop cap and contents column establish the weekend-section brief. Tested reader navigation, focus return, split and clean views, sandbox loading and required-field validation. Verified the menu Escape fix. At 360×800 the reading link now sits above the excerpt, 518px from the top. A tap opened the essay and focused the close button.

## Final integration check

After the independent review, the 3D pass selector was balanced into two rows on narrow phones. The [360px retest](qa/3d-360-final.png) shows the rotation controls inside the 800px viewport. The original score is unchanged. Gallery checks covered all nine preview routes and archive responses, saving and removing a favorite, empty results, layout switching and keyboard input inside the game. The writer CV link opened the requested full essay and both design study links resolved. The build compared all archived files against their sources.
