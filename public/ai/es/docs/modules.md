# Módulos del sistema

Many system libraries are not loaded at start-up.

## Sysmodule

```cpp
#include <orbis/Sysmodule.h>

if (sceSysmoduleLoadModule(ORBIS_SYSMODULE_MESSAGE_DIALOG) < 0) {
    // failed
}
```

| Function | Return |
|---|---|
| `sceSysmoduleIsLoaded(id)` | 0 if already loaded |
| `sceSysmoduleLoadModule(id)` | 0 on success |
| `sceSysmoduleUnloadModule(id)` | 0 on success |
| `sceSysmoduleLoadModuleInternal(id)` | Internal modules (net, SSL, HTTP…) |

The [identifier table](/ai/en/sysmodules.md) lists every value in the header.

> [!NOTE]
> An "unresolved NID" crash on the first call into a library often means the matching module was not loaded.
