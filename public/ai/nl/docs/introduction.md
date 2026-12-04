# Inleiding

OpenOrbis is een opensource-toolchain om **PS4-homebrew te schrijven zonder de officiële SDK van Sony**. Ze levert de headers, bibliotheekstubs en tools die een met Clang gebouwd programma omzetten in een `eboot.bin`, een `.prx`-bibliotheek of een `.pkg`-pakket.

## Wat de toolchain bevat

| Onderdeel | Rol |
|---|---|
| Headers `include/orbis` | Prototypes en types van de systeembibliotheken (via reverse engineering) |
| Stubs `lib/*.so` | Lege bestanden waartegen de linker symbolen oplost |
| CRT `crt1.o`, `crtlib.o` | Opstartcode voor applicaties en bibliotheken |
| musl en libc++ | C- en C++-standaardbibliotheek, statisch gelinkt |
| `create-fself` | Zet een ELF om in een fake SELF (`eboot.bin` of `.prx`) |
| `create-gp4` | Maakt het `.gp4`-projectbestand |
| `PkgTool.Core`, `PkgEditor` | LibOrbisPkg-tools van maxton: `param.sfo` en `.pkg` |
| `readoelf` | `readelf` voor Sony's aangepaste ELF |
| `samples/` | 18 voorbeeldprogramma's |

## Wat nodig is om het resultaat te draaien

De pakketten zijn niet ondertekend met Sony's sleutels. Ze installeren alleen op een console met **jailbreak**, via het *Debug Menu*. De toolchain zelf bevat geen jailbreak.

## Volwassenheid

De repository noemt zichzelf **bèta**. De headers zijn onvolledig: van veel functies is alleen de naam bekend. De [API-referentie](/llms.txt) maakt dat onderscheid.

## Waar beginnen

1. [Installatie](/ai/nl/docs/installation.md)
2. [Eerste project](/ai/nl/docs/first-project.md)
3. [De buildketen](/ai/nl/docs/pipeline.md)
