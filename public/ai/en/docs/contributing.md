# Contributing

The repository accepts pull requests, especially to complete headers and stubs.

## Open work

| Level | Task |
|---|---|
| Beginner (ongoing) | Document the types of `include/orbis/*` prototypes |
| Beginner (ongoing) | Report bugs and requests; write small samples |
| Intermediate | MiraLib bindings for other languages |
| Advanced | 2D/3D GPU rendering |
| Advanced | DOOM port (marked with a question mark) |

## Completing a prototype

```c
// before: known symbol, unknown signature
void sceExampleFunction();

// after
// Description, parameters, return value.
int32_t sceExampleFunction(int32_t handle, OrbisExample *out);
```

Then regenerate this site's reference:

```bash
npm run sync -- ../OpenOrbis-PS4-Toolchain
```

## Links

- [Repository](https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain)
- [OpenOrbis Discord](https://discord.com/invite/GQr8ydn)
