# Portfolio v3 · Audit of the supplied v2 archive

## What changed

The v2 archive passed an integrity check. Its source tree matched the working copy used for this revision. The following findings are from reading that code, reviewing the mockups and checking the rendered pages. The list covers the scope examined, including design, content, interactions and release checks.

| Area | Finding in v2 | Resolution |
| --- | --- | --- |
| Artwork | CSS perspective on rectangles gave every screen the same flat treatment | Modeled nine studio scenes with physical thickness, bevels, lenses, materials, lights and shadows in Blender |
| Interaction | A prerecorded zoom was the only way to see an interface move | Each case has a browser-rendered 3D model with drag, keyboard and button controls |
| Loading | Large videos were needed to see a modest change in angle | The initial view uses WebP. Three.js and the modeled scene load after an explicit request |
| Compatibility | No dedicated path for a device without 3D support | Keep the studio render visible and report an unavailable viewer without interrupting reading |
| Identity | A radial mark looked close to the reference studio’s symbol | Custom joined VK mark in the header, intro, biography and favicon |
| Navigation | Text links had limited active state feedback | Original line icons and active accent, including Work on project pages |
| Home | The feature imagery showed mood scenes with little product context | The featured carousel now shows actual 3D renders of interface concepts |
| Hierarchy | The home introduction repeated the CV without showing the connection between frontend and backend | A featured attendance story follows one action from the phone to a monthly record |
| About | The page read like a list of job titles and tools | A visual opening and three linked examples explain the working method before the career history |
| Discovery | Eight projects had no grouping | Seven filter options including All, result count and nine cards with a question or editorial hook |
| Detail | The same two paragraphs and a looping video were the entire case | A role summary, brief, contribution, three-step walkthrough, learning and next project link for each study |
| Scanning | Readers had to infer personal scope from the description | Separate role and project fields sit above the visual |
| Sources | Company-level and personal work could be conflated | Public summaries are used for context. First-person claims are based on the resume and supplied notes |
| Concept fidelity | Old screens had no visible explanation of their origin | Concept labels appear on the studio render and the enlarged interface |
| Nonprofit work | SankalpSetu had an About mention but no project page | Added a design reflection on its public programme directory |
| Project name | FastResponce differed from the agency spelling | FastResponse has a corrected slug with a redirect preserving earlier links |
| External links | The supplied MealEats preview could not be confirmed during review | Removed its unverified outbound link. The development work remains documented |
| Search | No site URL inventory or crawler instructions | Sitemap and robots routes now use the configured production origin |
| Broken links | Framework default missing-page experience | A branded 404 links directly to Work |
| Mobile | The first revised portrait composition cut into the device and the first desktop title overlapped product text | Responsive art direction separates text and device and adjusts the crop for portrait screens |
| Testing | Old checks assumed eight MP4 files and skipped category changes and WebGL | Added checks for nine studies, screens, filters, interaction and unavailable WebGL |

## Research and attribution

- [Athratech project index](https://www.athratech.com/projects) listed six entries during review. Its internal case studies cover Mark Day, FastResponse, Quick Cargo and the jewellery ERP. The other two links lead to organization sites.
- [Mark Day](https://www.athratech.com/projects/markday) informed the link between attendance, leave and monthly visibility. Vivek’s resume documents the Android app, API and web work. Biometric implementation is not claimed.
- [FastResponse](https://www.athratech.com/projects/fastresponse) supplied the household service context. The resume supports the React Native booking, maps and administration work.
- [SankalpSetu](https://sankalpsetufoundation.org/what-we-do) describes its areas of work. This entry is a website contribution and a design reflection. It makes no technical stack or fundraising claim.
- [Quick Cargo](https://www.athratech.com/projects/quick-cargo) frames one journey from three viewpoints and explains how unused truck space might be shared. That role-based approach informed the writing. The client project is not credited to Vivek without supporting evidence.
- [Vibhushanam](https://www.athratech.com/projects/erp-system) discusses tracking jewellery stock between branches. It also contains unrelated household-service copy. The construction ERP is kept separate and based on Vivek’s own documentation.
- The Star 154 summary in the agency index conflicts with the [linked organization](https://www.star154foundation.org/), which describes youth and community work. No Star 154 project credit has been assigned.
- Other project content comes from the supplied project notes and resume. TestTube uses an illustrative checkout flow. The booking study distinguishes payment exploration from implemented work. The portfolio does not claim conversion gains, revenue figures or measured time savings.

## Operations

Set SITE_ORIGIN at build time and DATABASE_URL on Vercel. The inquiry backend stores records. It does not deliver email. Keep database credentials and inquiry data private. Check the live URL, form retention policy, public contact details and client permissions before promotion. Browser checks are emulated Chromium runs. Physical devices, Safari, the public deployment, traffic load and a formal accessibility audit remain outside this verification.

## Release verification

A clean extraction passed npm ci and the production build. The sitemap contained 12 URLs. All 17 Chromium tests passed across the suite, covering widths from 320 to 1920 pixels, all nine articles at 320 pixels, orientation changes, interactive 3D and the fallback with WebGL disabled. A separate PostgreSQL check returned five HTTP 201 responses followed by HTTP 429 for the sixth request. The database contained exactly five new submissions.
