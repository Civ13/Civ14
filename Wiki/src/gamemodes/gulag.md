# Gulag14

```admonish info
**Gulag14** is an RP-TDM map and gamemode (`fixedPreset: Gulag14`, 10–200 players) set in a Soviet labor camp, pitting Soviet guards against multiple prisoner nationalities.
```

## Overview

In **Gulag14**, players spawn either as part of the **Soviet garrison** maintaining order in the camp or as **prisoners** detained inside the compound. Unlike pure King-of-the-Hill TDM matches, Gulag14 blends structured roleplay with camp economy, security, and uprising potential.

The map features brick walls, metal cell doors, iron bars, grimy wood and road flooring, railing barricades, and a **Gulag Commissary** where Roubles can be exchanged for supplies.

## Factions & Roles

### Soviet Garrison (`GulagSoviet`)

The Soviet command structure is responsible for guarding the perimeter, managing prisoner work and cell blocks, and quelling riots or escape attempts.

| Role | Title | Slots | Playtime Requirement | Starting Highlights |
| --- | --- | --- | --- | --- |
| **Captain** (`GulagSovietCaptain`) | *Kapitan* | 1 | 2h Squad Leader (`CivJobsSquadLeader`) | Officer uniform & coat, cap, TT-33 pistol, compass |
| **Sergeant** (`GulagSovietSergeant`) | *Serzhant* | 3 | 2h Enlisted (`CivJobsEnlisted`) | Soviet Sergeant gear; leads squads (`assignSquad: true`) |
| **Guard** (`GulagSovietGuard`) | Guard | 20 | None | Standard camp guard loadout |

- Senior officers can also unlock visual ranks (*Major*, *Staff Sergeant*, *Sergeant Major*) through cumulative Soviet playtime.
- Soviet roles speak with the Russian accent component and display the Soviet faction icon.

### Prisoner Factions

Prisoners are divided into three distinct nationality factions, each with its own faction icon and up to 30 slots:

| Faction | Role ID | Original Title | Slots |
| --- | --- | --- | --- |
| **German Prisoners** | `GulagPrisonerGerman` | *Nemetskiy plennik* | 30 |
| **Ukrainian Prisoners** | `GulagPrisonerUkrainian` | *Ukrainskiy plennik* | 30 |
| **Polish Prisoners** | `GulagPrisonerPolish` | *Polskiy plennik* | 30 |

All prisoners spawn with `GulagPrisonerGear`:

- Gulag prisoner uniform
- Black shoes
- **Roubles** in their pocket

## Economy & the Gulag Commissary

**Roubles** are the currency of the camp (stacking up to 100 and tagged `CivMoney`).

- **Gulag Commissary** (`GulagCommissary`): A market-stall lathe station that requires no power and accepts **Roubles** (`CivMoney`) directly into its material storage.
- **Current Stock**:
  - **Nutribrick** (`FoodSnackNutribrick`) — **15 Roubles** (0.5s dispense time)
- Additional commissary items are planned as the gamemode continues to expand.

## Gameplay & Roleplay Tips

- **For Guards:** Coordinate through your Captain and Sergeants. Watch cell doors, barred windows, and camp bottlenecks; maintain escalation rules when handling unruly prisoners unless a violent uprising is underway.
- **For Prisoners:** Manage your hunger using Roubles at the commissary, build alliances within or across the German, Ukrainian, and Polish blocks, and follow the [Server Rules](../rules/rules.md) regarding escalation and roleplay.
- **Movement & Teleporters:** Teleporters in the camp automatically cancel active entity dragging to prevent exploits.
