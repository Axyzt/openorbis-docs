# Trofeeën

The `trophies` sample unlocks a trophy. Link: `-lSceUserService -lSceNpTrophy -lSceSysmodule`.

## Sequence

```cpp
int32_t user, context, handle, platinum;

sceUserServiceInitialize(NULL);
sceUserServiceGetInitialUser(&user);
sceSysmoduleLoadModule(ORBIS_SYSMODULE_NP_TROPHY);

sceNpTrophyCreateContext(&context, user, 0, 0);
sceNpTrophyCreateHandle(&handle);
sceNpTrophyRegisterContext(context, handle, 0);
sceNpTrophyUnlockTrophy(context, handle, 1, &platinum);   // trophy no. 1
```

> [!WARN]
> According to the sample's comment, a failing `sceNpTrophyRegisterContext` **logs the user out**.

## Files

The sample contains `sce_sys/trophy/`, `sce_sys/npbind.dat`, `sce_sys/nptitle.dat`, and the pack sources (`trophy00/`: icons, `TROPCONF.ESFM`, `TROP.ESFM`).

> [!NOTE]
> `samples/build-all.sh` deliberately leaves this sample out of the automatic build.
