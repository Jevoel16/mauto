# Security

- **No accounts or secrets.** Reading from Modrinth needs no key, so there is none to leak. Publishing happens by hand.
- **Only Modrinth files.** `lock` refuses a download link outside `cdn.modrinth.com` and a file name that could leave its folder.
- **Hashes.** Each file's SHA-1 and SHA-512 go in the pack, so the launcher can reject a changed download.
- **Mods are code.** A mod can do anything the player's account can. Modrinth reviews projects, but mauto doesn't scan them.
- **Small dependency list.** The only runtime package is `fflate`, which writes the zip. CI runs `npm audit`.
