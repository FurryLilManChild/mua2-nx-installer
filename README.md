# mua2-nx installer

The web installer for mua2-nx, Marvel: Ultimate Alliance 2 for the Nintendo Switch. Installer 1.0; it installs
mua2-nx 0.5.0.

**Open the installer:** https://furrylilmanchild.github.io/mua2-nx-installer/

The page makes the whole Switch package from your own copy of the game, in your browser. It needs your Xbox 360 disc
of Marvel: Ultimate Alliance 2 as an `.iso`, or the folder it was extracted to. Nothing is uploaded: your game files
are read on your computer and the package is saved to your downloads. This repository holds no game data.

## Steps

1. Open the installer in Chrome or Edge on a computer (about 8 GB of free disk space is needed for the download).
2. Pick your game folder or `.iso`. If you own the game's downloadable content (Juggernaut, More Awesome Characters),
   add its Xbox 360 packages in the DLC step; it is optional. Leave the other options at their defaults. The page
   translates and compiles the game's shaders, then saves `mua2-nx.zip` (about 7 GB).
3. Unzip it onto the root of your Switch's SD card. It makes `switch/mua2-nx/` with the game inside.
4. Start `mua2-nx.nro` through a Sphaira forwarder (recommended: four CPU cores from its second start) or with title
   takeover (hold R while opening a game). Not from the Album.

The `README.md` inside the package covers the port menu, the settings and the known issues.

## About

The installer is a fork of ChanseyIsTheBest's renut_nx_ultimate_installer, with Marvel: Ultimate Alliance 2's
`game.json`, its shader records and a reader for the game's IGA archives. `INSTALLER_BASE.md` is the base installer's
own documentation: how the page works and how a port's release is made. Licensed under the GPL-3.0 (`LICENSE`); the
licenses of the parts it uses are in `NOTICES.md`. The port's source is at
https://github.com/FurryLilManChild/MUA2-nx.

Marvel: Ultimate Alliance 2 is a trademark of Marvel and Activision. Not affiliated with or endorsed by Marvel,
Activision, Microsoft or Nintendo.
