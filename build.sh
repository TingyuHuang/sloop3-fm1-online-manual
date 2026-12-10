#!/bin/sh
# Build fw.wasm: SLOOP 3 (isod89/sloop3-fm1, the submodule sloop3-fm1/) for the browser.
# Needs: clang and wasm-ld (LLVM 18 or newer), python3, node + npm (for binaryen's wasm-opt).
set -eu
ROOT=$(cd "$(dirname "$0")" && pwd)
U=$ROOT/sloop3-fm1
[ -f "$U/fw/main.c" ] || git -C "$ROOT" submodule update --init
B=$ROOT/build; rm -rf "$B"; mkdir -p "$B/o"
python3 "$ROOT/tools/mkbank.py" "$U/assets/samples.bin" "$ROOT/wasm/bank.h"
CF="--target=wasm32 -O2 -ffreestanding -nostdlib -DHOST -include $ROOT/wasm/prelude.h -I$ROOT/wasm/inc -w -std=gnu11"
cd "$U"
for f in app/project.c app/psound.c app/presets.c app/preset_data.c app/sloopimport.c app/sloop_kinds.c app/usersnd.c \
  app/xbank.c app/edproto.c app/store.c app/ui.c app/gfx.c app/vis.c app/fonts.c app/harmony.c app/midi.c app/arp.c \
  app/engdesc.c app/demo_song.c seq/seq.c engine/*.c; do
  clang $CF -c "$f" -o "$B/o/$(echo "$f" | tr / _).o"
done
# fw/main.c is included by wasm/fwmain.c (as host/twin.c does); hal_wasm.c includes host/twin.h and hal/fm1/*.h
clang $CF -I"$U/fw" -c "$ROOT/wasm/fwmain.c" -o "$B/o/fwmain.o"
clang $CF -I"$U/host" -c "$ROOT/wasm/hal_wasm.c" -o "$B/o/hal_wasm.o"
clang $CF -fno-builtin -c core/libc.c -o "$B/o/libc.o"
wasm-ld --no-entry -z stack-size=2097152 --initial-memory=67108864 -o "$B/fw.wasm" "$B"/o/*.o
[ -x "$ROOT/node_modules/.bin/wasm-opt" ] || (cd "$ROOT" && npm install --no-save binaryen@132)
"$ROOT/node_modules/.bin/wasm-opt" "$B/fw.wasm" -O2 --asyncify --pass-arg=asyncify-imports@env.js_yield -o "$ROOT/fw.wasm"
ls -l "$ROOT/fw.wasm"
