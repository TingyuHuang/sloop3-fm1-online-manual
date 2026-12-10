# SLOOP 3 線上 FM-1 · SLOOP 3 online FM-1

**給合成器新手的 FM-1 + SLOOP 3 學習工具。** 它不是要取代 SLOOP 3 或實機，而是讓你在手上的 FM-1 旁邊開著，一邊操作一邊對照：每顆按鈕在做什麼、螢幕上每個欄位是什麼意思、ATK、LFO、DTN 這些縮寫代表什麼。

在瀏覽器裡跑 **真正的 SLOOP 3 韌體**（M-VAVE FM-1 的開源韌體，作者 [isod89](https://github.com/isod89/sloop3-fm1)），做成一台可以操作的 FM-1：照實機佈局的面板，按鈕可以按住、旋鈕可以轉、27 鍵可以彈，螢幕、燈號和聲音都是韌體即時產生。每顆按鈕放開後會跳出小視窗，說明那顆鈕的頁面和按住時的功能，適合一邊操作手上的 FM-1 一邊對照。

**線上版：** https://tingyuhuang.github.io/sloop3-fm1-online-manual/

The real SLOOP 3 firmware (v3.4.4) compiled to WebAssembly, on an FM-1 panel you can play in the browser, with a help card for every button. Not an official product.

## 怎麼用

- **說明欄**（寬螢幕在右邊、手機在下面，不會蓋住面板）：
  - **螢幕說明**：跟著螢幕目前的頁面，解釋這一頁在做什麼，以及 KNOB 1–4 每個欄位的意思和縮寫全名。
  - **剛剛按的**：最後按的按鈕或旋鈕，點按和按住分別做什麼。
  - **名詞與縮寫**：140 多個合成器名詞和 SLOOP 3 縮寫，可以搜尋。

- 先按「開機（含聲音）」。按著滑鼠＝按住按鈕；右鍵或 Shift＋點＝把按鈕鎖住，用來按組合鍵（例如 SAVE＋白鍵）。觸控螢幕可以多指按。
- 旋鈕：滾輪或上下拖曳。MASTER 是音量。
- 電腦鍵盤：下排 `Z`…`/` 是 F3–A4 白鍵、`S D F H J L ;` 黑鍵；上排 `Q`–`Y` 是 B4–G5、`2 3 4 6` 黑鍵。空白鍵＝PLAY，Enter＝REC。
- 專案和音色存在瀏覽器（IndexedDB），下次打開還在；「清除存檔」回到剛刷好韌體的狀態。

## 怎麼做的

SLOOP 3 的原始碼裡有一個給自動測試用的「PC twin」（`host/`）：同一份 `fw/main.c` 跑在模擬的 FM-1 硬體上。這個 repo 把那層硬體（`host/hal.c`）改寫成 WebAssembly 版（`wasm/hal_wasm.c`），韌體本身不改：

- 用 clang 編成 `wasm32`，再用 binaryen 的 Asyncify 讓韌體的無窮主迴圈可以在每個時間片交還給網頁。
- 螢幕是韌體畫進的 240×240 RGB565 緩衝；燈號、按鈕、鍵盤、7 個編碼器、MASTER 電位器都接到網頁上。
- 聲音是韌體算好的 44.1 kHz 立體聲，由音訊回呼推進模擬時間。
- 快閃記憶體 1 MB 照原樣模擬（樣本庫放在 0x49400），存檔寫回 IndexedDB。

## 建置

```sh
git clone --recursive https://github.com/TingyuHuang/sloop3-fm1-online-manual
cd sloop3-fm1-online-manual
./build.sh        # 需要 clang + wasm-ld（LLVM 18+）、python3、node/npm
```

`sloop3-fm1/` 是上游原始碼的 submodule，固定在 v3.4.4（commit `c49c4b9`）。產出的 `fw.wasm` 和 `index.html` 就是整個網站，任何靜態主機都能放（GitHub Pages：Settings → Pages → Deploy from branch → `main` / root）。

## 授權

GPL-3.0，與 SLOOP 3 相同。SLOOP 3 © isod89；m-bootloader、M-Flasher 等工具屬於各自的作者。這不是 M-VAVE 或 isod89 的官方產品，行為可能和實機有些微差異（沒有 USB MIDI、電池固定顯示 85%）。
