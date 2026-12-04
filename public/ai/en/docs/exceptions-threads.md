# Exceptions and threads

## Enable exceptions

```makefile
EXTRAFLAGS := -fexceptions -fcxx-exceptions
```

```cpp title="exceptions" sample
#include <stdexcept>
#include "log.h"

std::stringstream debugLogStream;

void do_throw() { throw std::runtime_error("Catch me if you can. :p"); }

int main()
{
    setvbuf(stdout, NULL, _IONBF, 0);
    try {
        do_throw();
    } catch (const std::exception &e) {
        DEBUGLOG << "Caught: " << e.what();
    }
    for (;;);
}
```

## Threads

```cpp title=from the "threading" sample
#include <thread>
#include <mutex>
#include <sstream>
#include <orbis/libkernel.h>

std::mutex mtx;
std::stringstream out;

void worker(char id)
{
    for (int i = 0; i < 10; i++) {
        {
            std::lock_guard<std::mutex> lock(mtx);
            out << "Thread " << id << ": " << i << "\n";
        }
        sceKernelUsleep(200000);
    }
}

int main()
{
    std::thread a(worker, 'A');
    std::thread b(worker, 'B');
    a.join();
    b.join();
    for (;;);
}
```

> [!NOTE]
> The original sample reads the shared stream from the drawing loop without locking the mutex. In your code, protect the read too.

libkernel also exposes the native `scePthread*` API (`scePthreadCreate` and friends).
