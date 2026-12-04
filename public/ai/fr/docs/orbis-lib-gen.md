# orbis-lib-gen

`orbis-lib-gen` (CrazyVoid) génère les stubs et des headers à partir d'une documentation de bibliothèques au format JSON. La CI utilise [idc/ps4libdoc](https://github.com/idc/ps4libdoc), branche `5.05`.

```bash
git clone https://github.com/OpenOrbis/orbis-lib-gen
git clone -b 5.05 https://github.com/idc/ps4libdoc orbis-lib-gen/ps4libdoc

cd orbis-lib-gen
python generate.py ps4libdoc/system/common/lib
python gen_makefile.py
cd build && make

rm out/libc.so                     # la libc vient de musl
cp out/* $OO_PS4_TOOLCHAIN/lib/
```

> [!NOTE]
> Un stub ne contient aucun code : il donne seulement à l'éditeur de liens la liste des symboles. L'implémentation réelle est dans les `.sprx` de la console.
