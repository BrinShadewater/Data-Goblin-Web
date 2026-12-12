# Data Goblin — Interactive Edition Pipeline 🧾

[![Code licence](https://img.shields.io/badge/code-MIT-green?style=flat-square)](LICENSE) [![Book licence](https://img.shields.io/badge/book-CC%20BY--NC%204.0-green?style=flat-square)](LICENSE-CONTENT.md) ![Live](https://img.shields.io/badge/live-datagoblin.ca-brightgreen?style=flat-square) ![Bilingual](https://img.shields.io/badge/EN%20%7C%20FR-bilingual-blueviolet?style=flat-square) ![Shadewater Labs](https://img.shields.io/badge/Shadewater%20Labs-%E2%9A%97%EF%B8%8F-6b4fa2?style=flat-square)

Data Goblin is a free [English](https://datagoblin.ca) and [French](https://datagoblin.ca/fr) field guide to AI, power and data in Canada. The goblin keeps the receipts. You can check them.

## Follow one claim

How much electricity did B.C. data centres **ask for**, and how much could BC Hydro **offer**? Those are two different numbers.

1. Open [Chapter 8](https://datagoblin.ca/chapter/8?section=the-canadian-specific-carbon-arithmetic&receipt=117#receipt-passage-117) at the sentence about 15 applications.
2. Select the highlighted words, then open [receipt #117](https://datagoblin.ca/receipts#receipt-117). Without JavaScript, use **View receipt #117**. Compare BC Hydro’s intake figures with the regulation and check the dated review.
3. Choose **Read the passage in the guide** to land back on that sentence.

**En français** · [Chapitre 8](https://datagoblin.ca/fr/chapter/8?section=the-canadian-specific-carbon-arithmetic&receipt=117#receipt-passage-117) → [Reçu nº 117](https://datagoblin.ca/fr/receipts#receipt-117) → **Lire le passage du guide**.

[![Receipt 117 shows electricity requested, the two-year cap, a dated review and links to the original sources.](docs/images/receipt-117.png)](https://datagoblin.ca/receipts#receipt-117)

## Pick another question

- Who pays for the power? [Data centres](https://datagoblin.ca/topic/data-centres) · [Centres de données](https://datagoblin.ca/fr/topic/data-centres)
- What does the evidence say about hiring? [Labour](https://datagoblin.ca/topic/labour) · [Emploi](https://datagoblin.ca/fr/topic/labour)

[Open the Receipts Ledger](https://datagoblin.ca/receipts) to check a source, review its history or return to the passage it supports.

## How the reader is built

One command turns the manuscript, Receipts Ledger and Glossary into the JSON the
reader consumes. The claim links connect each marked phrase to its ledger entry.
That lets a reader check a source without losing their place in the book.

## 🚦 Repository Status

Live, in both languages. [datagoblin.ca](https://datagoblin.ca) serves the English and
French editions from this repo via Vercel. Content changes flow through the pipeline
below; code changes go through PRs like anywhere else. An earlier version of this README
described a launch-prep project wiring mockup components to placeholder data — that era
is over, and the reader is the real thing.

## 🧭 What This Project Does

- Converts manuscript, receipt, glossary, trap, and link material into structured JSON.
- Publishes a React reader with chapters, receipts, search, notes, bookmarks, data
  figures, a listen bar, and theme controls.
- Ships the French edition alongside the English one — machine-translated by the
  OPUS-MT pipeline, then corrected, with a hand-curated UI dictionary for the chrome.
- Preserves verification flags instead of hiding unfinished evidence work. An
  unverified claim wears an honest "open flag" badge in public, which *is* the brand.

```
python3 pipeline/build_content.py
```

Re-run it any time the manuscript changes. The manuscript stays the single source of
truth — nobody hand-edits chapter JSON, ever. (The goblin checked. Nobody.)

Chapter, receipt, and glossary counts are deliberately not recorded here — enumerated
counts rot the moment the book grows. The build prints its own counts every run; trust
the freshest output over any document, including this one.

## ✅ Validation

On Windows, regenerate content and verify the app with:

```powershell
.\update-content.bat
cd app
$env:NODE_ENV='development'
npm run verify
```

[`npm run verify`](app/scripts/verify.cjs) compares the generated and public content, checks pagination, receipt caching, claim links and French corrections, then builds the reader. Image checks, performance budgets and browser smoke tests run against the build.

Before opening a manuscript release PR, run the read-only source comparison
from the website checkout. Pass the private manuscript checkout and repeat
`--chapter` or `--receipt` for the items in the release.

```powershell
python -X utf8 pipeline/check_manuscript_release.py ../datagoblin-private-manuscript --chapter 12 --receipt 108
```

The comparison rebuilds the selected English content in memory and verifies it
against both website copies. It also checks the reviewed French passages and
receipts in the manuscript's `French-Receipts.json`. The rest of the French
translation remains outside the comparison. Use `--website` to check a
disposable copy of the website.

## 📦 What It Produces

| File | Contents |
|---|---|
| `content/book.json` | Title, parts → regions (The Land / The Creatures / The Weather / The Map / The Tools), the TOC, front matter and appendix markdown |
| `content/chapters/chNN.json` | Per chapter: sections, goblin checks, recap bullets, bias label, sources, verify flags |
| `content/receipts.json` | The Receipts Ledger — every claim, its status, and its links |
| `content/glossary.json` | The Loot page's terms |
| `content/traps.json` | The Goblin Trap inventory, authored from the overstatement audit |
| `content/fr/` | The French edition, mirroring all of the above |

## 🗂️ Folder Layout

```
pipeline/       build_content.py, the FR resync and validation tools
content/        generated JSON — committed on purpose; receipts are the point
app/            the React reader, deployed to Vercel
docs/           project brief, maintenance, and the local-storage contract
```

The manuscript, the Receipts Ledger, and the private `Sources/` research captures live
in the separate (private) manuscript repo — never here. Generated JSON crosses over;
sources do not.

## 📚 Documentation

- `AGENTS.md`
- `ROADMAP.md`
- `docs/PROJECT-BRIEF.md`
- `docs/MAINTENANCE.md`
- `docs/local-storage-contract.md`
- `docs/refactor-baseline.md`
- `docs/visual-parity-checklist.md`


## Licence

This repo is dual-licensed. Full terms in [`LICENSE`](LICENSE) (code) and
[`LICENSE-CONTENT.md`](LICENSE-CONTENT.md) (book).

- **Code** — [MIT](LICENSE): the site source, build scripts, and content pipeline.
- **Text** — [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/): free to share and adapt for non-commercial purposes, with attribution to Data Goblin / Alex Yesilcimen and a link back.
- **Data figures** (`app/public/art/figures/`) — CC BY-NC 4.0, same as the text. They are authored editorial work built from the manuscript and the Receipts Ledger.
- **Illustrations** — AI-generated; no copyright is asserted over the generated images (see the in-book "note on the illustrations and marks").
- **Third-party material** — quotations, data, and cited sources remain the property of their original owners and are used under fair dealing with attribution.
- **Commercial use** — ask first. The answer is often yes.
