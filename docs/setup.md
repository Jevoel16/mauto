# Setup

## 1. The project

```powershell
npm install
```

## 2. Modrinth App

1. Download it from [modrinth.com/app](https://modrinth.com/app) and install it.
2. Sign in with the Microsoft account that owns Minecraft: Java Edition.

The app downloads the mods, Fabric and the right Java version for each instance.

## 3. Check that it works

```powershell
node src/cli.ts build template
```

In the app, press **+**, import from file and choose `build\MautoTemplate-v1.0.0.mrpack`. Start it and make a world. In survival, smelting rotten flesh gives leather. That recipe comes from the template's own tweak, so if it works, both halves of mauto do.

## 4. The skill

The skill is a copy of [mauto-skill.md](mauto-skill.md). After changing that file, copy it again:

```powershell
Copy-Item docs\mauto-skill.md $HOME\.claude\skills\mauto\SKILL.md
```
