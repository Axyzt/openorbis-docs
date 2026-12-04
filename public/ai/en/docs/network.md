# Network

## TCP server (BSD sockets)

The `networking` sample listens on port **9025** and sends `hello` to each client. Only `-lc -lkernel -lc++` are needed.

```cpp
#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <sys/socket.h>

int main()
{
    setvbuf(stdout, NULL, _IONBF, 0);

    int server = socket(AF_INET, SOCK_STREAM, 0);
    sockaddr_in addr;
    memset(&addr, 0, sizeof(addr));
    addr.sin_family = AF_INET;
    addr.sin_addr.s_addr = htonl(INADDR_ANY);
    addr.sin_port = htons(9025);

    if (server < 0 || bind(server, (sockaddr *)&addr, sizeof(addr)) != 0 || listen(server, 5) != 0) {
        printf("Network error\n");
        for (;;);
    }

    for (;;) {
        int client = accept(server, NULL, NULL);
        if (client < 0) continue;
        const char msg[] = "hello\n";
        write(client, msg, sizeof(msg) - 1);
        close(client);
    }
}
```

From a computer on the same network:

```bash
nc PS4_IP 9025
```

## HTTP and HTTPS

The `net_http` sample downloads `https://www.google.com/robots.txt` into `/data/net_http.txt`. Link: `-lSceNet -lSceSsl -lSceHttp -lSceSysmodule`.

Call order:

| Step | Functions |
|---|---|
| Modules | `sceSysmoduleLoadModuleInternal`: `NET`, `HTTP`, `SSL` |
| Initialisation | `sceNetInit`, `sceNetPoolCreate`, `sceSslInit`, `sceHttpInit` |
| Request | `sceHttpCreateTemplate`, `sceHttpCreateConnectionWithURL`, `sceHttpCreateRequestWithURL`, `sceHttpSendRequest` |
| Response | `sceHttpGetStatusCode`, `sceHttpGetResponseContentLength`, `sceHttpReadData` |
| Release | `sceHttpDelete*`, `sceHttpTerm`, `sceSslTerm`, `sceNetPoolDestroy` |

> [!WARN]
> The sample installs an SSL callback that **accepts every certificate**. The connection is then open to interception. Do not reuse this callback if you transfer sensitive data or code to be executed.
