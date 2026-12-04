# Trampas del repositorio

Discrepancies noticed while reading the repository to write this site. They may have been fixed since.

| Topic | Finding | What to do |
|---|---|---|
| `create-eboot` / `create-lib` | Still referenced by `autobuild.py`, `setup-toolchain.sh`, `build/build.sh`, `tests/Makefile` | Use `create-fself` |
| macOS | Intel LLVM path hardcoded | `$(brew --prefix llvm)/bin` |
| macOS | The v0.5.4 archive ships `create-fself-macos`, Makefiles call `create-fself` | Create a symbolic link |
| `OrbisPadData` | `Pad.md` does not follow the header; order changed in v0.5.4 | Trust `_types/pad.h` |
| `library_example` | Stub signature differs from the implementation | Align the signatures |
| TLS certificates | `net_http` accepts everything | Do not reuse the callback |
| Sample READMEs | Commands and Title IDs sometimes copied from another sample | Trust the Makefile |
| `CHANGELOG.md` | Stops at v0.5.2 although tags v0.5.3 and v0.5.4 exist | Check the Releases |
| `link.x` | `__data_relro_start` assigned twice | Do not use that symbol |
| Assets | `assets/**/*` covers one level only | List the subfolders |
