# MiraLib

**MiraLib** is a C# library that lets a PC drive a console running **Mira**. Its documentation is in `docs/MD/MiraLib`.

> [!NOTE]
> This section documents an old API. Check it exists in your version before relying on it.

```csharp
using MiraLib;
```

## Console management

| Class | Methods |
|---|---|
| `Manage` | `GetListOfConsoles`, `AddConsole(name, ip)`, `RemoveConsole(name)`, `SetCurrentConsole`, `GetCurrentConsole` |
| `UI` | `SelectConsole`, `AddConsole` |
| `Console` | `SetName`, `GetName`, `SetIPAddress`, `GetIPAddress`, `Connect`, `Disconnect`, `SendMessage`, `SendMessageWithResponse`, `RecvMessage` |

## Debugger

`MiraConnection` extensions:

| Method | Role |
|---|---|
| `Attach(pid)` / `Detach(force)` | Attach to a process |
| `GetProcList()` | Process list |
| `GetProcessInfo(pid)` | Details, threads, mappings |
| `ReadMemory(addr, size)` / `WriteMemory(addr, data)` | Memory |
| `Protect(addr, size, prot)` | Protections |
| `Allocate(size)` / `Free(addr, size)` | Allocation |
| `SignalProcess(signal)` | Send a signal |

> [!WARN]
> Attaching to a critical system process, or signalling it, can freeze or crash the console.
