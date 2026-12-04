# Réseau

## Serveur TCP (sockets BSD)

L'exemple `networking` écoute sur le port **9025** et envoie `hello` à chaque client. Seuls `-lc -lkernel -lc++` sont nécessaires.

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
        printf("Erreur réseau\n");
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

Depuis un ordinateur du même réseau :

```bash
nc IP_DE_LA_PS4 9025
```

## HTTP et HTTPS

L'exemple `net_http` télécharge `https://www.google.com/robots.txt` dans `/data/net_http.txt`. Lier : `-lSceNet -lSceSsl -lSceHttp -lSceSysmodule`.

Ordre des appels :

| Étape | Fonctions |
|---|---|
| Modules | `sceSysmoduleLoadModuleInternal` : `NET`, `HTTP`, `SSL` |
| Initialisation | `sceNetInit`, `sceNetPoolCreate`, `sceSslInit`, `sceHttpInit` |
| Requête | `sceHttpCreateTemplate`, `sceHttpCreateConnectionWithURL`, `sceHttpCreateRequestWithURL`, `sceHttpSendRequest` |
| Réponse | `sceHttpGetStatusCode`, `sceHttpGetResponseContentLength`, `sceHttpReadData` |
| Libération | `sceHttpDelete*`, `sceHttpTerm`, `sceSslTerm`, `sceNetPoolDestroy` |

> [!WARN]
> L'exemple installe un callback SSL qui **accepte tous les certificats**. La connexion est alors vulnérable à une interception. Ne reprends pas ce callback si tu transfères des données sensibles ou du code à exécuter.
