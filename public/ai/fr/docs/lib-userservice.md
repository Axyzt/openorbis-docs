# UserService

Utilisateurs du système. Header : `orbis/UserService.h`, types dans `orbis/_types/user.h`.

## Constantes

| Constante | Valeur |
|---|---|
| `ORBIS_USER_SERVICE_USER_ID_SYSTEM` | `0xFF` |
| `ORBIS_USER_SERVICE_USER_ID_INVALID` | -1 |
| `ORBIS_USER_SERVICE_MAX_LOGIN_USERS` | 4 |
| `ORBIS_USER_SERVICE_MAX_USER_NAME_LENGTH` | 16 |
| `ORBIS_KERNEL_PRIO_FIFO_HIGHEST` | `0x100` |
| `ORBIS_KERNEL_PRIO_FIFO_NORMAL` | `0x2BC` |
| `ORBIS_KERNEL_PRIO_FIFO_LOWEST` | `0x2FF` |

## Fonctions

```c
int sceUserServiceInitialize(OrbisUserServiceInitializeParams *params);
int sceUserServiceGetInitialUser(int *userID);
int sceUserServiceGetUserName(int userID, char *name, size_t maxSize);
int sceUserServiceGetLoginUserIdList(OrbisUserServiceLoginUserIdList *list);
```

Toutes les fonctions : [référence UserService](/ai/fr/api/UserService.md).
