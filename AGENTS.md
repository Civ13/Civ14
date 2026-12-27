# Civ14 Agent Instructions

This repository (`Civ13/Civ14`) contains the Civilization 14 game codebase (built on Space Station 14 / Robust Toolbox) and its mdBook wiki under `Wiki/`.

## Wiki Synchronization Rule

Whenever a PR adds or changes player-facing content—including gamemodes, maps, crafting, metallurgy, farming, brewing, construction, medical, combat, YAML prototypes, radio channels, or server/player rules—you MUST update the corresponding pages under `Wiki/src/` (and `Wiki/src/SUMMARY.md` when adding or renaming pages) in the **same PR** so the published wiki stays synchronized with the live state of Civ14.

Follow the repo-local skill [`.agents/skills/civ14-wiki-maintenance/SKILL.md`](.agents/skills/civ14-wiki-maintenance/SKILL.md) for:
- Grounding wiki content against live YAML prototypes and C# systems
- Maintaining `Wiki/theme/civ14.css` and `Wiki/scripts/nav-additions.js` compatibility with `.github/workflows/wiki.yml`
- Running local mdBook build, linkcheck, and LF line-ending verification before pushing

## Repository Hygiene

- **LF line endings only**: `.github/workflows/check-crlf.yml` runs `Tools/check_crlf.py` on every non-draft PR and fails on any `\r\n` (CRLF) in tracked text files. Verify LF endings before committing.
- **Do not commit generated wiki artifacts**: `Wiki/book/` is built by CI (`.github/workflows/wiki.yml`) and must not be committed.
- **Do not update submodules unintentionally**: `.github/workflows/no-submodule-update.yml` guards against accidental `RobustToolbox` submodule changes.
- **Validate YAML changes**: When editing `Resources/Prototypes/**`, keep prototype YAML valid for `.github/workflows/yaml-linter.yml`.
