---
name: civ14-wiki-maintenance
description: Keep Civ14's mdBook wiki (`Wiki/`) synchronized with the live state of the game whenever PRs add or change gamemodes, maps, crafting, metallurgy, farming, brewing, construction, medical, combat, YAML prototypes, radios, or player rules.
---

# Civ14 Wiki Maintenance

Keep `Wiki/` accurate and synchronized with the live state of `Civ13/Civ14`. The wiki is built with mdBook and deployed automatically to GitHub Pages on pushes to `master` via `.github/workflows/wiki.yml`.

## When to Trigger

Update `Wiki/src/` (and `Wiki/src/SUMMARY.md` when adding, moving, or removing pages) **in the same PR** whenever a change adds, removes, or modifies:

- **Gamemodes & maps**: presets, game rules, map pools, factions, economies, or spawn/role layouts (`Resources/Prototypes/game_presets.yml`, `Resources/Prototypes/GameRules/`, `Resources/Prototypes/Maps/`, `Resources/Prototypes/Civ14/Roles/`, `Content.Shared/Civ14/CivFactions/`, `Content.Shared/Civ14/CivTDMFactions/`)
- **Crafting, metallurgy & construction**: recipes, stations, tools, materials, kilns, bloomeries, blast furnaces, steel/glassmaking, structures, or barricades (`Resources/Prototypes/Civ14/Recipes/`, `Resources/Prototypes/Recipes/`, `Content.Server/Civ14/Crafting/`, `Content.Shared/Civ14/Crafting/`, `Content.Shared/Civ14/Barricade/`, `Content.Shared/Construction/`)
- **Farming, brewing & gathering**: crops, seeds, composting, livestock spawners, reagents, fermentation/brewing, rocks, dirt, or branches (`Resources/Prototypes/Hydroponics/`, `Resources/Prototypes/Reagents/`, `Resources/Prototypes/Chemistry/`, `Content.Server/Civ14/Farming/`, `Content.Server/Civ14/Composting/`, `Content.Server/Civ14/Gathering/`, `Content.Server/Civ14/Spawners/`, `Content.Server/Civ14/Kitchen/`)
- **Medical & combat**: damage/healing mechanics, weapons, mortars, armor, explosives, or status effects (`Resources/Prototypes/Civ14/Entities/`, `Resources/Prototypes/Civ14/explosion.yml`, `Resources/Prototypes/Damage/`, `Resources/Prototypes/status_effects.yml`)
- **Radios & communications**: channel names, frequencies, keycodes, or faction headsets (`Resources/Prototypes/radio_channels.yml`, `Content.Shared/Radio/`, `Content.Server/Radio/`)
- **Player rules & onboarding**: server rules, launcher/connection steps, or mapping/contributing workflows (`Wiki/src/rules/rules.md`, `Wiki/src/guides/playing.md`, `Wiki/src/mapping.md`, `Wiki/src/contributing.md`)

## Wiki Page Map

| Game Area | Primary Wiki Page(s) |
| --- | --- |
| Landing page & highlights | `Wiki/src/index.md` |
| Navigation / table of contents | `Wiki/src/SUMMARY.md` |
| Server & player rules | `Wiki/src/rules/rules.md` |
| Joining, launcher & controls | `Wiki/src/guides/playing.md`, `Wiki/src/guides/starter_guide.md` |
| Crafting & tools | `Wiki/src/guides/guide_to_crafting.md` |
| Construction & structures | `Wiki/src/guides/guide_to_construction.md` |
| Farming, brewing & composting | `Wiki/src/guides/guide_to_farming.md` |
| Metallurgy, steel & glass | `Wiki/src/guides/guide_to_metallurgy.md` |
| Medical | `Wiki/src/guides/guide_to_medical.md` |
| Combat, mortars & radios | `Wiki/src/guides/guide_to_combat.md` |
| Gamemodes & maps | `Wiki/src/gamemodes/nomads.md`, `tdm.md`, `gulag.md`, `valley.md`, `aotd.md` |
| Mapping & wiki contributing | `Wiki/src/mapping.md`, `Wiki/src/contributing.md` |

