# Guide to Farming, Brewing & Livestock

Growing crops, composting fertilizer, brewing beverages, and maintaining livestock form the backbone of any lasting settlement in [Nomads](../gamemodes/nomads.md).

## Farming Tools

| Tool | Purpose |
| --- | --- |
| **Knife** | Harvests mature crops and collects wild seeds from bushes. Can be crafted from bone, stone, or metal. |
| **Plough** | Tills grass (first use) and dirt (second use) into farmland. Works on dirt, snowy dirt, and jungle floodplains (shovel snow first on snowy grass). Cannot plough infertile soil or permafrost. An iron plough tills faster. |
| **Seeds** | Found wild, gathered by using a knife on bushes, or harvested from mature plants (including wheat, **barley**, food crops, and medicinal herbs). |
| **Hoe** | Clears weeds from planted plots so crops do not die prematurely. |

![knife](https://raw.githubusercontent.com/Civ13/Civ14/refs/heads/master/Resources/Textures/Objects/Weapons/Melee/kitchen_knife.rsi/icon.png) ![plough](https://raw.githubusercontent.com/Civ13/Civ14/refs/heads/master/Resources/Textures/Civ14/Objects/items.rsi/plough.png) ![seeds](https://raw.githubusercontent.com/Civ13/Civ14/refs/heads/master/Resources/Textures/Civ14/Objects/Farming/seeds.rsi/seeds_old.png) ![hoe](https://raw.githubusercontent.com/Civ13/Civ14/refs/heads/master/Resources/Textures/Objects/Tools/Hydroponics/hoe.rsi/icon.png)

## Watering & Soil Nutrition

### Watering

Crops consume water over time (roughly 15 units/minute depending on species and climate) and wither if water hits zero.

-   **Natural Irrigation:** Plough fields within **two tiles of fresh water** (rivers, lakes, puddles—never saltwater) for automatic watering.
-   **Manual Watering:** Carry fresh water in buckets or barrels and splash it onto the ploughed soil tile (not the plant itself).
-   **Rain:** Rainwaters fields at roughly 20 units/minute.

### Soil Nutrition & Composting

Freshly ploughed soil starts at **0 nutrition**. Examine soil up close to inspect its water and nutrition levels.

-   **Manure:** Livestock and wild animals periodically drop manure that restores soil nutrition (fertilizer grants **50 nutrition**).
-   **Compost Bin** (`CompostBin`, 10 Wood): Turns organic scraps into fertilizer over **10 seconds**.
    -   **Accepted Inputs:** Fruit, Eggs, Meat, Bread, Pizza, Cheese, and items tagged `Compostable`.
    -   Invalid items are cleanly rejected without consuming them, and finished fertilizer stays safely stored in the bin if your hands are full when attempting to collect it.
    -   Fertilizer can also be used as fuel in ovens and firepits.

## Severe Weather

-   **Blizzards** freeze and kill exposed crops.
-   **Heatwaves** accelerate crop water consumption.
-   **Sandstorms** destroy crops in arid biomes.

## Brewing (Beer & Ale)

Civ14 includes a multi-step fermentation chain for producing **Beer** (from wheat flour) and **Ale** (from **barley** flour).

### 1. Build Your Brewing Equipment

| Structure | Construction Cost | Min. Age | Purpose |
| --- | --- | --- | --- |
| **Fermentation Starter Jar** (`StarterJar`) | 2 Glass | Age 0 | Cultures **Yeast** (`ReagentContainerYeast`) in 10s |
| **Brewing Barrel** (`BrewingBarrel`) | 12 Wood Planks | Age 0 | Mixes and ferments **Beer** and **Ale** |

```admonish tip
Need glass for a Fermentation Starter Jar? Dig **sand** with a shovel and smelt it in a **Stone Kiln**—see the [Guide to Metallurgy & Glass](guide_to_metallurgy.md#sand--glass).
```

### 2. Culture Yeast

Place **Fruit**, **Bread**, or **Wheat** into a **Fermentation Starter Jar**. After **10 seconds**, collect the resulting **Yeast** container (5 units of Yeast).

### 3. Ferment Beer or Ale

Add water, flour, and yeast to a **Brewing Barrel** (`Fermentation` mixer):

| Drink | Reactants | Output |
| --- | --- | --- |
| **Beer** | 20 Water + 10 Flour + 1 Yeast | 20 Beer |
| **Ale** | 20 Water + 10 **Barley Flour** + 1 Yeast | 20 Ale |

Grow **barley** from barley seeds just like wheat, then mill it into **barley flour** to brew ale.

## Livestock & Wildlife Spawners

Nomads maps populate respawning wildlife across biomes (`animal_spawners.yml`):

-   **Livestock & Milk Producers:** **Cows** and **Goats** have dedicated spawners—keep females alive and use a wooden **bucket** on Help intent to milk them continuously without needing to boil the milk.
-   **Prey & Farm Animals:** **Rabbits**, **Chickens**, **Deer**, and **Pigs** provide meat, bones, leather, and eggs.
-   **Predator Dens:** Watch out for cave dens spawning **Bears**, **Grey Wolves**, and **Sabertooths**—keep pastures and farms well away from active dens.
