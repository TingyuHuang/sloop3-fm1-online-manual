# SLOOP 3 Online FM-1

**線上版 / Live:** https://tingyuhuang.github.io/sloop3-fm1-online-manual/

**給合成器新手的 FM-1 + SLOOP 3 學習工具。** 它不是要取代 SLOOP 3、它的 online editor 或實機，而是讓你在手上的 FM-1 旁邊開著，一邊操作一邊對照：每顆按鈕在做什麼、螢幕上每個東西是什麼意思、ATK、LFO、DTN 這些縮寫代表什麼。不用接上 FM-1，也不用開 editor。

網頁裡跑的是 **真正的 SLOOP 3 韌體**（v3.4.4，M-VAVE FM-1 的開源韌體，作者 [isod89](https://github.com/isod89/sloop3-fm1)），編譯成 WebAssembly，放在照原廠硬體配置的 FM-1 面板上：按鈕可以按住、旋鈕可以轉、27 鍵可以彈，螢幕、燈號和聲音都是韌體即時產生的。

**A learning aid for synth beginners using the FM-1 with SLOOP 3.** It does not replace SLOOP 3, its online editor or the real unit. Keep it open next to your FM-1 and follow along: what each button does, what everything on the screen means, and what abbreviations like ATK, LFO and DTN stand for. No FM-1 or editor connection is needed.

The page runs the **real SLOOP 3 firmware** (v3.4.4, the open-source firmware for the M-VAVE FM-1 by [isod89](https://github.com/isod89/sloop3-fm1)), compiled to WebAssembly, on an FM-1 panel laid out like the factory hardware. Buttons can be held, knobs turned and the 27 keys played; the screen, lights and sound all come from the firmware in real time.

## SLOOP 3 是什麼 · What SLOOP 3 is

SLOOP 3 把 FM-1 變成一台「循環音序器＋合成器」：你彈或點出一小段，它一直循環，你再一層一層疊上去，最後串成一首歌。<br>
SLOOP 3 turns the FM-1 into a looping sequencer plus synth: play or tap in a short phrase, it keeps looping, you layer more on top, and finally chain the parts into a song.

- 一步＝1/16 音符，16 步＝一小節；即時彈的音保留原本的時間點（每步 96 份），QUANT 決定對齊多少。<br>
  One step = a 1/16 note, 16 steps = one bar; live notes keep their timing (96 ticks a step), and QUANT sets how much they snap.
- 5 軌（1–4 合成器、5 鼓），每軌 8 個 pattern，機器裡存一個專案。<br>
  5 tracks (1–4 synths, 5 drums), 8 patterns per track, one project stored in the unit.
- 一個 pattern 1–128 步，1/16 一步時最長 8 小節；DIV 可改一步的長度（1/32 到 2BAR）；每軌長度可以不同。<br>
  A pattern is 1–128 steps, up to 8 bars at 1/16 a step; DIV changes a step's length (1/32 to 2BAR); each track can have its own length.
- 一個 pattern 最多 128 個音、32 個參數鎖定。<br>
  A pattern holds up to 128 notes and 32 parameter locks.
- 歌曲：SONG REC 錄下你切換 pattern 的順序，最多 96 行、每行最長 64 小節。<br>
  Song: SONG REC records the order you switch patterns in; up to 96 lines, each up to 64 bars.

數字來自韌體原始碼 `seq/seq.h`。<br>
The numbers come from the firmware source, `seq/seq.h`.

## 怎麼用 · How to use it

先按「點一下開始（開啟聲音）」：瀏覽器規定網頁要先點一下才能出聲，韌體其實已經在背後跑了。右上角可以切換 **中文 / English**。

Press "Click to start (turn on sound)" first: browsers only allow sound after a click, and the firmware is already running behind it. Switch **中文 / English** with the button at the top.

**看懂螢幕**
- 滑鼠移到螢幕上的任何東西，那個位置會被框起來，旁邊浮出半透明說明。說明層不吃點擊，不會擋到按鈕。觸控螢幕用點的。
- 滑到任何按鈕或旋鈕，也會浮出它的功能；KNOB 1–4 會顯示它在目前這一頁控制什麼。
- 滑到右側的說明，會畫一條線指到螢幕上的位置。

**Reading the screen**
- Hover over anything on the screen: it is outlined and a see-through note appears beside it. The note ignores clicks, so it never blocks the buttons. On touch screens, tap.
- Hover over any button or knob to see what it does; KNOB 1–4 show what they control on the current page.
- Hover over an explanation in the side panel and a line points to its place on the screen.

**右側說明欄**（寬螢幕在右邊、手機在下面，不會蓋住面板）
- **螢幕說明**：跟著螢幕目前的頁面，解釋這一頁在做什麼、KNOB 1–4 每個欄位（含縮寫全名），以及畫面上的其他東西（BPM、LOOP / SONG、pattern 方塊、步數格、最下面一行，還有怎麼改）。
- **剛剛按的**：最後按的按鈕或旋鈕，點按和按住分別做什麼。
- **名詞與縮寫**：140 多個合成器名詞和 SLOOP 3 縮寫。螢幕上現在出現的字排在最前面，也可以搜尋。

**Side panel** (right on wide screens, below on phones; it never covers the panel)
- **Screen guide**: follows the page on the screen and explains what it does, every KNOB 1–4 field (with the abbreviation spelled out), and everything else on the screen (BPM, LOOP / SONG, the pattern box, the step cells, the bottom line, and how to change them).
- **Last pressed**: what the last button or knob does when tapped and when held.
- **Terms and abbreviations**: over 140 synth terms and SLOOP 3 abbreviations. Words on the screen right now are listed first; you can also search.

**操作**
- 按著滑鼠＝按住按鈕。
- 組合鍵：可以按住的鍵（FX、SEL、EDIT、GLO、HOME、SAVE、ARP、SEQ、REC、OCT）右上角有一顆「鎖」。點它，那個鍵就一直按著，再去點其他鍵，例如鎖住 SAVE 再點白鍵 1。點「放」或「全部放開」就放開。右鍵或 Shift＋點也能鎖住。
- 旋鈕：滾輪或上下拖曳。MASTER 是音量。
- 電腦鍵盤：
  - 下排 `Z`…`/` 是 F3–A4 白鍵，`S D F H J L ;` 是黑鍵
  - 上排 `Q`–`Y` 是 B4–G5，`2 3 4 6` 是黑鍵
  - 空白鍵＝PLAY，Enter＝REC
- 專案和音色存在這個瀏覽器（IndexedDB），下次打開還在。「清除存檔」會回到剛刷好韌體的狀態。

**Playing**
- Holding the mouse button holds the button.
- Combos: buttons with a hold function (FX, SEL, EDIT, GLO, HOME, SAVE, ARP, SEQ, REC, OCT) have a small lock dot. Click it and the button stays held, then click other buttons or keys, e.g. lock SAVE and click white key 1. Click the dot again or "Release all" to let go. Right-click or Shift+click also locks a button.
- Knobs: mouse wheel or drag up/down. MASTER is the volume.
- Computer keyboard:
  - bottom row `Z`…`/` are white keys F3–A4, `S D F H J L ;` black keys
  - top row `Q`–`Y` are B4–G5, `2 3 4 6` black keys
  - Space = PLAY, Enter = REC
- Projects and sounds are saved in this browser (IndexedDB) and are still there next time. "Erase saves" returns to a freshly flashed state.

## 怎麼做的 · How it works

SLOOP 3 的原始碼裡有一個給自動測試用的「PC twin」（`host/`）：同一份 `fw/main.c` 跑在模擬的 FM-1 硬體上。這個 repo 把那層硬體（`host/hal.c`）改寫成 WebAssembly 版（`wasm/hal_wasm.c`），韌體本身不改：

The SLOOP 3 source includes a "PC twin" (`host/`) for automated tests: the same `fw/main.c` running on simulated FM-1 hardware. This repo ports that hardware layer (`host/hal.c`) to WebAssembly (`wasm/hal_wasm.c`) without changing the firmware:

- 用 clang 編成 `wasm32`，再用 binaryen 的 Asyncify，讓韌體的無窮主迴圈可以在每個時間片交還給網頁。<br>
  Compiled with clang to `wasm32`, then binaryen's Asyncify lets the firmware's endless main loop hand control back to the page every time slice.
- 螢幕是韌體畫進的 240×240 RGB565 緩衝；燈號、按鈕、鍵盤、7 個編碼器、MASTER 電位器都接到網頁上。<br>
  The screen is the firmware's 240×240 RGB565 buffer; the lights, buttons, keys, 7 encoders and the MASTER pot are wired to the page.
- 聲音是韌體算好的 44.1 kHz 立體聲，由音訊回呼推進模擬時間。<br>
  Sound is the firmware's 44.1 kHz stereo output; the audio callback drives simulated time.
- 1 MB 快閃記憶體照原樣模擬（樣本庫放在 0x49400），存檔寫回 IndexedDB。<br>
  The 1 MB flash is simulated as is (sample bank at 0x49400); saves are written back to IndexedDB.
- 說明文字在 `help.js`（中文）和 `help_en.js`（英文），整理自韌體原始碼（`fw/main.c`、`app/ui.c`、`app/engdesc.c`）與官方指南。按住功能鈕時每個黑白鍵的作用在 `keys.js`（中英文都在裡面）。<br>
  The help text lives in `help.js` (Chinese) and `help_en.js` (English), compiled from the firmware source (`fw/main.c`, `app/ui.c`, `app/engdesc.c`) and the official guide. What each key does while a function button is held is in `keys.js` (both languages).

## 建置 · Building

```sh
git clone --recursive https://github.com/TingyuHuang/sloop3-fm1-online-manual
cd sloop3-fm1-online-manual
./build.sh        # 需要 / needs: clang + wasm-ld (LLVM 18+), python3, node/npm
```

`sloop3-fm1/` 是上游原始碼的 submodule，固定在 v3.4.4（commit `c49c4b9`）。`index.html`、`help.js`、`help_en.js`、`keys.js`、`fw.wasm` 就是整個網站，任何靜態主機都能放（GitHub Pages：Settings → Pages → Deploy from branch → `main` / root）。

`sloop3-fm1/` is the upstream source as a submodule, pinned to v3.4.4 (commit `c49c4b9`). `index.html`, `help.js`, `help_en.js`, `keys.js` and `fw.wasm` are the whole site and can go on any static host (GitHub Pages: Settings → Pages → Deploy from branch → `main` / root).

## 授權 · License

GPL-3.0，與 SLOOP 3 相同。SLOOP 3 © isod89；m-bootloader、M-Flasher 等工具屬於各自的作者。這不是 M-VAVE 或 isod89 的官方產品，行為可能和實機有些微差異（沒有 USB MIDI、電池固定顯示 85%）。

GPL-3.0, like SLOOP 3. SLOOP 3 © isod89; m-bootloader, M-Flasher and other tools belong to their authors. This is not an official M-VAVE or isod89 product, and it may differ slightly from the real unit (no USB MIDI, battery always shows 85%).