## Grounding & Formatting Rules

1. **Ground every claim in live code and YAML**:
   - Verify recipe inputs/outputs, item names, tool qualities, radio frequencies, map/preset names, faction rosters, and C# behavior directly against `Resources/Prototypes/` (especially `Resources/Prototypes/Civ14/`) and `Content.Shared/` / `Content.Server/`.
   - Do not guess values or copy outdated Civ13 or upstream SS14 details without confirming they exist in Civ14.
2. **Keep `SUMMARY.md` and `index.md` in sync**:
   - Register every new page in `Wiki/src/SUMMARY.md` under the appropriate section (`Meta`, `Guides`, or `Gamemodes`).
   - Update `Wiki/src/index.md` topic cards or highlights when adding a major gamemode, guide, or mechanic.
3. **Preserve mdBook theme & CI compatibility (`Wiki/book.toml`, `.github/workflows/wiki.yml`)**:
   - CI builds with `mdbook@0.4.36` plus `mdbook-admonish`, `mdbook-linkcheck`, `mdbook-template`, `mdbook-emojicodes`, and `mdbook-embedify`. Keep markdown and admonitions (` ```admonish note|tip|warning `) compatible with this stack.
   - Prefer standard Markdown over raw HTML. On `Wiki/src/index.md`, reuse the existing `.wiki-*` classes defined in `Wiki/theme/civ14.css` instead of adding inline styles.
   - `Wiki/scripts/nav-additions.js` generates the right-rail "On this page" TOC from page headings, wraps tables in `.wiki-table-wrap`, builds breadcrumbs from `SUMMARY.md` part titles, and maps top-level sidebar part titles via `partPages`. If you add or rename a top-level part in `Wiki/src/SUMMARY.md`, update `partPages` in `Wiki/scripts/nav-additions.js` to match.
   - Store local screenshots in `Wiki/src/images/` or reference in-repo sprites via `https://raw.githubusercontent.com/Civ13/Civ14/refs/heads/master/Resources/Textures/<path>`.
   - Never commit the generated `Wiki/book/` directory.
4. **Enforce LF (`\n`) line endings**:
   - `.github/workflows/check-crlf.yml` runs `Tools/check_crlf.py` on all non-draft PRs and fails if any tracked text file contains CRLF (`\r\n`).
   - Always save edited and new files under `Wiki/`, `.agents/`, and repo root with LF line endings and a trailing newline.

## Local Verification

Run these checks before committing and opening a PR:

### 1. Build the Wiki and Run Linkcheck

`Wiki/book.toml` configures `[output.linkcheck]`, so `mdbook build` runs both HTML generation and `mdbook-linkcheck`.

**Windows (PowerShell, from repo root):**
```powershell
Push-Location Wiki
$env:PATH = "$PWD;$env:PATH"
.\mdbook.exe build
Pop-Location
```

**Linux / macOS (matching `.github/workflows/wiki.yml`):**
```bash
cd Wiki && mdbook build
# or, when mdbook and its plugins are on PATH:
mdbook build Wiki
```

Review the build output for preprocessor errors, missing `SUMMARY.md` targets, or broken relative links reported by `mdbook-linkcheck`, and remove `Wiki/book/` if untracked output is left behind (it is gitignored or must stay untracked).

### 2. Verify LF Line Endings

**Full repo check (matches `.github/workflows/check-crlf.yml`):**
```bash
python3 Tools/check_crlf.py
```

**Targeted check on modified/added files (Windows PowerShell):**
```powershell
python -c "import pathlib, sys; bad = [p for p in sys.argv[1:] if b'\r\n' in pathlib.Path(p).read_bytes()]; print('CRLF:', bad); sys.exit(1 if bad else 0)" AGENTS.md .agents/skills/civ14-wiki-maintenance/SKILL.md
```
