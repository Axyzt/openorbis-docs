# orbis-lib-gen

`orbis-lib-gen` (CrazyVoid) generates stubs and headers from a JSON description of the libraries. CI uses [idc/ps4libdoc](https://github.com/idc/ps4libdoc), branch `5.05`.

```bash
git clone https://github.com/OpenOrbis/orbis-lib-gen
git clone -b 5.05 https://github.com/idc/ps4libdoc orbis-lib-gen/ps4libdoc

cd orbis-lib-gen
python generate.py ps4libdoc/system/common/lib
python gen_makefile.py
cd build && make

rm out/libc.so                     # libc comes from musl
cp out/* $OO_PS4_TOOLCHAIN/lib/
```

> [!NOTE]
> A stub holds no code: it only gives the linker the list of symbols. The real implementation is in the console's `.sprx` files.
