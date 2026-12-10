# Architecture

The site is the last stage of a pipeline that spans three repositories. Content
is written in my private Obsidian vault, translated by a converter, and pushed
here, where every push to `main` builds and deploys the site. The words used
here are defined in the [glossary](../CONTEXT.md), and the decisions behind the
design are the [ADRs](adr/).

## The three repositories

| Repository | Visibility | Job |
|---|---|---|
| The vault | private | Everything is written here. Every push to it runs a **sync**. |
| [`schrodlm/obsidian-powertool`](https://github.com/schrodlm/obsidian-powertool) | public | The **converter**, a Python CLI that turns Obsidian markdown into **normalized markdown**. |
| `schrodlm/schrodlm.github.io` (this one) | public | The Astro site. Every push to `main` **deploys** it to [schrodlm.github.io](https://schrodlm.github.io). |

```mermaid
flowchart LR
    you(["I write<br>in Obsidian"])

    subgraph vaultrepo ["Vault · private"]
        vault["<b>Vault</b>"]
        syncwf["<b>Sync</b><br>GitHub Actions"]
    end

    converter["<b>obsidian-powertool</b>"]

    subgraph siterepo ["schrodlm.github.io · public"]
        content["<b>Collections</b><br>src/content/"]
        site["<b>The site</b><br>src/ · public/ · scripts/"]
        deploywf["<b>Deploy</b><br>Astro build + CV PDF"]
    end

    pages["schrodlm.github.io<br><i>GitHub Pages</i>"]

    you -- "push" --> vault
    vault --> syncwf
    syncwf -- "runs" --> converter
    syncwf -- "wipe and rewrite,<br>push as Obsidian Sync Bot" --> content
    content --> deploywf
    site --> deploywf
    deploywf --> pages
```

## The sync

A workflow in the vault runs the converter over the vault's published folders,
writes the result into `src/content/` of this repo, and pushes it to `main` as
*Obsidian Sync Bot*. It pushes with an access token rather than
`GITHUB_TOKEN`, so the push triggers this repo's deploy.

Three consequences shape all work here:

- **The collections belong to the vault.** Each sync rewrites `src/content/`
  whole, so an edit made to it in this repo lasts only until the next sync.
  Fix content in the vault ([ADR 1](adr/0001-content-is-written-in-the-vault.md)).
- **The site asks nothing of the converter.** It accepts only normalized
  markdown, as the converter's published specification defines it
  ([ADR 4](adr/0004-the-site-accepts-only-normalized-markdown.md)), and
  decides only how to render it. How the vault's Obsidian markdown becomes
  normalized markdown is the converter's business.
- **A page the site can't accept fails the deploy.** Every collection has a
  strict schema ([front-matter.md](front-matter.md)); a field in the wrong
  form fails the build and names the file, and the site that is live stays
  as it was.

## The site

The site is built with Astro
([ADR 2](adr/0002-the-site-is-built-with-astro.md)). It reads normalized
markdown from one content folder, `src/content/`: a folder per collection,
and the images and PDFs the content embeds in `assets/img/`, which the site
serves at `/assets/img/`.

| Part | What it does |
|---|---|
| `astro.config.mjs` | The site's configuration, with the base path from `SITE_BASE` and the markdown pipeline. |
| `src/lib/site.ts`, `src/layouts/Page.astro` | The frame every page shares, with the **main nav**: the site's sections in order, then my pages beyond it, which never take the base path. |
| `src/styles/garden.css` | The garden's colours, each by day and by night, and the fonts. |
| `src/scripts/time-of-day.ts`, `src/components/TimeSwitch.astro` | Whether the site is by day or by **night**, and the **time switch** that changes it. `src/components/Head.astro` applies the remembered choice before the page is drawn. |
| `src/lib/base-path.ts` | Puts the base path in front of the content's site-absolute links, when there is one. |
| `src/lib/markdown/` | Renders normalized markdown in the house style: section headings with their trailing vines, callouts, math, figures, embedded PDFs as download buttons, tables, task lists and links to **stubs**, as Sätteri plugins. |
| `src/components/Prose.astro` | Wraps a page's rendered markdown in the prose styles, `src/styles/prose.css`. |
| `src/pages/notes/`, `src/pages/posts/` | Each **note** at `/notes/<slug>/` and each **post** at `/posts/<slug>/`, laid out by `src/layouts/NoteOrPost.astro` with the page's **flower** and **specimen card**, and the lists at `/notes/` and `/posts/`. A note in a folder keeps the folder in its address, `/notes/<folder>/<slug>/`. |
| `src/pages/index.astro` | The home page: the **garden** of the posts, drawn by `src/components/Garden.astro` and laid out by `src/lib/life/garden.ts`, then my **intro**, the recent posts and the projects in progress. |
| `src/lib/beds.ts`, `src/components/NoteBeds.astro` | The notes list at `/notes/`: each note's **bed**, the beds in order, the search, and the board that narrows the list. |
| `src/pages/herbarium/` | The **herbarium** at `/herbarium/`: the specimen card of every post and note that has its flower, in the order of their Latin names. |
| `src/lib/pages.ts` | Where a note or post lives, what its page says of it, and the order of the posts list. |
| `src/lib/graph.ts` | The link graph of the notes, worked out from their rendered HTML at build time: each note's links out, links in and the notes two steps away. |
| `src/lib/neighbourhood.ts`, `src/components/Neighbourhood.astro` | Lay out and draw a note's **neighbourhood** in braille, at the end of its page, with its captions as links. |
| `src/lib/graph-view.ts`, `src/components/GardenMap.astro`, `src/pages/graph/` | Lay out the whole **garden map** at build time, deterministically, and draw it in braille at `/graph/`, every note a link and every vine a layer brought up on hover by CSS alone. |
| `src/pages/feed.xml.ts` | The RSS feed of the posts at `/feed.xml`, written by `src/lib/feed.ts`. |
| `src/lib/content-images.ts` | Serves the images and PDFs the content embeds at `/assets/img/`, from the dev server and in the build. |
| `src/pages/courses/` | The **courses home** at `/courses/`, each course with a review or materials at `/courses/<slug>/`, and each **material** at `/courses/<course>/<material>/`. |
| `src/pages/universities/` | Each **university page** at `/universities/<slug>/`, under its building's plate, and a university's **state exam** at `/universities/<slug>/statnice/`, with each **question set** and **question** below it. |
| `src/lib/state-exams.ts`, `src/components/QuestionTable.astro` | What the state-exam pages work out from the content: a set's questions in order, a question's number and topic, Czech counts, and the table of questions with its filters. |
| `src/lib/courses.ts`, `src/lib/leading-heading.ts` | What the course pages work out from the content: a course's name without its code, its **meters**, the order of the lists, which materials are a course's own, and a material's title from the heading it opens with. |
| `src/pages/projects/`, `src/pages/devlogs/` | The projects list at `/projects/`, each project's page at `/projects/<slug>/`, and each devlog at `/devlogs/<slug>/`. |
| `src/lib/projects.ts`, `src/lib/devlog.ts` | A project's milestone stages, sessions and **field journal**; a devlog's rendered HTML cut into its sections. |
| `src/lib/session-trail.ts` | Lays out and draws a devlog's **session trail**. |
| `src/pages/cv/` | The **CV** at `/cv/`, rendered from the one note in `cv/`; `src/styles/cv.css` holds its screen and print styles. |
| `src/lib/lamplit-desk.ts` | Draws the CV's plate, frame by frame, for its animation and for its still. |
| `src/pages/showcase/clascii/`, `src/scripts/clascii.ts` | The **showcase** of my ASCII art library, clascii, at `/showcase/clascii/`: it runs in its **pond**, with every control of its demo. The library's build is vendored in `public/vendor/clascii/` and loaded only there. |
| `src/lib/clascii/` | What that page works out without a browser: the settings from its controls, the ring the new art spreads in, and the jungle at night around it. |
| `src/components/Flashcards.svelte` | The flashcards page, the site's one Svelte island. `FlashcardStats.svelte` draws its statistics. |
| `src/lib/flashcards/` | What that page works out: the files of the flashcards repository, when each card of a deck comes back, the statistics, GitHub's API, and what the browser keeps. |
| `scripts/print-cv-pdf.mjs` | Prints `/cv/` from the built site to `cv/cv.pdf`, beside the page. |
| `scripts/preview.sh` | Builds the preview from the vault and publishes it. |
| `.github/workflows/deploy.yml` | The deploy. |
| `.github/workflows/astro-ci.yml` | The checks. |

## The flashcards

The page at `/cards/` is the one part of the site that talks to something at
run time. Its cards and my review sessions are not content of the site and never
pass through the sync: they live in a private repository, `schrodlm/flashcards`
([ADR 5](adr/0005-flashcards-live-in-their-own-private-repository.md)).

```mermaid
flowchart LR
    vault["<b>Vault</b><br>cards written beside the notes"]
    repo["<b>schrodlm/flashcards</b> · private<br>cards.json · images/ · reviews/"]
    page["<b>/cards/</b><br>in my browser, with my token"]

    vault -- "a tool outside this repo<br>pushes the cards" --> repo
    repo -- "reads cards and past sessions" --> page
    page -- "adds one file per review session" --> repo
    repo -- "the same tool reads the sessions" --> vault
```

The page ships no cards. Opened without a token it shows a field for one; with
a token, kept in the browser's local storage, it lists the repository through
GitHub's API, reads `cards.json` and every file under `reviews/`, and replays
the reviews through the scheduler (FSRS, from the `ts-fsrs` library) to learn
which cards of each deck are due. The statistics are worked out from the same
log every time; nothing but the log is stored. Files are kept in the browser by their git hash, so only
new ones are fetched, and the page still opens without a connection.

A finished session is written as a new file under `reviews/`, never as a change
to an existing one, so two devices cannot overwrite each other. Every rating is
first saved in the browser; a session that could not be written is sent the
next time the page opens.

## The deploy

`.github/workflows/deploy.yml` runs on every push to `main`, the sync's
included, and on manual dispatch. It builds the site from `src/content/`,
prints the CV PDF beside the CV page with Playwright, and deploys the result
to GitHub Pages. The PDF exists only in the deployed site, never in the repo.

`.github/workflows/astro-ci.yml` runs the type check, the unit tests and the
screenshot tests, all over the invented sample content, on every pull request
into `main` and every push to it.

## The preview

The **preview** shows a branch's site with real content at `/site-preview/`.
It is published by hand from its own repository, `schrodlm/site-preview`, so
the live site is untouched until the branch is merged.
