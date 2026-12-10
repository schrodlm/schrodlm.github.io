# schrodlm.github.io

My personal site: a public garden of my notes, posts, projects and university-related stuff, written in my Obsidian vault and synced here to be published.

## Language

### Where content comes from

**Vault**:
The private Obsidian vault where every piece of content is written. The site
holds a generated copy of part of it, never the original.
_Avoid_: second brain, Obsidian (the editor)

**Sync**:
One run that regenerates the site's content from the vault, triggered by a
push to the vault. A sync replaces every collection whole, so content removed
from the vault disappears from the site.
_Avoid_: import, export, deploy

**Converter**:
The tool a sync runs to turn the vault's Obsidian markdown into normalized
markdown. It is a separate project, and the site knows nothing of it.
_Avoid_: exporter, script

**Normalized markdown**:
The only input the site accepts: markdown as the converter's published
specification defines it. Where it comes from is not the site's concern.
_Avoid_: neutral markdown, converter output, Obsidian markdown

**Published**:
Reachable on the live site. A piece of content is published when a sync has
carried it here and a deploy has served it. Which vault folders publish is
decided by folder, not by a flag on the note.
_Avoid_: public, live

**Deploy**:
Building the site and serving it on GitHub Pages, run on every push to
`main`, the sync bot's pushes included.
_Avoid_: sync, publish

**Preview**:
A build of a branch's site from the vault's real content, served below
`/site-preview/` from a repository of its own and pushed there by hand. It is
not the live site.
_Avoid_: staging, demo

**Wikilink**:
Obsidian's `[[link]]` between vault notes. A sync turns each one into a link
to the target's page, or into its plain text when the target is not
published.
_Avoid_: internal link, backlink (that is the reverse direction)

**Callout**:
Obsidian's highlighted block (`> [!note]`, `> [!important]`), a quote with a
type and an optional title.
_Avoid_: admonition, alert

### What the site holds

**Collection**:
One kind of content, read from its own folder and held to its own schema:
notes, posts, projects, devlogs, courses, materials and universities, and the
CV, the About page and the intros. Notes, posts, projects and courses each
have a section of the site. Each maps to one vault folder, except materials,
which share the courses' folder, one subfolder per course.
_Avoid_: category, section, type

**Main nav**:
The links at the top of every page: the site's sections in order, then a few
of my pages beyond it (the clascii showcase, Czeching news). The current
section is shown as `[>name]`; a page outside the site is never marked
current. A link to a Czech page flies a little Czech flag from its closing
bracket, where the nav fits on one row. The list beyond the sections stays
short and does not grow for every project.
_Avoid_: menu, header

**Night**:
The site's dark palette. The site is by day or by night as the reader's
system is, unless the reader chose otherwise with the **time switch**. The
plates keep their woodcut tones and their sky turns dark; the **desk** has a
night plate of its own. Print is always by day.
_Avoid_: dark mode, dark theme

**Time switch**:
A small half-filled circle on the right, level with my name above the main
nav, which turns the site to the other time. At night its filled half turns over. The browser
remembers the choice until the reader picks the system's own time again.
Without JavaScript it is hidden.
_Avoid_: theme toggle

**Czeching news**:
My daily Czech news digest, written by AI. It is a separate site on the same
Pages domain, built from its own repo; this site links to it from the main
nav and never builds it.
_Avoid_: blog, section, subsite

