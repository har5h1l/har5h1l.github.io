# Site status

## December 18, 2026

- [Publications](../src/data/publications.js): the empathy modelling paper is now a journal article (J. R. Soc. Interface 23 (245), 20260208) with a DOI link, and keeps the arXiv link. Authors follow the journal citation.
- `npm run build` passes. `Home.test.jsx` fails before and after this change (expects 4 list items, gets 5). Desktop and mobile wrapping not visually checked.

## December 4, 2026

- [Publications](../src/pages/Publications.jsx) now lists *Learning by Explaining: Social Inference and Learning in Active Inference* as a 2026 preprint, with the GitHub repository as its citation link.
- Checked the new citation in the Publications page; its long title wraps cleanly in the current narrow browser view.
- [Research](../src/pages/Research.jsx) now uses the full title *Learning by Explaining: Social Inference and Learning in Active Inference* for the Social Learning entry, with an abstract-based description of its theory-of-mind framework, structural synchrony, and manuscript/repository links.
- [Updates](../src/pages/Updates.jsx) includes a December 2026 item announcing the first preprint draft, describing the framework and its evaluation across two foraging tasks, with manuscript and repository links.
- Checked the Research and Updates pages at 1280 px and 480 px. The long project title and copy wrap cleanly, with no horizontal overflow.
- **Publishing:** Changes are local and have not been published. Next step: commit and push to `main` when ready.

## November 29, 2026

- [Homepage](../src/pages/Home.jsx) uses Harshil’s research introduction and updated Beyond the Lab paragraph, with links to R.I.S.E. Tennis and SkillSprout. The portrait has a slight zoom and crops primarily at the bottom. GitHub, LinkedIn, Substack, Medium, and email sit under the portrait.
- [Research](../src/pages/Research.jsx) opens with the research overview and groups work under Robotics, Multi-Agent Systems, Thermodynamic Computing, and Biomedical AI. The expandable entries use project names, show collaborator names, and include a single VAMAI project website link.
- [Publications](../src/pages/Publications.jsx) groups citations under Papers, Presentations, and Science Fairs. It includes the *npj Digital Medicine* Comment, the two November 2026 symposium talks, the corrected October 17, 2025 IWAI citation, and the official ISEF abstract for DroneSuite.
- [Updates](../src/pages/Updates.jsx) groups research news by year. Its four most recent highlights also appear on the homepage. Symposium talk titles link directly to their citations and recordings.
- [Typography](../src/index.css) uses Newsreader for major headings after a local comparison with Source Serif 4, EB Garamond, and Baskerville. Main titles use weight 500. Body text and timeline entry titles use Inter. The same typography applies in the warm light and charcoal themes. The [favicon](../public/harshil-favicon.png) is upright.
- Checked all four pages at 1280 px and 480 px, with no horizontal overflow. Verified the theme toggle, keyboard expansion of VAMAI, and navigation to a symposium citation from Updates. All 12 tests passed, the production build succeeded, and lint reported seven existing warnings and zero errors.
- **Publishing:** The changes are in the local checkout. GitHub rejected the connected account’s write request, and the local shell could not resolve the GitHub host. Commit the site files and push to `main` from a GitHub session with repository write access. [GitHub Pages workflow](https://github.com/har5h1l/har5h1l.github.io/actions/workflows/deploy.yml).
