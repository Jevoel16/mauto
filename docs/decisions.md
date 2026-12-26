# Decisions

## The output is a .mrpack

**Problem:** a player needs one thing to load.
**Options:** write into the official launcher's folder, zip a full `.minecraft` folder, or build a `.mrpack`.
**Choice:** `.mrpack`. The Modrinth App and Prism Launcher both import it and handle Java, Fabric and the downloads.
**Trade-off:** the official launcher can't open it.

## Modrinth files are linked, not copied

**Problem:** mods and packs are large, and their authors choose the license.
**Options:** put the jars in the pack, or link to them.
**Choice:** link, with the hashes Modrinth gives. The pack stays a few KB, and authors keep their downloads.
**Trade-off:** if an author deletes a version, the pack needs a new `lock`.

## A lock file

**Problem:** "the newest version" changes from day to day, so a working pack could break on its own.
**Choice:** `lock` picks the versions once and saves them. `build` reads that file and never goes online.
**Trade-off:** one more command after changing the mod list. `build` stops if it was forgotten.

## Small changes are data, not Java

**Problem:** some recipes, loot or names have to be made by hand.
**Options:** a datapack each world has to add, a Java mod, or a mod with only data in it.
**Choice:** the last one. Fabric loads data and assets from any jar, so mauto zips `tweaks/` with a generated `fabric.mod.json`. No Gradle or compile step.
**Trade-off:** no new behaviour that needs code. Java mods can be added when an instance needs one.

## Fabric and Minecraft 1.21.1 by default

**Problem:** mods only work with one loader and usually a few Minecraft versions.
**Options:** Fabric, NeoForge or both, on 1.21.1 or the newest release.
**Choice:** Fabric only. On 2026-12-26 Modrinth listed about 21,000 Fabric mods for 1.21.1 and about 4,800 for 26.4.1. The version can be changed for each instance.
**Trade-off:** mods made only for NeoForge are out of reach.
