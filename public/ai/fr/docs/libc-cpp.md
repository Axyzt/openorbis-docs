# libc, libc++ et logs

Les applications se lient statiquement à un fork de **musl** (libc) et, en C++, à **libc++** de LLVM.

## Lier

```makefile
LIBS := -lc -lkernel -lc++
```

Le `libc++.a` distribué regroupe libunwind, libc++abi et libc++. Les fonctions intégrées de compiler-rt sont fusionnées dans `libc.a`.

## Ce qui fonctionne

- E/S standard (`printf`, `fopen`), allocation, chaînes ;
- sockets BSD (`socket`, `bind`, `accept`) ;
- TLS (depuis v0.5.1) ;
- `std::thread`, `std::mutex` (depuis v0.5) ;
- exceptions C++ (depuis v0.5.2) ;
- `std::cout` (corrigé en v0.5.2).

## Particularités

- **Désactive le tampon de stdout** : `setvbuf(stdout, NULL, _IONBF, 0);`
- musl passe par libkernel plutôt que par des appels système directs (v0.5.2).
- Plusieurs différences entre musl/Linux et FreeBSD ont été corrigées (`sockaddr`, `AF_INET6`, `pipe()`). Mets ton toolchain à jour si le réseau se comporte étrangement.
- `main` ne doit pas retourner : termine par une boucle.

## Journalisation avec DEBUGLOG

`samples/_common/log.h` fournit une macro en flux qui préfixe le nom de la fonction :

```cpp
#include <sstream>
#include "log.h"

std::stringstream debugLogStream;   // à définir une fois

int main()
{
    setvbuf(stdout, NULL, _IONBF, 0);
    DEBUGLOG << "Valeur : " << 42;
    for (;;);
}
```

## Notifications à l'écran

Pratique pour déboguer sans console de sortie (issu de l'exemple `trophies`) :

```cpp
#include <stdarg.h>
#include <stdio.h>
#include <string.h>
#include <orbis/libkernel.h>

static void notify(const char *fmt, ...)
{
    OrbisNotificationRequest req;
    memset(&req, 0, sizeof(req));

    va_list args;
    va_start(args, fmt);
    vsnprintf(req.message, sizeof(req.message), fmt, args);
    va_end(args);

    req.type = OrbisNotificationRequestType::NotificationRequest;
    req.targetId = -1;
    req.useIconImageUri = 1;
    strcpy(req.iconUri, "cxml://psnotification/tex_icon_champions_league");

    sceKernelSendNotificationRequest(0, &req, sizeof(req), 0);   // sizeof(req) vaut 3120
}
```
