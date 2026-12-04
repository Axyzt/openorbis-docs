# Trophées

L'exemple `trophies` débloque un trophée. Lier : `-lSceUserService -lSceNpTrophy -lSceSysmodule`.

## Séquence

```cpp
int32_t user, context, handle, platinum;

sceUserServiceInitialize(NULL);
sceUserServiceGetInitialUser(&user);
sceSysmoduleLoadModule(ORBIS_SYSMODULE_NP_TROPHY);

sceNpTrophyCreateContext(&context, user, 0, 0);
sceNpTrophyCreateHandle(&handle);
sceNpTrophyRegisterContext(context, handle, 0);
sceNpTrophyUnlockTrophy(context, handle, 1, &platinum);   // trophée n° 1
```

> [!WARN]
> D'après le commentaire de l'exemple, un échec de `sceNpTrophyRegisterContext` **déconnecte l'utilisateur**.

## Fichiers

L'exemple contient `sce_sys/trophy/`, `sce_sys/npbind.dat`, `sce_sys/nptitle.dat`, et les sources du pack (`trophy00/` : icônes, `TROPCONF.ESFM`, `TROP.ESFM`).

> [!NOTE]
> `samples/build-all.sh` exclut volontairement cet exemple de la compilation automatique.