**Front matter**:
The YAML fields at the top of a page. Each collection takes a fixed set,
listed in `docs/front-matter.md`; a field in the wrong form, or one the
collection doesn't take, fails the build and names the file and the field.
_Avoid_: metadata, properties (Obsidian's word)

**Note**:
One self-contained piece of knowledge, usually a single concept, linked to
other notes.
_Avoid_: article, page, entry, post

**Bed**:
A note's subject, named by its first tag. Its other tags are its subtags. The
notes list shows the notes bed by bed, and a note with no tag is in the
untagged bed.
_Avoid_: category, section (that is the main nav's)

**Stub**:
A note that exists so others can link to it, with no body written yet. It is
published like any other note.
_Avoid_: draft (a draft is unfinished writing, a stub is unwritten)

**Seedling**:
How a **stub** is drawn: a sprout where its flower would be, and every link to
it with a dotted underline, a small sprout `,` and a "not written yet" hint.
_Avoid_: placeholder, empty link

**Post**:
A dated piece of writing with an argument or a story, longer than a note and
read on its own. A post may belong to a project.
_Avoid_: blog, article, note

**Project**:
A write-up of something I built, with its languages, its status, its
repository and its milestones. Posts written along the way belong to it.
_Avoid_: portfolio item, repo

**Milestone**:
One step of a project's plan, done or not. The first one not done is the one
in progress.
_Avoid_: goal, task

**Devlog**:
The record of one working session on one project, numbered within it, in the
same sections every time: Summary, Goal, Done, Decisions, Problems and
surprises, Learned, Next, References.
_Avoid_: session log, diary, post (a post is read on its own)

**Field journal**:
A project's devlogs together, newest first and grouped by month, on the
project's page.
_Avoid_: changelog, log, timeline

**Session trail**:
The strip under a devlog's title: its project's sessions as stepping stones
across a stream, drawn as a plate, with this session's stone lit and each
stone a link to its session. When there are more sessions than fit, it shows
the ones around this one.
_Avoid_: timeline, pager, progress bar

**Course**:
A review of one university course I took: when, where, how hard, how
useful, whether it was worth it, and the materials I made for it.
_Avoid_: subject, class, předmět

**Material**:
Something I made for a course, such as a homework write-up, an experiment or
exam prep, on a page of its own below the course's. A course lists its
materials; a course with materials has a page even before I review it.
_Avoid_: attachment, homework (only one kind of material), note (notes stand
alone)

**State exam**:
A university's state exam as I prepared for it with classmates: its question
sets and their questions, in Czech, reached from the top of the university
page. Its page lists every question in one table that filters by set, course
and author.
_Avoid_: státnice (the address and the page's own word), finals

**Question set**:
One part of a state exam, such as the common part or a specialization, with
its code, its name and its questions.
_Avoid_: okruh (the vault's word), topic list

**Question**:
One question of a question set: its topic as the exam states it, who wrote the
answer and who checked it, and the answer.
_Avoid_: material (a material belongs to a course), note (notes stand alone)

**Rating**:
A course's score for its difficulty, its usefulness or its teaching, from 1
to 5 in half steps. A course has all three with its worth-it verdict, or none
and is *not rated yet*.
_Avoid_: grade, mark (a mark is a flower's glimpse), stars

**Verdict**:
Whether a course was worth taking, `[+] worth it` or `[-] not worth it`,
given with its three ratings.
_Avoid_: recommendation, score

**University page**:
A page introducing one university, its own collection, listing its courses
by academic year and semester. It is not itself a course.
_Avoid_: hub, landing page

**Courses home**:
The courses section's own page: its intro, a card for each university with a
crop of its building, and an index of every course.
_Avoid_: courses index, landing page

**Intro**:
The text above a section's list, such as the courses home's or the home
page's. It is a page of its own in the intros collection, named after its
section.
_Avoid_: landing page, front page

**Graph view**:
The map of how notes link, drawn as plates: one of the whole garden, with
every note as its flower and every link a vine, and a small one on each note
page showing that note's neighbourhood.
_Avoid_: note graph, knowledge map

**Garden map**:
The graph view of the whole garden, at `/graph/`. Every note is its flower's
head, the better linked the bigger; the best-linked notes, the hubs, sit at
the middle of their groups with their neighbours in rings round them and are
named at rest. Only the strongest vines are drawn at rest, a tree through each
group; hovering or focusing a note brings up all its vines and names its
neighbours, and following it opens the note. The wildflowers stand in a bed of
their own at its foot.
_Avoid_: graph page, network

**Neighbourhood**:
The small graph view at the end of a note's page: the note's head in the
middle, the notes linking to it on the left on dotted vines, the notes it links
to on the right on solid vines ending in a leaf, a note linked both ways on the
shorter side with a leaf at either end, and a few notes two steps away as faint
small heads above and below. Each neighbour's caption is a link; on a phone the
captions become a numbered list. Only the best-linked few on each side are
drawn. A note with no links has none.
_Avoid_: local graph, related notes, connected notes

**Plate**:
A picture drawn in pixels rather than characters, engraved like a woodcut in
the garden's tones, with its text laid over it. The graph view, the desks on
About and the CV, each project's picture and each faculty's building are drawn
as plates.
_Avoid_: canvas, image, illustration

**Desk**:
The plate on the About page: my desk as a small model drawn in the plate's
pixels, which turns, names its parts, slides one out with its card, and comes
apart. The parts list beneath it names each part's real model.
_Avoid_: 3D model, PC model, viewer

**Lamplit desk**:
The plate on the CV: me in silhouette at a desk at night, writing this CV with
a quill by an oil lamp, under the caption "me, writing this". Where motion is
welcome I write it line by line; otherwise the sheet is already written.
_Avoid_: me plate, hero image, the desk (that is About's)

**Wildflower**:
A note that nothing links to and that links to nothing. On the garden map it
grows on its own stem, in the wildflowers' bed apart from the groups.
_Avoid_: orphan, isolated note

**CV**:
My curriculum vitae, a page of the site and a PDF printed from that page
at every deploy.
_Avoid_: resume

**Flashcards**:
The page at `/cards/` where I review cards made from my notes. It is the one
page whose content is not in the site: the cards and my review sessions live
in a private repository, which the browser reads and writes with my access
token. Nothing links to it and search engines are told to skip it.
_Avoid_: Anki, quiz

**Deck**:
A set of flashcards reviewed on its own, with its own daily limit of new cards
and its own target: my notes are one deck, a language's vocabulary another.
_Avoid_: set, collection, category

**Review session**:
One sitting at one deck, from "Začít" until the cards run out, the time is up
or I stop. It is written to the flashcards repository as one new
file.
_Avoid_: round, test

### How the site looks

**Meter**:
How a rating is drawn on a course's page: five cells of blocks, a whole point
filling a cell and a half point half of one, with the number beside it.
_Avoid_: bar, stars, progress bar

**Garden**:
The band of plants across the top of the home page, swaying in one wind.
Every post stands in it as its own flower, the oldest on the left, among
ferns, sprigs and grass that belong to no page.
_Avoid_: header, banner, canopy

**Placard**:
The line under the **garden** naming the flower pointed at or focused: its
specimen number, its Latin name, its post's title and the day it was planted.
_Avoid_: tooltip, caption, label (that is the specimen card's)

**Flower**:
The ASCII plant a post or note grows from its seed. Every page has exactly
one, and it never changes while the page lives.
_Avoid_: icon, avatar, illustration

**Seed**:
What a page's flower is grown from. The same seed always grows the same
flower.
_Avoid_: hash, id

**Specimen**:
A page's flower as the herbarium presents it: a number, a Latin name, and the
traits its seed chose (its head, petals, stem and leaves).
_Avoid_: card, entry

**Specimen card**:
The museum label at the end of a post or note, naming its specimen and how
the seed grew it.
_Avoid_: footer, metadata

**Mark**:
The one-line glimpse of a flower shown beside a page's title in a list, so
the list and the garden match.
_Avoid_: icon, bullet

**Form**:
One of the three ways a flower is drawn: the whole plant, its head alone at a
given size, or its mark. Each form has a fixed footprint.
_Avoid_: variant, view

**Wind**:
The one number, from -1 to 1, that poses every plant at a moment. The site
moves it over time, so the garden sways; 0 is still air.
_Avoid_: breeze, sway

**Construction tape**:
What stands in for every flower until my `herbarium` library is published: a
striped box at each form's footprint, every trait of it labelled "under
construction".
_Avoid_: placeholder flower, dummy

**Herbarium**:
The page that shows every specimen together, like a museum hall: the specimen
card of every post and note that has its flower, linked from the footer.
_Avoid_: gallery, catalogue, index

**Vine**:
The single vine that hangs beside the text on a post, note or devlog, grown
from the page's address so each page has its own. A butterfly rests on its
leaves and a bee on its small blooms, which are part of the vine and not
flowers. Once a minute each takes a turn to fly to the next leaf or bloom,
never both at once. Section headings trail a short vine of their own.
_Avoid_: border, divider, decoration

**Soil**:
The ground under every page, above the footer bar: grass and mushrooms on
it, roots and stones in it, and in its middle the ants, carrying crumbs down
a tunnel to their nest and walking back up for more. It is the same on every
page.
_Avoid_: footer (that is the bar below it)

**Showcase**:
A page of the site that runs one of my libraries in the garden's design, at
`/showcase/<library>/`. It shows what the library does and leaves out how
fast it does it. The library's own demo, which its repo publishes, is a
separate page. clascii's showcase is reached from the main nav.
_Avoid_: demo (that is the repo's page)

**Pond**:
The framed water on clascii's showcase, where my ASCII art library draws the
chosen picture in characters. A change to a setting drops into it from the
control, and the new art spreads from there as a ring of water. The page
around it is always the jungle at night, whatever the time switch says.
_Avoid_: canvas, stage, preview (that is a branch's site with real content)

## Relationships

- The **vault** feeds the site only through a **sync**, which runs the
  **converter**; a **deploy** then serves the result.
- Each **collection** maps to exactly one vault folder.
- A **note** links to other notes by **wikilinks**.
- A **note**'s **neighbourhood** draws the notes it links to and the notes
  that link to it; the **garden map** draws every note's links together.
- A **post** belongs to zero or one **project**, a project has any number of
  posts.
- A **devlog** belongs to exactly one **project**; a project's devlogs make
  its **field journal**.
- A **course** belongs to one university, whose **university page** links it,
  and has three **ratings** or none, and any number of **materials**.
- A **question set** belongs to one university, whose **state exam** it is part
  of, and has any number of **questions**.
- Every **post** and **note** grows one **flower** from its **seed**; the
  **herbarium** shows each as a **specimen**, and the **garden** shows the posts.
