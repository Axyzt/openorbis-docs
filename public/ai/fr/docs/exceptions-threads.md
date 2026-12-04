# Exceptions et threads

## Activer les exceptions

```makefile
EXTRAFLAGS := -fexceptions -fcxx-exceptions
```

```cpp title=exemple « exceptions »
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
        DEBUGLOG << "Attrapée : " << e.what();
    }
    for (;;);
}
```

## Threads

```cpp title=extrait de « threading »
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
            out << "Thread " << id << " : " << i << "\n";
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
> L'exemple d'origine lit le flux partagé depuis la boucle de dessin sans verrouiller le mutex. Dans ton code, protège aussi la lecture.

libkernel expose en plus l'API native `scePthread*` (`scePthreadCreate`, etc.).
