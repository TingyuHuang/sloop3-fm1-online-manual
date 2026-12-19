# FM-1 × SLOOP 3 互動教學 · Learn SLOOP 3 on the FM-1

**線上版 / Live:** https://tingyuhuang.github.io/sloop3-fm1-online-manual/

**給合成器新手的 FM-1 + SLOOP 3 學習工具。** 它不是要取代 SLOOP 3、它的 online editor 或實機，而是讓你在手上的 FM-1 旁邊開著，一邊操作一邊對照：每顆按鈕在做什麼、螢幕上每個東西是什麼意思、ATK、LFO、DTN 這些縮寫代表什麼。不用接上 FM-1，也不用開 editor。

網頁裡跑的是 **真正的 SLOOP 3 韌體**（v3.4.4，M-VAVE FM-1 的開源韌體，作者 [isod89](https://github.com/isod89/sloop3-fm1)），編譯成 WebAssembly，放在照原廠硬體配置的 FM-1 面板上：按鈕可以按住、旋鈕可以轉、27 鍵可以彈，螢幕、燈號和聲音都是韌體即時產生的。

**A learning aid for synth beginners using the FM-1 with SLOOP 3.** It does not replace SLOOP 3, its online editor or the real unit. Keep it open next to your FM-1 and follow along: what each button does, what everything on the screen means, and what abbreviations like ATK, LFO and DTN stand for. No FM-1 or editor connection is needed.

The page runs the **real SLOOP 3 firmware** (v3.4.4, the open-source firmware for the M-VAVE FM-1 by [isod89](https://github.com/isod89/sloop3-fm1)), compiled to WebAssembly, on an FM-1 panel laid out like the factory hardware. Buttons can be held, knobs turned and the 27 keys played; the screen, lights and sound all come from the firmware in real time.

## 影片配樂工作室 · Scoring studio

**[studio.html](https://tingyuhuang.github.io/sloop3-fm1-online-manual/studio.html)** 把同一套 SLOOP 3 韌體當成影片配樂的音源：放一段影片（只在瀏覽器裡播放，不會上傳），音樂可以來自 MIDI 檔、範例曲，或你在互動教學頁做好的專案。MIDI 的每個聲部送到 FM-1 的 4 條合成器音軌或鼓軌、選原廠音色，韌體在背景執行緒用模擬時間算出聲音（比即時快幾十倍），和影片同步預覽。可以調起始秒數、速度（一鍵剛好填滿影片）、重複、淡入淡出，最後下載跟影片一樣長的 24-bit WAV（48 kHz 或 44.1 kHz），或每條音軌分開的 ZIP。

**[studio.html](https://tingyuhuang.github.io/sloop3-fm1-online-manual/studio.html)** uses the same SLOOP 3 firmware as a sound source for video soundtracks. Add a video (played only in your browser, never uploaded) and take the music from a MIDI file, the demo piece, or the project you made on the lesson page. Each MIDI part goes to one of the FM-1's 4 synth tracks or its drum track with a factory sound; the firmware renders in simulated time in workers (tens of times faster than real time) and plays in sync with the video. Set the start second, speed (one click fills the video), repeat and fades, then download a 24-bit WAV (48 or 44.1 kHz) as long as the video, or a ZIP with one file per track.

## 建置 · Building

```sh
git clone --recursive https://github.com/TingyuHuang/sloop3-fm1-online-manual
cd sloop3-fm1-online-manual
./build.sh        # 需要 / needs: clang + wasm-ld (LLVM 18+), python3, node/npm
```

`sloop3-fm1/` 是上游原始碼的 submodule，固定在 v3.4.4（commit `c49c4b9`）。`index.html`、`studio.html`、`studio-worker.js`、`help.js`、`help_en.js`、`keys.js`、`lessons.js`、`sounds.js`、`fw.wasm` 就是整個網站，任何靜態主機都能放（GitHub Pages：Settings → Pages → Deploy from branch → `main` / root）。

`sloop3-fm1/` is the upstream source as a submodule, pinned to v3.4.4 (commit `c49c4b9`). `index.html`, `studio.html`, `studio-worker.js`, `help.js`, `help_en.js`, `keys.js`, `lessons.js`, `sounds.js` and `fw.wasm` are the whole site and can go on any static host (GitHub Pages: Settings → Pages → Deploy from branch → `main` / root).

`sounds.js`（「說明 ▾ > 樂器 / 音色 縮寫一覽」：每個原廠音色與鼓組名稱的意思）由 `python3 tools/mksounds.py` 產生：名稱、類別、引擎和順序直接讀韌體的 `app/preset_data.c` 與 `engine/drumkits.c`，說明文字寫在腳本裡；韌體多了沒有說明的音色時腳本會報錯。

`sounds.js` (Help ▾ > Instrument (sound) names explained: what every factory sound and kit name means) is written by `python3 tools/mksounds.py`, which reads the names, categories, engines and order from the firmware's `app/preset_data.c` and `engine/drumkits.c`; the explanations live in the script, and it fails if the firmware has a sound it does not explain.

## 授權 · License

GPL-3.0，與 SLOOP 3 相同。SLOOP 3 © isod89；m-bootloader、M-Flasher 等工具屬於各自的作者。這不是 M-VAVE 或 isod89 的官方產品，行為可能和實機有些微差異（沒有 USB MIDI、電池固定顯示 85%）。

GPL-3.0, like SLOOP 3. SLOOP 3 © isod89; m-bootloader, M-Flasher and other tools belong to their authors. This is not an official M-VAVE or isod89 product, and it may differ slightly from the real unit (no USB MIDI, battery always shows 85%).
