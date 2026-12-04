# Introducción

OpenOrbis es una cadena de herramientas de código abierto para escribir **homebrew de PS4 sin el SDK oficial de Sony**. Aporta los headers, los stubs de bibliotecas y las herramientas que convierten un programa compilado con Clang en un `eboot.bin`, una biblioteca `.prx` o un paquete `.pkg`.

## Qué contiene

| Pieza | Función |
|---|---|
| Headers `include/orbis` | Prototipos y tipos de las bibliotecas del sistema (obtenidos por ingeniería inversa) |
| Stubs `lib/*.so` | Archivos ficticios contra los que el enlazador resuelve símbolos |
| CRT `crt1.o`, `crtlib.o` | Código de arranque de aplicaciones y bibliotecas |
| musl y libc++ | Biblioteca estándar de C y C++, enlazadas estáticamente |
| `create-fself` | Convierte un ELF en un SELF falso (`eboot.bin` o `.prx`) |
| `create-gp4` | Genera el archivo de proyecto `.gp4` |
| `PkgTool.Core`, `PkgEditor` | Herramientas LibOrbisPkg de maxton: `param.sfo` y `.pkg` |
| `readoelf` | Equivalente de `readelf` para el ELF modificado de Sony |
| `samples/` | 18 programas de ejemplo |

## Qué hace falta para ejecutar el resultado

Los paquetes no están firmados con las claves de Sony. Solo se instalan en una consola con **jailbreak**, desde el *Debug Menu*. La cadena de herramientas no incluye ningún jailbreak.

## Madurez

El repositorio se declara en **beta**. Las cabeceras están incompletas: muchas funciones solo se conocen por su nombre. La [referencia API](/llms.txt) las distingue.

## Por dónde empezar

1. [Instalación](/ai/es/docs/installation.md)
2. [Primer proyecto](/ai/es/docs/first-project.md)
3. [Cadena de compilación](/ai/es/docs/pipeline.md)
