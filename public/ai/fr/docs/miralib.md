# MiraLib

**MiraLib** est une bibliothèque C# permettant à un PC de piloter une console équipée de **Mira**. La documentation se trouve dans `docs/MD/MiraLib`.

> [!NOTE]
> Cette partie documente une API ancienne. Vérifie sa présence dans ta version avant de t'en servir.

```csharp
using MiraLib;
```

## Gestion des consoles

| Classe | Méthodes |
|---|---|
| `Manage` | `GetListOfConsoles`, `AddConsole(name, ip)`, `RemoveConsole(name)`, `SetCurrentConsole`, `GetCurrentConsole` |
| `UI` | `SelectConsole`, `AddConsole` |
| `Console` | `SetName`, `GetName`, `SetIPAddress`, `GetIPAddress`, `Connect`, `Disconnect`, `SendMessage`, `SendMessageWithResponse`, `RecvMessage` |

## Débogueur

Extensions de `MiraConnection` :

| Méthode | Rôle |
|---|---|
| `Attach(pid)` / `Detach(force)` | S'attacher à un processus |
| `GetProcList()` | Liste des processus |
| `GetProcessInfo(pid)` | Détails, threads, mappages |
| `ReadMemory(addr, size)` / `WriteMemory(addr, data)` | Mémoire |
| `Protect(addr, size, prot)` | Protections |
| `Allocate(size)` / `Free(addr, size)` | Allocation |
| `SignalProcess(signal)` | Envoyer un signal |

> [!WARN]
> S'attacher à un processus système critique, ou lui envoyer un signal, peut figer ou planter la console.
