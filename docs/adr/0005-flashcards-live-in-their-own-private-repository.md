# 5. Flashcards live in their own private repository

Status: accepted (2026-12-06)

## Context

I want to review flashcards made from my notes on a page of this site, on the
phone and on the PC. The site is public and static, so it has no server to
keep cards or to remember how a review went. The browser has to fetch the
cards from somewhere and write the results somewhere, and it does both with an
access token I enter once per device.

Three places could hold the cards and the results:

- **A file published with the site.** Anyone could read my cards. This is a
  prototype, and nobody else has a reason to see them.
- **The vault.** No new repository and no step that sends cards out. But a
  token cannot be narrowed to one folder, so the token kept in a phone browser
  could rewrite every note I have, and reviews written from the phone would
  make the vault's main branch diverge from my local copy.
- **A small private repository** holding only the cards and the review log.

## Decision

Cards and the review log live in a small private repository of their own. The
page ships no cards. With a token that reaches only that repository, the
browser reads the cards and writes each finished review session as a new file.

## Consequences

- Without a token the page shows nothing of mine.
- A leaked token exposes the cards and the log, and nothing else.
- Cards have to be sent from the vault to that repository, and the vault's
  tooling has to fetch the log from it to learn how well I remember a note.
- A session is a new file, never an update of an existing one, so two devices
  cannot overwrite each other's results.
- The page can be replaced by an app later; the cards and the log stay where
  they are, as plain files.
