# Modules système

Beaucoup de bibliothèques système ne sont pas chargées au démarrage.

## Sysmodule

```cpp
#include <orbis/Sysmodule.h>

if (sceSysmoduleLoadModule(ORBIS_SYSMODULE_MESSAGE_DIALOG) < 0) {
    // échec
}
```

| Fonction | Retour |
|---|---|
| `sceSysmoduleIsLoaded(id)` | 0 si déjà chargé |
| `sceSysmoduleLoadModule(id)` | 0 si succès |
| `sceSysmoduleUnloadModule(id)` | 0 si succès |
| `sceSysmoduleLoadModuleInternal(id)` | Modules internes (réseau, SSL, HTTP…) |

La [table des identifiants](/ai/fr/sysmodules.md) liste toutes les valeurs du header.

> [!NOTE]
> Un plantage « unresolved NID » au premier appel d'une bibliothèque signifie souvent que le module correspondant n'a pas été chargé.
