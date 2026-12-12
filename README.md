# PrepHub

**Interview preparation for Angular and Node.js developers.** Questions with model answers, timed mock interviews, a daily practice routine, and visual explainers for core concepts, and a system design roadmap with worked case studies.

🌐 **Live:** [prathapmohan27.github.io/prephub](https://prathapmohan27.github.io/prephub/)

---

## What's inside

| Section            | What you get                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Interview Q&A**  | **584 questions** in three tracks: **Foundations** (JavaScript, TypeScript, predict-the-output puzzles, browser, accessibility, web performance, data structures & algorithms, JavaScript coding, low-level design & OOP, full-stack scenarios, Git & version control, code review & AI-assisted development, and behavioral & leadership: 13 topics, 170 questions), **Angular** (21 topics, 185 questions) and **Node.js** (23 topics, 229 questions, including MongoDB in depth, Express & error handling in depth, API Design, Auth in Depth, AWS & Cloud and Distributed Systems), each with a quick answer and a detailed explanation |
| **Mock Me**        | Timed mock interview sessions over any set of questions, with self-rating and a results summary                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Daily Learning** | 10 questions a day from one topic, a mix of topics, or at random, with a daily streak                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Roadmap**        | Start here for system design. A 9-phase, dependency-ordered path from fundamentals to case studies; each topic says what to learn, why, how deep to go, and links to the Concepts, Case Studies and Q&A topics that teach it                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Concepts**       | 23 explainers with diagrams: how the internet, DNS, HTTP/HTTPS, browsers, APIs, backends, databases, file storage, caching, load balancers, message queues and scaling work, back-of-the-envelope estimation, and AI building blocks (LLMs, RAG, vector databases, agents, evals, guardrails). Each shows where it sits on the Roadmap                                                                                                                                                                                                                                                                                                      |
| **Case Studies**   | 17 worked system designs: URL shortener, rate limiter, unique ID generator, chat, news feed, notifications, payments, ride sharing, video streaming, file storage, ticket booking, search autocomplete, distributed cache, load balancer, AI chat assistant, RAG knowledge base and AI agent platform. Each shows where it sits on the Roadmap                                                                                                                                                                                                                                                                                              |

## Interview Q&A

- **Three tracks.** Foundations (shared JavaScript, TypeScript and browser topics), Angular and Node.js. Switch at the top of the topics sidebar; each track remembers the last question you opened.
- **Core and Senior levels.** About half of the questions are marked **Senior**: internals, trade-offs, design and production scenarios. Filter by level next to the status tabs; topics are grouped into sections such as _Reactivity_ or _Data & state_.
- **Track your progress.** Rate each answer **Nailed it / Shaky / Blanked** (the same scale as Mock Me, which uses it to bring weak questions back sooner), mark questions **mastered** and **star** the ones to revisit. Every count follows the active level, topic and search filters.
- **Practice mode.** Hide answers until you reveal them, so you answer out loud first instead of just reading.
- **List + reader.** The list shows short titles that lead with what sets each question apart; the reader shows the full question and answer, with a table of contents for long answers. On phones, the reader opens full screen.
- **Search** across all questions in the current track.
- **Shareable links.** The URL holds the topic and question (`?topic=forms&q=…`), so a refresh or a shared link opens the same question.
- **Keyboard first:**

  | Key                  | Action                           |
  | -------------------- | -------------------------------- |
  | `J` / `→`, `K` / `←` | Next / previous question         |
  | `1` `2` `3`          | Rate Nailed it / Shaky / Blanked |
  | `M`                  | Mark as mastered / unprepared    |
  | `P`                  | Practice mode (hide answers)     |
  | `Space`              | Reveal the answer in practice    |
  | `S`                  | Star / unstar                    |
  | `/`                  | Search                           |
  | `F`                  | Focus mode (collapse topics)     |
  | `Esc`                | Close / back to list             |
  | `?`                  | Show all shortcuts               |

## Mock Me

Click **Mock Me** to practise on the questions currently on screen (the selected topic, filter and search all apply).

1. **Set up.** Choose a 5, 10 or 20 question session, or endless free practice. The thinking timer is 2 minutes per question, or 5 for system design and coding rounds, and can be turned off.
2. **Answer out loud**, then reveal the model answer.
3. **Rate yourself.** _Nailed it_ marks the question mastered, _Blanked_ un-marks it, _Shaky_ leaves it alone. Your ratings shape the order of later sessions: missed and unmastered questions come up sooner, and recently nailed ones come up later.
4. **Review.** See your score, time per question and weakest topics. Retry the missed questions or star them in one click.

Mock Me shortcuts: `Enter` start · `Space` reveal · `1` `2` `3` rate · `N` skip · `T` timer · `R` retry missed · `Esc` end.

All progress (mastered, starred, ratings, streaks, preferences) is saved in your browser's `localStorage`. There's no account and no server. Use **Back up** / **Restore** on the home page to save your progress to a JSON file or move it to another device.

---

## Tech stack

- **Angular 22**: standalone components, signals, built-in control flow, lazy-loaded routes
- **Angular Material** (M3) as the component library (buttons, inputs, select, button toggles, switches, progress, dialogs). See [UI components](#ui-components-angular-material)
- **Tailwind CSS 4** plus hand-written layout CSS
- **Mermaid** and **highlight.js** for diagrams and code samples
- **Tabler Icons** for all icons; **Inter** and **Plus Jakarta Sans**
- **ESLint** (angular-eslint), **Prettier**, **Husky** + **lint-staged** + **commitlint** (Conventional Commits)
- **Vitest** via `ng test`
- **GitHub Pages** via `angular-cli-ghpages`

## Getting started

Requires a recent Node.js LTS (the project uses npm 11).

```bash
git clone https://github.com/prathapmohan27/prephub.git
cd prephub
npm install
npm start          # http://localhost:4200
```

| Command          | What it does                            |
| ---------------- | --------------------------------------- |
| `npm start`      | Dev server with live reload             |
| `npm run build`  | Production build into `dist/prephup/`   |
| `npm run lint`   | ESLint over `src/**/*.ts` and templates |
| `npm run format` | Prettier over the whole project         |
| `npm test`       | Unit tests (Vitest)                     |

The Angular CLI is a local dependency, so use `npx ng …` (or `npm run ng -- …`) unless you've installed it globally.

## Deployment

The `deploy` target in `angular.json` builds the app and publishes it to the `gh-pages` branch, with the base href set for `/prephub/`:

```bash
npx ng deploy
```

## Project structure

```
src/
├── index.html                  # Fonts, icon font, favicons
├── styles.css                  # Design tokens (colours, radii, fonts), shared panels
├── material-theme.scss         # Angular Material M3 theme mapped onto the tokens above
└── app/
    ├── app.routes.ts           # Home, Q&A, Daily, Roadmap, Concepts, Case Studies (lazy-loaded)
    ├── core/                   # App-wide singletons and startup logic
    │   ├── theme/              # Light / dark (Material follows via color-scheme)
    │   └── progress/           # localStorage migration, backup / restore
    ├── layout/
    │   └── app-nav/            # Top nav (bottom tab bar on phones)
    ├── shared/                 # Domain-agnostic building blocks, safe to use anywhere
    │   ├── models/             # Content model for lessons and answers
    │   ├── ui/                 # content-blocks (text, lists, code, callouts), flow-diagram
    │   ├── pipes/              # Search highlight
    │   └── utils/              # Small helpers (e.g. difficulty badge colours)
    ├── features/               # Domain logic, data and UI reused across pages
    │   ├── questions/          # Topics & tracks (question.ts), ratings, AnswerService
    │   │   ├── data/           # question-bank.ts, short-titles.ts, answers/ (one file per topic)
    │   │   └── components/     # answer/ (quick answer + detailed explanation)
    │   ├── daily-learning/     # Daily session service
    │   ├── core-concepts/      # Catalog + service; data/ has one file per concept
    │   └── system-design/      # Catalog + service; data/ has one file per design
    └── pages/                  # One folder per route; components only that page uses live inside it
        ├── home/
        ├── questions/          # Q&A page: topics sidebar, list + reader, shortcuts
        │   └── components/     # header (search, filters, Mock Me), question-list,
        │                       # question-reader, mock-interview
        ├── daily-learning/
        ├── core-concepts/
        └── system-design/
```

**Where new code goes:**

- A component used by one page only → `pages/<page>/components/`. Once a second page needs it, move it to `features/<feature>/components/` (domain-specific) or `shared/ui/` (domain-agnostic).
- `shared/` must not import from `features/` or `pages/`, and `features/` must not import from `pages/`. Features may use `core/` and `shared/`.
- Import across areas with the path aliases `@core/*`, `@layout/*`, `@shared/*`, `@features/*` and `@pages/*`; use relative imports inside a feature or page folder.
- Keep large data behind dynamic `import()` (question bank, answers, lesson catalogs) so it stays out of the initial bundle.

## UI components (Angular Material)

[Angular Material](https://material.angular.dev) (M3) is the standard component library. Use its components for every control instead of writing new button or input CSS.

**Setup (already done):** `src/material-theme.scss` in `angular.json` styles; `MAT_FORM_FIELD_DEFAULT_OPTIONS` (outline, no reserved hint space) and `MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS` (no checkmark) in `app.config.ts`.

**Which component for what:**

| Need                             | Use                                                                                            |
| -------------------------------- | ---------------------------------------------------------------------------------------------- |
| Button / link styled as a button | `<button matButton="filled \| tonal \| outlined">`, plain `matButton` for text buttons         |
| Icon-only button                 | `<button matIconButton aria-label="…"><i class="ti ti-x"></i></button>`                        |
| On/off toggle button             | `matButton="outlined" data-tone="neutral"` + `[attr.aria-pressed]` (tinted when pressed)       |
| Text input                       | `<mat-form-field><input matInput /></mat-form-field>`                                          |
| Dropdown select                  | `<mat-form-field><mat-select><mat-option [value]>…</mat-option></mat-select></mat-form-field>` |
| One-of-N choice                  | `<mat-button-toggle-group [value] (change)>` with `<mat-button-toggle [value]>`                |
| Selectable / removable pill      | `matButton="outlined \| tonal"` + class `chip`                                                 |
| Status label                     | `<span class="badge" data-tone="positive \| warning \| negative \| info">`                     |
| Switch                           | `<mat-slide-toggle hideIcon>`                                                                  |
| Progress                         | `<mat-progress-bar mode="determinate">`, `<mat-progress-spinner mode="determinate">`           |
| Modal                            | `MatDialog.open(templateRef \| Component)`                                                     |
| Confirm                          | `confirm(dialog, { title, content, yes, no })` from `@shared/ui/confirm-dialog`                |
| Spinner                          | `<mat-progress-spinner mode="indeterminate" class="inline-spinner" [diameter]="16">`           |

**Conventions:**

- **Variants and tones:** `filled` for the main action (brand), `tonal` + `data-tone="neutral"` for ordinary buttons, text `matButton` + `data-tone="neutral"` for quiet ones. `data-tone="positive | warning | negative | info | brand"` colours any variant (ratings, states). `info` is the app's violet.
- **Sizes:** controls default to a compact 32 px (set in `material-theme.scss`). Add class `btn-xs` (24 px) in dense rows or `btn-m` (40 px) for prominent actions; `progress-xs` for thin bars.
- **Icons:** Tabler everywhere. Inside buttons use `<i matButtonIcon class="ti ti-…"></i>` (add `iconPositionEnd` to trail the label).
- **Colours and type:** don't hard-code colours on Material components. Change the token in `styles.css`, or the `--mat-sys-*` mapping in `src/material-theme.scss`, and every component follows. Light / dark is set by `ThemeService` only (`<html data-theme>`); Material follows via `color-scheme`.
- **Always-dark areas** (code blocks, diagrams) get the dark tokens and `color-scheme: dark` from `styles.css`, so Material controls inside them use the dark palette.
- **Badges** are a CSS class, not a component: Material's `matBadge` is a notification dot, not an inline pill.

## Adding content

- **A question:** add `{ id, text }` to its topic's `questions` array in `src/app/features/questions/data/question-bank.ts`. The `id` is a kebab-case name that is unique across all topics and **never changes**: progress, ratings, answers, short titles and shared links are keyed by it. Add `senior: true` for questions about internals, trade-offs, design or production scenarios. The track comes from `trackOf()` in `src/app/features/questions/question.ts`: topics listed in `FOUNDATION_TOPICS` are Foundations, topics whose `id` starts with `nodejs-` are Node.js, and the rest are Angular. New topics go into a section in `TOPIC_GROUPS` (otherwise they appear under "More").
- **Its answer:** add an entry keyed by the question's `id` to that topic's file in `src/app/features/questions/data/answers/`, with a `summary` (the quick answer) and `details` (content blocks such as paragraphs, headings, bullets and code).
- **Its sources and review date:** add `sources: [{ label, url }]` with 1–2 authoritative references (official docs first). Only add a URL after opening it and confirming it covers the answer. Set `reviewedAt: 'YYYY-MM-DD'` only when you have actually checked the answer against current docs; leave it out otherwise, and the answer shows "Not yet reviewed". Reviews older than a year are flagged as possibly out of date.
- **Its list title:** add a short title (48 characters or fewer) under the same `id` in `src/app/features/questions/data/short-titles.ts`.
- **Rewording a question:** just edit its `text`. The `id` stays, so nobody loses progress.
- **Check your work:** `node scripts/check-answers.mjs` verifies ids, answers and short titles; `node scripts/check-diagrams.mjs` validates Mermaid diagrams.

## Contributing

1. Create a branch: `git checkout -b feat/your-change`
2. Commit with a Conventional Commit message, e.g. `feat: add RxJS error-handling questions` (commitlint enforces this)
3. Push and open a pull request

Bugs and ideas: [open an issue](https://github.com/prathapmohan27/prephub/issues).
