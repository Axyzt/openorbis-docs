# libc, libc++ and logs

Applications link statically against a fork of **musl** (C library) and, in C++, against LLVM's **libc++**.

## Linking

```makefile
LIBS := -lc -lkernel -lc++
```

The shipped `libc++.a` bundles libunwind, libc++abi and libc++. compiler-rt builtins are merged into `libc.a`.

## What works

- standard I/O (`printf`, `fopen`), allocation, strings;
- BSD sockets (`socket`, `bind`, `accept`);
- TLS (since v0.5.1);
- `std::thread`, `std::mutex` (since v0.5);
- C++ exceptions (since v0.5.2);
- `std::cout` (fixed in v0.5.2).

## Quirks

- **Disable stdout buffering**: `setvbuf(stdout, NULL, _IONBF, 0);`
- musl goes through libkernel rather than direct system calls (v0.5.2).
- Several musl/Linux versus FreeBSD differences have been fixed (`sockaddr`, `AF_INET6`, `pipe()`). Update your toolchain if networking behaves oddly.
- `main` must not return: end with a loop.

## Logging with DEBUGLOG

`samples/_common/log.h` provides a stream macro that prefixes the function name:

```cpp
#include <sstream>
#include "log.h"

std::stringstream debugLogStream;   // define once

int main()
{
    setvbuf(stdout, NULL, _IONBF, 0);
    DEBUGLOG << "Value: " << 42;
    for (;;);
}
```

## On-screen notifications

Handy for debugging without a console output (from the `trophies` sample):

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

    sceKernelSendNotificationRequest(0, &req, sizeof(req), 0);   // sizeof(req) is 3120
}
```
