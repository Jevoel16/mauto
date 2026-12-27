<a id="top"></a>

<h1 align="center">Mauto</h1>
<p align="center">Builds Minecraft modpacks from a prompt, using Modrinth first.</p>

<p align="center">
  <a href="https://github.com/Jevoel16/mauto/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Jevoel16/mauto/ci.yml?branch=main&label=CI&style=flat" alt="CI"></a>
  <img src="https://img.shields.io/badge/version-0.1.0-blue?style=flat" alt="Version 0.1.0">
  <img src="https://img.shields.io/badge/platform-Minecraft%20Java-lightgrey?style=flat" alt="Platform: Minecraft Java Edition">
  <img src="https://img.shields.io/badge/TypeScript-6-blue?style=flat" alt="TypeScript 6">
</p>

<p align="center">
  <a href="#about">About</a> · <a href="#features">Features</a> · <a href="#tech-stack">Tech Stack</a> · <a href="#architecture">Architecture</a> · <a href="#getting-started">Getting Started</a> · <a href="#usage">Usage</a>
</p>

---

## About

I describe a Minecraft game and Claude builds an instance I can load. It looks for each feature on Modrinth, then makes only what's missing. I built this to try modpack ideas without spending an evening matching versions. Design choices are in [docs/decisions.md](docs/decisions.md).

## Features

- Gives you one `.mrpack` file that the Modrinth App or Prism Launcher imports.
- Searches Modrinth for mods, resource packs and shaders that fit the Minecraft version.
- Adds the mods that other mods need, and stops when two don't work together.
- Keeps the same versions until you ask for new ones.
- Turns your own recipes, loot, names and textures into a small mod with no Java code.

## Tech Stack

TypeScript 6.0.3 · Node.js 26 · fflate 0.8.4 · Modrinth API v2 · Fabric

## Architecture

```mermaid
flowchart LR
  Me[My prompt] --> Claude[Claude: mauto skill]
  Claude --> Files[instances/name: brief, mod list, tweaks]
  Files --> Lock[mauto lock]
  Modrinth[Modrinth API] --> Lock
  Fabric[Fabric API] --> Lock
  Lock --> Build[mauto build]
  Files --> Build
  Build --> Pack[build/name.mrpack]
  Pack --> App[Modrinth App]
```

How downloads are checked is in [docs/security.md](docs/security.md).

## Getting Started

Needs Node.js 26 or newer, Claude Code and the Modrinth App. The app and skill steps are in [docs/setup.md](docs/setup.md).

```powershell
git clone https://github.com/Jevoel16/mauto.git
cd mauto
npm install
node src/cli.ts build template
```

## Usage

In Claude, describe the game: "make a cozy farming world with seasons and a small village to rebuild". Claude writes the brief, picks the mods, adds what's missing and builds `build/<name>.mrpack`. Import that file in the Modrinth App and press Play.

Playing Deep Expedition, the first pack? The [guide website](https://jevoel16.github.io/mauto/) shows what to do in order and lets you tick off goals. The [full player guide](docs/deep-expedition-guide.md) has every detail. Both cover version 1.2.0. Version 2.1.0 is an early test version with quests, roads and magic: build it with `node src/cli.ts build deep-expedition` and read its [brief](instances/deep-expedition/brief.md).

Hourfall, the second pack, is an early test version: pick a class, prepare for one hour, then fight the boss with what you gathered. Build it with `node src/cli.ts build hourfall`. Its [brief](instances/hourfall/brief.md) lists the classes and relics.

<details>
<summary>Commands</summary>

| Command                          | What it does                                                  |
| -------------------------------- | ------------------------------------------------------------- |
| `node src/cli.ts search <words>` | Search Modrinth; `--type`, `--mc` and `--limit` narrow it     |
| `node src/cli.ts new <name>`     | Copy the template to `instances/<name>/`                      |
| `node src/cli.ts lock <name>`    | Pick versions and dependencies, saved in `instance.lock.json` |
| `node src/cli.ts build <name>`   | Write `build/<name>.mrpack`                                   |

</details>

<details>
<summary>Project structure</summary>

| Folder       | What's in it                                |
| ------------ | ------------------------------------------- |
| `instances/` | One folder per instance                     |
| `template/`  | The starting point copied for each instance |
| `src/`       | The CLI                                     |
| `test/`      | Tests                                       |
| `docs/`      | Setup, decisions, security and the skill    |

</details>

<p align="right"><a href="#top">Back to top</a></p>
