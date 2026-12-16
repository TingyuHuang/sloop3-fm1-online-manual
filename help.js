/* 每一頁與每個欄位的說明（繁體中文）。來源：SLOOP 3 韌體原始碼裡的頁面與參數名稱（fw/main.c、app/engdesc.c）
 * 與官方指南\nSLOOP 3 的頁面與參數沿用 SLOOP 2.8.5，意思相同。 */
window.SLOOP_HELP = (() => {
const PAGE = {
 TRACKS: ['主畫面 TRACKS', '五軌總覽：每軌的音色、16 步的音符、音量。左上是速度，右上方框是正在播的 pattern。HOME 在這裡再點一次是視覺化畫面。轉 SELECT 可以直接改速度（BPM）。'],
 FX: ['FX 1/7：效果送出量', '這一軌送到失真、和聲、延遲、殘響的量。'],
 FILTER: ['FILTER：本軌濾波器', 'FX 裡的 FILTER 是每軌一顆 DJ 式濾波器\nEDIT 裡的 FILTER 是 ANALOG 引擎自己的濾波器。'],
 SLICER: ['SLICER：節奏切片器', '用節奏型把聲音切成一段一段，上方畫出 16 步。'],
 INSERT: ['INSERT：插入式效果', '只作用在這一軌的效果（接在失真後面）。A、B、C 的意思隨 TYPE 而變。'],
 'INSERT 2': ['INSERT 2：插入效果的乾濕比', ''],
 DLY: ['DLY：延遲（共用）', '所有軌共用的節拍延遲，各軌用 FX 1/7 的 DLY 決定送多少。'],
 'REV/CHO': ['REV/CHO：殘響與和聲（共用）', '所有軌共用的殘響和立體聲和聲效果。'],
 SEL: ['SEL：調性與和弦', '設定歌曲的主音和音階，讓鍵盤只彈音階內的音，或一指彈出和弦。'],
 'SEL 2': ['SEL 2：移調與撥弦', ''],
 ENV: ['ENV：包絡', '一個音從按下到消失，音量隨時間的變化（ADSR）。'],
 'ENV DEST': ['ENV DEST：包絡的去向', '讓同一條包絡也去控制亮度、音高或波形。正負值代表方向。'],
 LFO: ['LFO：低頻振盪器', '一個慢速、會循環的調變來源，用來做顫音、哇哇聲、音量起伏。'],
 'LFO 2': ['LFO 2：LFO 的同步與觸發', ''],
 'LFO DEST': ['LFO DEST：LFO 的去向', 'LFO 要搖動哪些東西、搖多深。'],
 VOICE: ['VOICE：發聲方式', '複音或單音、滑音、單音時按多鍵聽哪一個。'],
 'VOICE 2': ['VOICE 2：音量微調、走音、聲像', ''],
 GLOBAL: ['GLOBAL：整首歌的設定', ''],
 MASTER: ['MASTER：總輸出效果', '作用在整個混音上的效果。'],
 SYSTEM: ['SYSTEM：MIDI 與系統', 'MIDI 輸出入、時脈同步、CPU 負載。'],
 DRUMS: ['DRUMS（GLO）：鼓軌的 MIDI 與混音', ''],
 TEXTURE: ['TEXTURE：背景質感', '在整個混音底下鋪一層循環的環境聲（唱片底噪、磁帶、雨聲…），不佔軌道。'],
 'TEXTURE 2': ['TEXTURE 2：質感的呼吸', ''],
 MIDI: ['MIDI：MIDI 輸入輸出', ''],
 'MIDI 2': ['MIDI 2：其他 MIDI 設定', ''],
 REC: ['REC（GLO）：錄音規則', ''],
 RECSCR: ['REC 待錄畫面', 'REC 已經按下、等你開始。按 PLAY 會先數拍再錄，或直接彈第一個音開始（依 START 設定）；再按一次 REC 取消。'],
 PROJECT: ['PROJECT 3/3：專案', '存檔、開新專案、載入已存的專案。要「轉一格」才執行，會丟資料時要再轉一格確認。'],
 SONG: ['SONG：歌曲', '把各軌的 pattern 排成一首歌。'],
 ARP: ['ARP：琶音器', '按住和弦，自動一個一個音彈出來。'],
 'ARP 2': ['ARP 2：琶音器細節', ''],
 NOTES: ['NOTES：鋼琴捲簾', '一步一步寫音符。按鍵把音寫進目前這一步\nPRESETS 縮放 8/16/32/64 步；按住 OCT+ 開這個音的設定表。'],
 SHEET: ['SHEET：單一音符 / 擊點的設定表', 'KNOB 1：選一行\nKNOB 2：改值\nOCT+：套用\nOCT−：關閉'],
 PATTERN: ['PATTERN：這一軌的 pattern', ''],
 GRID: ['DRUMS 格狀編輯', '黑鍵選鼓聲，白鍵是這一頁的 16 步（按了不發聲）。OCT−/OCT+ 翻頁；按住 OCT+ 開擊點設定表。'],
 KIT: ['KIT：鼓組', '16 個 pad，打到會閃。PRESETS 也能換鼓組。'],
 SOUND: ['SOUND：單一鼓聲', '按鍵或轉 KNOB 1 選鼓聲，再調它的音高、長短、音量。'],
 SOUNDS: ['SOUNDS：選音色', '16 格音色排在 16 個白鍵上。從 EDIT 進來時白鍵直接選用；從 PRESETS 進來時 4 秒後自動關閉。'],
 PUNCH: ['PUNCH（按住 FX）：即時效果', '再按住任一鍵，那個鍵的效果在按著時作用在整個混音上。'],
 KEY: ['KEY（按住 SEL）：調性 / 和弦層', '按一個鍵就把歌曲的調設成那個音。'],
 ERASE: ['ERASE（按住 EDIT）：清除層', '按一個鍵清掉那個音的所有音符（鼓：那個鼓聲）。＋OCT− 復原、＋OCT+ 重做。'],
 MIX: ['MIX（按住 GLO）：混音層', '鍵 1–5 靜音第 1–5 軌、鍵 6–10 獨奏\nALGORITHM 選要調的軌。'],
 ROLL: ['ROLL（按住 ARP）：連打層', '按住某鍵就以 RATE 的速度連打，錄音時寫成 ratchet。'],
 STEPS: ['STEPS（按住 SEQ）：步驟層', '白鍵是 16 步；再按住某一步可以單獨編輯那一步。'],
 PSONG: ['SONG（按住 SAVE）：pattern 與歌曲層', '白鍵 1–8：切換 pattern（長按 1.5 秒＝存進去並存專案）\n白鍵 13：LOOP / SONG 切換\n白鍵 14：SONG REC（錄歌曲）\n白鍵 15：本軌 / 全部\n白鍵 16：SONG 畫面'],
 MENU: ['設定選單（按住 HOME）', 'SELECT 切換分區，KNOB 1–4 改設定，點 HOME 關閉。'],
 VIS: ['視覺化畫面', 'SELECT 換 6 種風格\nHOME 或任一頁面按鈕關閉。'],
 ENGINE: ['音色引擎參數', '這一軌音色引擎自己的參數，意思依引擎而定（下面標出目前的引擎）。']
};
/* 各頁欄位：'頁:欄位'，找不到再用 '欄位' */
const F = {
 'TRACKS:SWING': '整體搖擺感（反拍延後的程度），0 是完全平均。', 'TRACKS:LEVEL': '目前這一軌的音量。', 'TRACKS:STEPS': '目前這一軌 pattern 的步數（長度）。', 'TRACKS:PAN': '目前這一軌的左右聲像，0 在中間。',
 'FX:DST': '失真（drive）的量。', 'FX:CHO': '送到和聲效果的量。', 'FX:DLY': '送到延遲效果的量。', 'FX:REV': '送到殘響效果的量。',
 'FILTER:FILT': '一顆旋鈕的 DJ 濾波器：往左是低通（越來越悶），往右是高通（越來越薄），中間 OFF。',
 'FILTER:TYPE': 'ANALOG 濾波器型態：\nLP 低通\nBP 帶通\nHP 高通。', 'FILTER:CUT': '截止頻率：濾波器從哪裡開始切，越低越悶。', 'FILTER:RES': '共振：在截止頻率附近加強，越高越尖、越有「啾」聲。', 'FILTER:KTR': '鍵盤追蹤：彈越高的音濾波器開得越大。',
 'SLICER:SLCR': '切片模式：OFF、GATE（照節奏開關音量）、STUT（重複結巴）。', 'SLICER:PAT': '切片節奏型的編號。', 'SLICER:RATE': '每一格的長度（1/16 等）。', 'SLICER:DEPTH': '切的深淺，100 是完全切斷。',
 'INSERT:TYPE': '效果種類：\nSOFT/HARD 削波\nFOLD 折波\nFUZZ\nCRUSH 降位元\nPHASR 相位\nFLANG 鑲邊\nCHOR 和聲。', 'INSERT:A': '失真類：\nDRIVE 推力\nCRUSH：位元數\nPHASR/FLANG/CHOR：速度 RATE。', 'INSERT:B': '失真類：\nTONE 音色\nCRUSH：取樣率；調變類：深度 DEPTH。', 'INSERT:C': '失真類：\nLEVEL 音量\nCRUSH：低通 LPF；調變類：回授 FDBK。',
 'INSERT 2:MIX': '插入效果的乾濕比，100 是全濕。',
 'DLY:TIME': '延遲時間，用拍子表示（1/8. 是附點八分音符）。', 'DLY:FDBK': '回授：回音重複幾次，越高越多次。', 'DLY:COLR': '回音的音色，越低越暗、越高越亮。', 'DLY:MIX': '延遲效果本身的輸出量。',
 'REV/CHO:SIZE': '殘響空間大小。', 'REV/CHO:DAMP': '殘響的高頻衰減，越高越暗。', 'REV/CHO:CRT': '和聲的速度（Hz）。', 'REV/CHO:CDP': '和聲的深度。',
 'SEL:ROOT': '主音（歌曲的調）。', 'SEL:SCL': '音階：CHR 是全部 12 個音，其他是大調、小調、五聲等。', 'SEL:QNT': '把鍵盤彈的音修正到音階內：OFF、或只用白鍵彈音階等。', 'SEL:CHORD': '和弦模式：開了以後每個白鍵彈出一整個和弦（三和弦、七和弦等）。',
 'SEL 2:TRANS': '整軌移調（半音）。', 'SEL 2:STRUM': '撥弦：和弦的音一個一個出來，數字是每音間隔 ms；右邊由低到高、左邊由高到低。', 'SEL 2:VLEAD': '聲部進行：ON 時每個和弦會挑最靠近前一個和弦的轉位，聽起來比較順。',
 'ENV:ATK': 'Attack 起音：按下後音量升到最大要多久。', 'ENV:DEC': 'Decay 衰減：到最大後降到持續音量要多久。', 'ENV:SUS': 'Sustain 持續：按著不放時維持的音量。', 'ENV:REL': 'Release 釋放：放開後聲音多久消失。',
 'ENV DEST:FLT': '包絡控制亮度（濾波器），正值越按越亮再變暗。', 'ENV DEST:PIT': '包絡控制音高，像 808 的「咚」一下往下掉。', 'ENV DEST:SHP': '包絡控制引擎的波形 / 音色。', 'ENV DEST:SYNC': 'ON 時 ATK、DEC、REL 用拍子長度表示，跟速度同步。',
 'LFO:RATE': 'LFO 的速度（Hz，或同步時的拍子）。', 'LFO:WAVE': 'LFO 的波形：正弦、三角、方波、鋸齒、隨機等。', 'LFO:PHS': '起始相位。', 'LFO:FADE': '按下後 LFO 慢慢淡入的時間。',
 'LFO 2:SYNC': 'LFO 速度和節拍同步：OFF 或 4BAR…1/32。', 'LFO 2:TRIG': 'NOTE：每彈一個音 LFO 從頭開始\nFREE：一直自由跑。', 'LFO 2:POL': 'BI 上下擺動\nUNI 只往一個方向。',
 'LFO DEST:PIT': '搖音高＝顫音（vibrato）。', 'LFO DEST:FLT': '搖濾波器＝哇哇聲。', 'LFO DEST:SHP': '搖引擎的波形 / 音色。', 'LFO DEST:AMP': '搖音量＝顫音量（tremolo）。',
 'VOICE:VCE': 'POLY 複音\nMONO 單音\nLEG 圓滑單音（連著彈不重新起音）\nUNI 齊奏（多聲部疊在一個音上）。', 'VOICE:GLIDE': '滑音時間：從上一個音滑到下一個音。', 'VOICE:GLMOD': '滑音算法：RATE 固定速度、TIME 固定時間。', 'VOICE:PRIO': '單音時同時按多鍵聽哪個：\nLAST 最後按的\nLOW 最低\nHIGH 最高。',
 'VOICE 2:TRIM': '音色本身的音量微調（dB）。', 'VOICE 2:DTUNE': '複音 / 齊奏時各聲部之間的走音量，越大越厚。', 'VOICE 2:PAN': '這個音色的左右位置。', 'VOICE 2:MUTE': '把這一軌靜音。',
 'GLOBAL:BPM': '速度（每分鐘幾拍）。在這裡調，或在主畫面轉 SELECT 也可以。', 'GLOBAL:SWING': '全部軌的搖擺感。', 'GLOBAL:CLICK': '節拍器：OFF 或開啟。',
 'MASTER:DUST': '讓整個混音像老取樣機 / 唱片：降位元、降取樣、加一點底噪。', 'MASTER:DUCK': '側鏈壓縮：每下大鼓把合成器軌壓下來再彈回，做出「抽吸」感。', 'MASTER:FILT': '總輸出的 DJ 濾波器：左低通、右高通、中間 OFF。', 'MASTER:ROLL': '按住 ARP＋鍵時的連打速度。',
 'SYSTEM:OUT': 'MIDI 輸出：\nKEYS 只送你彈的音\nSEQ 連序列播的音也送。', 'SYSTEM:SYNC': '時脈來源：\nINT 自己的速度\nUSB 或 TRS 跟外部 MIDI 時脈。', 'SYSTEM:IN': 'MIDI 輸入：\nTRACKS 依通道彈各軌\nCLOCK 只收時脈\nCH n 只收某一通道。', 'SYSTEM:CPU': '目前的 CPU 負載，太高會自動減少發聲數。',
 'DRUMS:CH': '鼓軌的 MIDI 通道。', 'DRUMS:LVL': '鼓軌音量。', 'DRUMS:REV': '鼓軌送殘響的量。', 'DRUMS:DLY': '鼓軌送延遲的量。',
 'TEXTURE:SRC': '背景聲來源：\nOFF\nVINYL 唱片\nTAPE 磁帶\nRAIN 雨\nWIND 風\nRADIO 收音機雜訊\nROOM 房間聲\nUSR1–4 你的取樣。', 'TEXTURE:LEVEL': '背景聲的音量。', 'TEXTURE:TONE': '背景聲的濾波：左低通、右高通、中間不濾。', 'TEXTURE:MOVE': '背景聲隨 RATE 起伏（呼吸）的程度。',
 'TEXTURE 2:RATE': '一次呼吸多長：1、2、4、8、16 小節。', 'TEXTURE 2:WHEN': 'PLAY：播放時才出現\nALWAYS：一直都有。', 'TEXTURE 2:DUCK': 'ON 時大鼓也會把背景聲壓下來。',
 'MIDI:IN': 'MIDI 輸入模式（同 SYSTEM 的 IN）。', 'MIDI:GOT': '收到的 MIDI 訊息數，用來確認有接通。', 'MIDI:OUT': 'MIDI 輸出模式（同 SYSTEM 的 OUT）。', 'MIDI:BEND': '彎音輪的範圍（半音）。',
 'MIDI 2:FX CH': '用這個 MIDI 通道遠端觸發 punch-in 效果（OFF 或 1–16）。', 'MIDI 2:DR MAP': '外部 MIDI 音符怎麼對到 16 個鼓聲：GM 標準或 1-16 依序。', 'MIDI 2:REMOTE': '用這個通道的 CC 102–115 遠端按 FM-1 的 14 顆按鈕。', 'MIDI 2:CLOCK': 'OUT：FM-1 當主控，從 USB 送出 MIDI 時脈和開始 / 停止。',
 'REC:TRACK': '錄音中換軌時：STOP 停止錄音、KEEP 繼續錄新的軌。', 'REC:START': '錄音怎麼開始：NOTE 你彈第一個音時、CLICK 先數一小節拍子。',
 'RECSCR:MODE': 'TEMPO：照現在的速度錄\nFREE：自由錄，loop 長度和速度由你彈的決定。', 'RECSCR:LENGTH': '要錄幾小節（1、2、4）。', 'RECSCR:START': 'NOTE：第一個音開始\nCOUNT：按 PLAY 先數四拍。', 'RECSCR:QUANT': 'ON：音符對齊到格子\nOFF：保留你實際彈的位置。',
 'PROJECT:SAVE': '轉一格＝把現在的專案存起來。', 'PROJECT:NEW': '轉一格＝開新的空專案（會丟資料時再轉一格確認）。', 'PROJECT:LOAD': '轉一格＝載入存好的專案。',
 'SONG:LINE': '目前編輯的歌曲行。', 'SONG:PAT': '這一行用哪個 pattern。', 'SONG:BARS': '這一行播幾小節。', 'SONG:LINES': '整首歌有幾行。',
 'ARP:MODE': '琶音型態：\nUP 往上\nDN 往下\nUPDN\nRND 隨機\nORD 按的順序\nREPEAT\nCHORD 整個和弦等。', 'ARP:RATE': '每個音的長度（1/16 等）。', 'ARP:OCT': '琶音跨幾個八度。', 'ARP:GATE': '每個音實際響多長（百分比）。',
 'ARP 2:SWG': '琶音的搖擺感。', 'ARP 2:PROB': '每個音出現的機率，低於 100 會隨機漏掉。', 'ARP 2:HOLD': 'ON：放開鍵後琶音繼續（latch）。', 'ARP 2:ORD': 'NOTE：依音高排序\nPLAY：依你按下的順序。',
 'NOTES:STEP': '目前編輯哪一步（和弦會一個音一個音選）。', 'NOTES:NOTE': '這個音的音高。', 'NOTES:LEN': '這個音的長度（步數）。', 'NOTES:FORCE': '力度：GHOST、SOFT、NORM、HARD、ACC（重音）。',
 'PATTERN:LEN': 'pattern 長度（步數，最多 128）。', 'PATTERN:DIV': '每一步的長度（1/16 等），決定播放速度。', 'PATTERN:SWG': '這一軌自己的搖擺感。', 'PATTERN:GATE': '所有音的長度比例。',
 'GRID:SOUND': '要編輯哪一個鼓聲。', 'GRID:STEP': '移到哪一步。', 'GRID:HIT': '右轉在這一步放一擊、左轉清掉。', 'GRID:LEVEL': '這一擊的力度：GHOST、SOFT、NORM、HARD。',
 'KIT:KIT': '鼓組（ACOUSTIC、808、909、BOOMBAP…，最後是你的 USR / SYN 鼓組）。', 'KIT:LEVEL': '整組鼓的音量。', 'KIT:REVERB': '整組鼓送殘響的量。', 'KIT:PAN': '整組鼓的左右位置。',
 'SOUND:SOUND': '選哪一個鼓聲（也可以直接按鍵）。', 'SOUND:TUNE': '這個鼓聲的音高（半音）。', 'SOUND:DEC': '這個鼓聲的長短。', 'SOUND:LEVEL': '這個鼓聲的音量（−12 到 +6 dB）。',
 'SOUNDS:CAT': '音色類別：FAVS 最愛、BASS、KEYS、ORGAN、PAD、LEAD、PLUCK、STAB、FX、YOURS、DX7（鼓軌：KIT）。', 'SOUNDS:PAGE': '這個類別的第幾頁（每頁 16 個）。', 'SOUNDS:MOVE': '在 FAVS 裡把這個最愛往前 / 往後移一格。', 'SOUNDS:FAV': '右轉把目前音色加入最愛、左轉移除。',
 'PUNCH:FILTER': '總輸出的 DJ 濾波器。', 'PUNCH:DUST': '老取樣機質感。', 'PUNCH:DUCK': '大鼓側鏈抽吸。', 'PUNCH:TRK FLT': '目前這一軌的濾波器。',
 'KEY:CHORD': '和弦模式（同 SEL 的 CHORD）。', 'KEY:SCALE': '音階。', 'KEY:KEYS': '鍵盤怎麼對應音階（同 SEL 的 QNT）。', 'KEY:TRANSP': '移調。',
 'ERASE:SHIFT': '把整段音符往前 / 往後平移一步。', 'ERASE:LENGTH': 'pattern 長度。', 'ERASE:TRANSP': '整段音符移調。',
 'MIX:LVL': '這一軌的音量。', 'MIX:PAN': '這一軌的左右位置。', 'MIX:DLY': '這一軌送延遲的量。', 'MIX:REV': '這一軌送殘響的量。',
 'ROLL:RATE': '連打速度。',
 'STEPS:NOTE': '按步驟鍵時寫入的音高。', 'STEPS:SOUND': '按步驟鍵時寫入的鼓聲。', 'STEPS:DIV': '每一步的長度。', 'STEPS:SWING': '這一軌的搖擺感。', 'STEPS:STEPS': 'pattern 長度。', 'STEPS:VEL': '這一步的力度。', 'STEPS:RATCH': '這一步連打幾下（ratchet）。', 'STEPS:NUDGE': '這一步往前 / 往後微移。', 'STEPS:PROB': '這一步出現的機率。', 'STEPS:WHEN': '這一步在什麼條件下播（例如每 2 次一次、FILL 時）。',
 'MENU:COLOR': '螢幕配色。', 'MENU:KNOB ACCEL': '旋鈕加速：ON 時轉快一次跳比較多。', 'MENU:LIGHTS': '按鈕 / 鍵燈的亮度。', 'MENU:KEYS': '鍵盤燈：OFF、C 鍵、白鍵、全部。', 'MENU:NOTES': '彈奏時鍵燈跟著亮。', 'MENU:SPEAKER LOWCUT': '用機身喇叭時開 ON，切掉喇叭放不出的低頻並補成泛音，鼓會清楚很多；接耳機要關。', 'MENU:USB AUDIO': 'USB 音訊送什麼：MASTER 總輸出或 FULL。', 'MENU:USB RATE': 'USB 音訊取樣率（下次開機生效）。', 'MENU:FILTER RESO': '每軌濾波器的共振量（0 是乾淨）。', 'MENU:DRUM PREVIEW': 'ON 時在鼓格狀頁轉旋鈕選鼓聲會發聲。', 'MENU:2ND CORE': 'ON 用兩個 CPU 核心算聲音，可用的發聲數約加倍。', 'MENU:HARDWARE CALIBRATION': '按鈕與旋鈕的校準。', 'MENU:MIDI LEARN CLEAR': '清掉 MIDI LEARN 學到的對應。', 'MENU:VERSION': '韌體版本。', 'MENU:STEP ADVANCE': 'NOTES 頁放開鍵後是否自動跳下一步。',
 'SHEET:SLIDE': '滑音到下一個音。', 'SHEET:RATCHET': '這一擊連打幾下。', 'SHEET:NUDGE': '往前 / 往後微移。', 'SHEET:FILL': '只在 FILL 時才播。', 'SHEET:MOVE': '把這個音移到別的步。', 'SHEET:COPY': '複製。', 'SHEET:DELETE': '刪除。'
};
/* 音色引擎參數：'引擎:欄位' */
const E = {
 'ANALOG:WAVE': '振盪器波形：\nSAW 鋸齒（亮）\nSQR 方波（空）\nTRI 三角\nSIN 正弦（純）\nPWM 脈寬調變。', 'ANALOG:DTN': '第二個振盪器的走音量，越大越厚。', 'ANALOG:MIX': '兩個振盪器的混合比例。', 'ANALOG:NOIS': '加入白噪音的量。', 'ANALOG:CUT': '濾波器截止頻率，越低越悶。', 'ANALOG:RES': '濾波器共振。', 'ANALOG:DRV': '推進濾波器的失真量。', 'ANALOG:KTR': '鍵盤追蹤：高音時濾波器開更大。',
 'DIGITAL:ALG': '4 個運算子的連接方式（演算法 1–8）。', 'DIGITAL:R2': '運算子 2 的頻率倍數。', 'DIGITAL:R3': '運算子 3 的頻率倍數。', 'DIGITAL:R4': '運算子 4 的頻率倍數。', 'DIGITAL:IDX': 'FM 調變量，越大越亮、越金屬。', 'DIGITAL:MDEC': '調變的衰減時間：短是一聲「叮」，長是一直亮。', 'DIGITAL:FB': '回授，越大越粗糙。',
 'PHASE:WAVE': '相位失真波形。', 'PHASE:WAVE2': '第二個波形（或不用）。', 'PHASE:DCW': '失真量（亮度）。', 'PHASE:ENV': 'DCW 的包絡量。', 'PHASE:DTN': '走音。', 'PHASE:LINE': '兩條線的組合：MIX 混合或 RING 環形調變。', 'PHASE:SUB': '低八度的次振盪器。',
 'LOFI:CHIP': '晶片模式：4BIT、4B/2、8BIT、1BIT、STEP。', 'LOFI:WAVE': '波形：\nPLS 脈衝\nTRI\nSAW\nNOIS 噪音\nWRAM 波表。', 'LOFI:DUTY': '脈衝寬度 / 波表位置。', 'LOFI:CRSH': '降解析度的粗糙感。', 'LOFI:SWP': '音高滑掃（遊戲音效感）。', 'LOFI:VIB': '顫音。', 'LOFI:ARP': '晶片琶音：OFF、OCT、MAJ、MIN。', 'LOFI:TONE': '音色明暗。',
 'SAMPLE:SET': '取樣組：PIANO、BASS、VIBES、HORNS、STRGS、FLUTE、SCRCH、PERC、USR1–4。', 'SAMPLE:TUNE': '音高（半音）。', 'SAMPLE:BITS': '位元數，越低越粗糙。', 'SAMPLE:LOOP': '長音時是否循環。', 'SAMPLE:CUT': '音色明暗（濾波）。', 'SAMPLE:DRV': '失真。',
 'VOICE:VOWL': '母音（人聲共振峰）。', 'VOICE:VOWL2': '第二個母音。', 'VOICE:TALK': '從第一個母音變到第二個的時間。', 'VOICE:SHIFT': '共振峰移動（半音）。', 'VOICE:BUZZ': '聲帶嗡嗡聲。', 'VOICE:BRTH': '氣音。', 'VOICE:Q': '共振峰的尖銳度。', 'VOICE:RAND': '隨機變化。',
 'TRIO:WAVE': '三個振盪器的波形組合（16 種）。', 'TRIO:INT2': '振盪器 2 的音程（半音）。', 'TRIO:INT3': '振盪器 3 的音程（半音）。', 'TRIO:DTN': '走音。', 'TRIO:MODE': '濾波器型態：LP、BP、HP、NOT。', 'TRIO:CUT': '截止頻率。', 'TRIO:RES': '共振。', 'TRIO:PW': '脈寬。',
 'WHEEL:REG': '風琴音栓組合（16 種）。', 'WHEEL:SUB': '低音音栓群。', 'WHEEL:BODY': '中音音栓群。', 'WHEEL:TOP': '高音音栓群。', 'WHEEL:PERC': '打擊感泛音：2ND、3RD、SOFT、SLOW。', 'WHEEL:CLICK': '按鍵的喀聲。', 'WHEEL:DRV': '失真。', 'WHEEL:ROTR': '旋轉喇叭：OFF、SLOW、FAST。',
 'GRAIN:SRC': '顆粒合成的來源取樣。', 'GRAIN:POS': '從取樣的哪個位置取顆粒。', 'GRAIN:SIZE': '顆粒大小。', 'GRAIN:DENS': '顆粒密度。', 'GRAIN:PTCH': '音高（半音）。', 'GRAIN:SPRD': '顆粒的位置散布。', 'GRAIN:RAND': '隨機程度。', 'GRAIN:TONE': '音色明暗。',
 'FM6:ALG': '6 運算子演算法：PAT 用音色原本的，或 1–32。', 'FM6:FB': '回授。', 'FM6:MLVL': '調變器音量＝亮度。', 'FM6:MRAT': '調變器頻率比。', 'FM6:MEG': '調變器包絡變快 / 變慢。', 'FM6:VMOD': '力度影響亮度的程度。', 'FM6:DTUN': '載波器的走音散布。', 'FM6:PTCH': 'DX7 音色：\nF1–F8 原廠\nB1–B27 你的音色庫。',
 'PHYS:MODEL': '物理模型：\nMODAL 敲擊\nSTRNG 弦\nMEMB 鼓皮\nSYMP 共鳴弦。', 'PHYS:STRC': '結構（材質 / 和弦）。', 'PHYS:BRIT': '亮度。', 'PHYS:DAMP': '阻尼（餘音長短）。', 'PHYS:POS': '敲擊 / 撥弦位置。', 'PHYS:ACC': '重音。', 'PHYS:BOW': '擦弦量。', 'PHYS:EXC': '激發聲的比例。',
 'NOISE:MODE': '噪音種類：\nANLG 類比\nDUST 劈啪\nLFSR 數位\nMETA 金屬。', 'NOISE:COLR': '噪音顏色：白 → 粉紅 → 棕。', 'NOISE:FREQ': '濾波頻率。', 'NOISE:RES': '共振。', 'NOISE:TRK': '鍵盤追蹤。', 'NOISE:DENS': '脈衝密度。', 'NOISE:DRFT': '漂移。', 'NOISE:CRSH': '粗糙度。',
 'SLICE:SRC': '切片來源：BREAK 內建鼓段或 USR1–4。', 'SLICE:DIV': '切成 4、8、16、32 片，或 AUTO 依打擊自動切。', 'SLICE:STRT': '切片在鍵盤上的起點。', 'SLICE:PTCH': '播放速度＝音高。', 'SLICE:MODE': 'ONE 播完整片\nGATE 按著才播\nLOOP 按著循環。', 'SLICE:REV': '倒放。', 'SLICE:DCAY': '每片的淡出。', 'SLICE:TONE': '柔和的濾波。',
 'DRUMS:KIT': '鼓組。', 'DRUMS:TUNE': '整組鼓的音高。', 'DRUMS:DEC': '整組鼓的長短。', 'DRUMS:DRIVE': '整組鼓的失真。'
};

/* 縮寫與名詞：螢幕上看到的縮寫 → [英文全名, 中文, 一句話解釋] */
const G = {
 BPM:['Beats Per Minute','速度','每分鐘幾拍。數字越大歌越快。'], SWING:['Swing','搖擺','把每兩個音裡的第二個稍微延後，聽起來比較有律動。'], SWG:['Swing','搖擺','同 SWING。'],
 LEVEL:['Level','音量',''], LVL:['Level','音量',''], PAN:['Panorama','聲像','聲音在左右喇叭之間的位置。'], STEPS:['Steps','步數','pattern 有幾格（步）。'],
 DST:['Distortion','失真','把聲音推到破音，變得更粗、更兇。'], CHO:['Chorus','和聲效果','把聲音複製幾份並稍微走音，聽起來更寬、更厚。'], DLY:['Delay','延遲','回音效果。'], REV:['Reverb','殘響','模擬房間、大廳的空間迴響。也用在 REV（倒放）。'],
 FDBK:['Feedback','回授','效果的輸出再送回輸入，回音會重複很多次。'], COLR:['Color','音色明暗',''], CRT:['Chorus Rate','和聲速度',''], CDP:['Chorus Depth','和聲深度',''], DAMP:['Damping','阻尼','讓高頻比較快消失，聲音變暗。'],
 FILT:['Filter','濾波器','把某些頻率切掉或加強，最常用來讓聲音變亮或變悶。'], FLT:['Filter','濾波器',''], CUT:['Cutoff','截止頻率','濾波器從哪個頻率開始切。'], RES:['Resonance','共振','在截止頻率附近加強，聲音變尖、有「啾」聲。'], KTR:['Key Tracking','鍵盤追蹤','彈越高的音，濾波器跟著開越大。'],
 LP:['Low Pass','低通','讓低頻通過、切掉高頻，聲音變悶。'], HP:['High Pass','高通','讓高頻通過、切掉低頻，聲音變薄。'], BP:['Band Pass','帶通','只留中間一段頻率，像收音機。'],
 ENV:['Envelope','包絡','一個音從按下到消失，音量（或音色）隨時間的變化。'], ADSR:['Attack Decay Sustain Release','包絡四階段','起音、衰減、持續、釋放。'],
 ATK:['Attack','起音','按下後音量升到最大要多久。'], DEC:['Decay','衰減','到最大後降到持續音量要多久。鼓的 DEC 是鼓聲長短。'], SUS:['Sustain','持續','按著不放時維持的音量（是音量，不是時間）。'], REL:['Release','釋放','放開後聲音多久消失。'],
 LFO:['Low Frequency Oscillator','低頻振盪器','慢到聽不出音高、會循環的波，用來自動搖動音高、音量或亮度。'], RATE:['Rate','速度','LFO、琶音、連打等的快慢。'], PHS:['Phase','相位','波形從哪個位置開始。'], TRIG:['Trigger','觸發','什麼時候讓 LFO 從頭開始。'], POL:['Polarity','極性','BI 上下兩邊擺動、UNI 只往一邊。'],
 PIT:['Pitch','音高',''], SHP:['Shape','波形 / 形狀',''], AMP:['Amplitude','音量（振幅）',''], DEST:['Destination','去向','調變要送去控制哪個參數。'],
 OSC:['Oscillator','振盪器','產生聲音的來源，決定基本波形（鋸齒、方波…）。'], WAVE:['Waveform','波形','SAW 鋸齒（亮、像弦樂銅管）\nSQR 方波（空、像單簧管）\nTRI 三角\nSIN 正弦（最純）。'], DTN:['Detune','走音','兩個振盪器稍微不同音高，聲音變厚。'], DTUNE:['Detune','走音',''], NOIS:['Noise','噪音','沒有音高的嘶嘶聲，用來加空氣感或做打擊聲。'], DRV:['Drive','推力 / 失真',''],
 VCE:['Voice mode','發聲方式','POLY 複音可彈和弦\nMONO 單音\nLEG 圓滑\nUNI 齊奏。'], POLY:['Polyphonic','複音','可以同時發好幾個音（和弦）。'], MONO:['Monophonic','單音','一次只發一個音，適合貝斯、主旋律。'], LEG:['Legato','圓滑','連著彈時不重新起音。'], UNI:['Unison','齊奏','好幾個聲部疊在同一個音上，很厚。'],
 GLIDE:['Glide / Portamento','滑音','從一個音滑到下一個音。'], GLD:['Glide','滑音',''], GLMOD:['Glide Mode','滑音算法',''], PRIO:['Note Priority','發音優先','單音時同時按多鍵聽哪一個。'], TRIM:['Trim','音量微調',''],
 SEL:['Select / Scale','調性與和弦','（按鈕）設定調、音階、和弦。'], ROOT:['Root','主音','歌曲的調，例如 C。'], SCL:['Scale','音階','CHR 半音階（全部 12 音）\nMAJ 大調\nMIN 小調\nPENT 五聲等。'], CHR:['Chromatic','半音階','12 個音全部可用。'], QNT:['Quantize','量化','把音修正到音階內或對齊格子。'], QUANT:['Quantize','量化','錄音時把音符對齊到格子上。'],
 CHORD:['Chord','和弦','一次響好幾個音。'], TRANS:['Transpose','移調','整體升降幾個半音。'], TRANSP:['Transpose','移調',''], TRN:['Transpose','移調',''], STRUM:['Strum','撥弦','和弦的音一個一個出來。'], VLEAD:['Voice Leading','聲部進行','換和弦時挑最近的轉位，聽起來順。'],
 ARP:['Arpeggiator','琶音器','按住和弦，自動把音一個一個輪流彈出來。'], OCT:['Octave','八度','高八度＝同一個音名但高一倍頻率。'], GATE:['Gate','音長比例','每個音實際響的長度佔一格的百分比。'], PROB:['Probability','機率','每個音出現的機率。'], ORD:['Order','順序',''], HOLD:['Hold / Latch','保持','放開鍵後繼續。'],
 SEQ:['Sequencer','音序器','自動按格子播放音符的機器，SLOOP 的核心。'], STEP:['Step','步 / 格','pattern 裡的一格，通常是 16 分音符。'], PATTERN:['Pattern','樂句','一段會循環的音符（每軌 8 個，最長 128 步）。'], PAT:['Pattern','樂句',''], LEN:['Length','長度',''], DIV:['Division','步長','每一格的長度：\n1/16 是十六分音符\n1/8 是八分音符\nT 是三連音\n. 是附點。'],
 RATCH:['Ratchet','連打','同一格裡快速重複好幾下，常用在 hi-hat。'], RATCHET:['Ratchet','連打',''], NUDGE:['Nudge','微移','把音稍微往前或往後挪，不在格子正中。'], SLIDE:['Slide','滑音',''], FILL:['Fill','過門','只在 FILL 時才播的音，用在段落結尾。'], VEL:['Velocity','力度','彈得多大力（FM-1 的鍵沒有力度感應，用 GHOST/SOFT/NORM/HARD 表示）。'], FORCE:['Force','力度',''], ACC:['Accent','重音',''],
 HIT:['Hit','一擊',''], KIT:['Drum Kit','鼓組','16 個鼓聲的組合。'], TUNE:['Tune','調音','音高。'], CH:['Channel','MIDI 通道','1–16，讓不同樂器各收各的訊息。'],
 SLCR:['Slicer','切片器','照節奏把聲音切斷，做出斷奏感。'], STUT:['Stutter','結巴','重複一小段。'], DEPTH:['Depth','深度',''], INSERT:['Insert effect','插入效果','只作用在一軌上的效果（相對於多軌共用的「送出效果」）。'], MIX:['Mix','混合 / 乾濕比','原音和效果聲的比例。'],
 SEND:['Send','送出','每軌送多少到共用效果（DLY、REV、CHO）。'], DUCK:['Ducking / Sidechain','側鏈壓縮','大鼓一響就把其他聲音壓下來，做出「抽吸」律動。'], DUST:['Dust','老機器質感','降位元、降取樣、加噪音，像老取樣機或唱片。'], ROLL:['Roll','連打','按住時一直重複。'],
 PUNCH:['Punch-in effect','即時效果','按著才作用、放開就恢復的表演用效果。'], TEXTURE:['Texture','背景質感','鋪在底下的環境聲。'], SRC:['Source','來源',''], MOVE:['Move','起伏 / 移動',''],
 MIDI:['Musical Instrument Digital Interface','MIDI','樂器之間傳音符、控制訊號的標準，不是聲音本身。'], SYNC:['Sync','同步','跟某個時脈或拍子對齊。'], INT:['Internal','內部',''], CLOCK:['MIDI Clock','時脈','讓多台機器速度一致的訊號。'], USB:['USB','USB',''], TRS:['TRS','3.5mm MIDI 接頭',''], BEND:['Pitch Bend','彎音',''], CC:['Control Change','控制訊息','MIDI 裡用來轉旋鈕的訊息。'],
 CPU:['CPU load','處理器負載','太高時會自動少發幾個音。'], ALG:['Algorithm','演算法','FM 合成中運算子的連接方式。'], FM:['Frequency Modulation','頻率調變合成','用一個波去快速改變另一個波的頻率，做出鐘聲、電鋼琴等金屬感音色。'], IDX:['Index','調變量','FM 的亮度。'], FB:['Feedback','回授',''], MDEC:['Modulator Decay','調變衰減',''],
 ANALOG:['Analog (virtual)','類比（模擬）引擎','模擬傳統類比合成器：振盪器→濾波器。'], DIGITAL:['Digital FM','4 運算子 FM 引擎',''], SAMPLE:['Sampler','取樣引擎','播放錄好的真實樂器聲。'], GRAIN:['Granular','顆粒合成','把取樣切成很小的顆粒重組。'], LOFI:['Lo-fi chip','8-bit 晶片引擎','電玩主機的聲音。'], PHYS:['Physical modeling','物理模型','用數學模擬弦、鼓皮、金屬條的振動。'], WHEEL:['Tonewheel','音輪風琴','模擬 Hammond 風琴。'], PHASE:['Phase distortion','相位失真','Casio CZ 風格。'], TRIO:['Three oscillators','三振盪器',''], FM6:['6-operator FM','DX7 式 FM',''],
 GHOST:['Ghost note','鬼音 / 輕擊','非常輕的音。'], HARD:['Hard','重擊',''], NORM:['Normal','一般',''], LOOP:['Loop','循環',''], SONG:['Song','歌曲模式','依排好的順序播放各段 pattern。'], CHAIN:['Chain','串接','幾個 pattern 依序輪流播。'], LAYER:['Layer','功能層','按住某顆功能鈕時，鍵盤和旋鈕暫時變成別的功能。'],
 RESCUE:['Rescue','救援模式','開機時按住 OCT−，用空專案啟動。'], FAV:['Favourite','最愛',''], CAT:['Category','類別',''], DR:['Drum','鼓',''], ST:['Semitone','半音',''], ct:['cent','音分','1/100 個半音。']
};
function gloss(label) { const l = (label || '').replace(/\s+\d$/, '').trim(); return G[l] || G[l.toUpperCase()] || null; }
const ENGINE_PAGES = new Set(['OSC', 'FLT', 'OPS', 'MOD', 'PHS', 'LINE', 'CHIP', 'MOTN', 'SET', 'TONE', 'VOWL', 'BARS', 'GRAN', 'SPRY', 'PATCH', 'BODY', 'EXCT', 'SRC', 'MOVE', 'CUT', 'PLAY', 'SOUNDS']);
const CATS = new Set(['FAVS', 'BASS', 'KEYS', 'ORGAN', 'PAD', 'LEAD', 'PLUCK', 'STAB', 'FX', 'YOURS', 'DX7', 'KIT', 'YOUR KITS']);
function pageOf(u) {   /* u: {page, name, title, eng} */
  const id = +u.page, base = (u.name || '').replace(/\s+\d+\/\d+$/, '').replace(/\s+\d+-\d+$/, '').trim();
  if (id === 0) return 'TRACKS'; if (id === 20) return 'VIS'; if (id === 21) return 'SPLASH'; if (id === 22) return 'RECSCR'; if (id === 23) return 'MENU';
  if (id === 16) return base === 'SHEET' ? 'SHEET' : 'GRID'; if (id === 18) return base === 'SHEET' ? 'SHEET' : 'NOTES'; if (id === 12) return 'PUNCH'; if (id === 19) return 'SONG';
  if (base) { if (base === 'REV/CHO' || PAGE[base]) return base; if (ENGINE_PAGES.has(base) || id === 2 || id === 3) return 'ENGINE'; return base; }
  const t = (u.title || '').trim();
  if (CATS.has(t)) return 'SOUNDS'; if (t === 'SONG') return 'PSONG'; return t || '?';
}
/* 畫面上旋鈕欄位以外的東西（依韌體 app/ui.c 的畫法整理） */
const PARTS = {
 LIVE: [
  ['大數字＋BPM', '速度：每分鐘幾拍。在主畫面轉 SELECT 就能改。'],
  ['■ 方塊 / ▶ 三角', '播放狀態：灰色方塊＝停止，白色三角＝正在播放。按 PLAY 切換。'],
  ['LOOP / SONG', '停止時顯示播放模式。\n\nLOOP＝每一軌一直重複自己目前的 pattern\nSONG＝照 SONG 頁排好的順序播整首歌。\n\n切換：按住 SAVE＋白鍵 13。\n播放時這裡改成顯示「小節.拍」，例如 3.2＝第 3 小節第 2 拍。'],
  ['四個小方塊', '一小節的四拍。播放時亮到哪一拍就是現在在第幾拍，第一拍是紅色。'],
  ['右上角的數字方塊', '目前這一軌正在播第幾個 pattern（1–8，每軌有 8 個）。顏色是這一軌的顏色，停止時變暗。如果變成黃色閃爍，代表你已經選了下一個 pattern，會在這一小節結束時換過去。換 pattern：按住 SAVE＋白鍵 1–8。'],
  ['電池圖示', '電量。網頁版固定顯示 85%。'],
  ['紅色 REC 與圓點', '錄音中（圓點恆亮）或待錄（圓點閃爍）。']
 ],
 TRACKS: [
  ['左邊的彩色數字 1–5', '五軌：1–4 是合成器軌，5 是鼓軌。亮的那一格是目前選中的軌（轉 ALGORITHM 換軌），旋鈕和鍵盤都作用在這一軌。'],
  ['白字＋彩色字', '白字是這一軌的音色名稱，後面淡色的字是它用的音色引擎（DIGITAL、DRUMS…）。名字太長時引擎會被省略。'],
  ['一排 16 個小格', '這一軌 pattern 的 16 步。有顏色的格子＝那一步有音符；播放時下面的白線是播到哪一步。'],
  ['右邊的短橫條', '這一軌的音量（LEVEL）。靜音時是空的，並顯示 MUTE；獨奏顯示 SOLO；正在錄這一軌顯示紅色 REC。']
 ],
 HEAD: [
  ['左上 ■ / ▶', '停止 / 播放中。旁邊的紅點＝錄音中或待錄。'],
  ['數字', '速度 BPM。'],
  ['OCT ±n', '鍵盤目前升 / 降了幾個八度（OCT−、OCT+ 調整）；0 時不顯示。'],
  ['彩色小方塊裡的數字', '目前選中的是第幾軌（1–5）。換軌：轉 ALGORITHM。'],
  ['電池圖示', '電量（網頁版固定 85%）。'],
  ['最上面一行跳出的字', '暫時的提示訊息，例如存檔成功、換了 pattern；紅字是錯誤提醒。']
 ],
 FOOT: [
  ['底下一排細線', '這一軌 pattern 的 16 步：彩色直線＝那一步有音符，底下的白點是正在播的那一步。'],
  ['最下面一行', '左邊白字：音色引擎（例如 ANALOG）\n中間黃字：音色名稱\n右邊灰字：這一頁的名稱和頁碼（例如 LFO 1/3）。\n\n怎麼改：\n① 引擎跟著音色走，沒有單獨切換引擎的旋鈕，換一個用別的引擎做的音色，引擎就跟著換。\n② 換音色：轉 PRESETS（會跳出 SOUNDS 選單），或連點 EDIT 到最後一頁 SOUNDS，用白鍵直接選；轉 SELECT 換類別 / 頁。\n③ 換頁：轉 SELECT 到上一頁 / 下一頁，或再點一次同一顆功能鈕（例如在 LFO 頁就再點 LFO）。\n④ 想從乾淨的聲音重新調：SAVE > TOOLS 的 INIT（轉兩格確認）。']
 ],
 GRAPH: {
  5: ['包絡曲線', '把 ATK、DEC、SUS、REL 畫成音量隨時間變化的形狀：先往上（起音）、降到持續音量、放開後落到 0。'],
  10: ['LFO 波形', 'LFO 的形狀（正弦、三角、鋸齒、方波、隨機），也就是它搖動參數的方式。'],
  7: ['四根直條', '把四個旋鈕的值畫成直條，越高送得越多。'],
  15: ['琶音預覽', '照目前的設定，按住的和弦會被彈成哪些音：每格一步，越高的方塊音越高。'],
  24: ['16 格切片', '一小節 16 格：實心＝聲音通過，空的＝切掉，斜線＝STUT 重複；底下白線是正在播的那一格。'],
  big: ['中間的大字', '把上面四個欄位放大再顯示一次：左上 KNOB 1、右上 KNOB 2、左下 KNOB 3、右下 KNOB 4，意思和上面一樣。只有一個欄位時置中。']
 } ,
 LAYER: [
  ['大標題與旁邊的小字', '這一層（或這一頁）的名稱，例如 STEPS、MIX；旁邊的小字是提示或目前狀態。右上角出現 LOCK＝這一層被鎖住了（按住時點 HOME 可鎖住 / 解鎖）。'],
  ['16 個方塊', '對應鍵盤上的 16 個白鍵：左上是白鍵 1，往右、往下數到右下的白鍵 16。每格寫著按那個鍵會做什麼；亮的格子＝目前選中或開啟，白框＝正在播。\n\n滑鼠移到某一格（或鍵盤上的鍵）會說明那個鍵在這一層做什麼。']
 ],
 PUNCH: [
  ['大標題與旁邊的小字', 'PUNCH 即時效果層；旁邊是提示。'],
  ['鍵盤圖', '把鍵盤畫成四排：下面的長條是白鍵，上面的小框是黑鍵，每個鍵上寫著它的效果名稱。按著的那個鍵會變白，效果只在按著時作用。']
 ],
 GRID: [
  ['DRUMS 與右邊的名字', '左：頁名\n右：目前選中的鼓聲（按黑鍵或轉 KNOB 1 選）。'],
  ['16×16 格子', '每一橫排是一個鼓聲（共 16 個），每一直行是一步（16 步）。亮的格子＝那一步會打。選中的那一排用這一軌的顏色，顏色深淺是力度，格子裡的小缺口是連打次數；白框是目前選的步，最上面的白線是播放位置。']
 ],
 NOTES: [
  ['頁名與右上的數字', '頁名（NOTES）；右上的彩色方塊是目前的軌號。'],
  ['左邊的音名', '標出每個 C（例如 C4、C5）的位置；白色的是目前選的那個音。'],
  ['鋼琴捲簾', '橫向是時間（一步一步），縱向是音高。色塊＝音符，越長響越久。空心＝GHOST 輕音，淡色＝SOFT，上緣白線＝重音，右邊小橫線＝滑音，白框＝目前選的音。綠色直線是播放位置，較亮的直條是現在要寫入的那一步。']
 ],
 SONG: [
  ['大標題與旁邊的狀態', 'SONG 歌曲頁。旁邊的小字：\n2/3＝SAVE 頁的第 2 頁（再點 SAVE 換到 PROJECT 頁）\nLOOP／SONG／SONG REC＝目前的播放模式（SONG REC＝正在錄歌）\nALL／THIS TRACK＝換 pattern 時是全部軌一起換，還是只換這一軌（SAVE＋白鍵 15 切換）。'],
  ['行號', '每一橫排是歌曲的一行，最多同時看到 5 行。數字是第幾行；底色較亮、左邊有白條的是目前選的那一行（轉 KNOB 1 選）。'],
  ['pattern 方塊', '方塊裡的數字＝這一行裡「這一軌」播第幾個 pattern（轉 KNOB 2 改）。方塊是灰色的表示那個 pattern 還是空的。'],
  ['BARS', '這一行播幾小節（轉 KNOB 3 改）。'],
  ['MIX 與 OFF', 'MIX＝這一行裡別的軌播的 pattern 跟這一軌不一樣（各軌混搭）\n紅色 OFF＝這一軌在這一行被靜音。\n\n正在播的那一行底下會有一條白線。'],
  ['EMPTY: SAVE + 14, PLAY', '歌曲還是空的。錄一首：按住 SAVE＋白鍵 14（SONG REC），再按 PLAY，一邊播一邊用 SAVE＋白鍵 1–8 換 pattern，換的順序就會記成一行一行；再按一次 SAVE＋14 結束。']
 ],
 REC: [
  ['中間的指示', '照字做：\nPLAY A NOTE＝彈第一個音就開始錄\nPRESS PLAY＝按 PLAY 先數四拍\nPLAY FREELY＝自由彈。\n\nCOUNT-IN 時的大數字是倒數。\nFREE TAKE（自由錄）顯示已錄秒數，以及會變成幾小節、多少 BPM。'],
  ['軌道列表', '五軌；紅框那一軌就是要錄進去的軌。']
 ],
 MENU: [
  ['MENU 與右邊的字', '設定選單；右邊是目前分區和它是第幾個（例如 SCREEN 1/5）。'],
  ['分區標籤', '五個分區：\nSCREEN 螢幕\nLIGHTS 燈光\nAUDIO 聲音\nSEQ 音序器\nSYSTEM 系統。\n\n亮的是目前分區，轉 SELECT 切換，點 HOME 關閉選單。']
 ],
 KITP: [
  ['鼓組名與 GRID / KIT / SOUND', '左：鼓組名稱\n右：鼓軌 EDIT 的三頁，旁邊有色條的是現在這一頁（再點 EDIT 換頁）。'],
  ['16 個 pad', '鼓組的 16 個鼓聲，打到時會亮；白框＝目前選的鼓聲（SOUND 頁），紅點＝這個鼓聲被靜音。']
 ],
 VIS: [
  ['整個畫面', '視覺化動畫，跟著音樂動。轉 SELECT 換風格，點 HOME 或任一頁面按鈕回去。']
 ]

};
/* 每個東西在 240×240 螢幕上的位置（照 app/ui.c） */
const R5 = f => [0, 1, 2, 3, 4].map(f);
const RECT = {
  LIVE: [[[2,2,62,34]],[[102,4,16,16]],[[120,3,58,18]],[[102,24,38,11]],[[208,0,32,24]],[[217,24,23,14]],[[172,2,66,20]]],
  TRACKS: [R5(i=>[0,40+28*i,30,28]),R5(i=>[32,40+28*i,166,15]),R5(i=>[32,56+28*i,162,10]),R5(i=>[196,56+28*i,42,10])],
  HEAD: [[[2,2,26,16]],[[32,0,34,20]],[[62,0,100,20]],[[166,0,16,20]],[[215,0,23,16]],[[0,0,240,20]]],
  FOOT: [[[0,198,240,18]],[[0,216,240,24]]],
  GRAPH: [[0,72,240,126]]
};
const R4 = f => [0, 1, 2, 3].map(f);
Object.assign(RECT, {
  LAYER: [[[0,0,240,40]], [[0,40,240,144]]],
  PUNCH: [[[0,0,240,40]], [[0,40,240,144]]],
  GRID: [[[0,0,240,43]], [[0,44,240,132]]],
  NOTES: [[[0,0,200,43],[202,4,36,34]], [[0,45,30,131]], [[30,45,208,131]]],
  SONG: [[[0,0,240,40]], R5(i=>[2,44+27*i,46,24]), R5(i=>[48,44+27*i,30,24]), R5(i=>[80,44+27*i,88,24]), R5(i=>[168,44+27*i,70,24]), [[10,92,220,28]]],
  REC: [[[0,42,240,64]], [[0,106,240,78]]],
  MENU: [[[0,0,240,21]], [[0,21,240,24]]],
  KITP: [[[0,40,240,44]], [[0,84,240,100]]],
  VIS: [[[0,0,240,240]]]
});
const FRAME = new Set([2,3,4,5,6,7,9,10,11,13,14,15,17,24]), GRAPHED = new Set([5,7,10,15,24]);
/* 回傳 {list:[[名稱, 說明, 位置]], knobs:[y,h] 四個旋鈕欄的位置（橫排）或 rows:true（設定選單直排）, big:是否有放大的四格} */
function parts(u, pg) {
  const id = +u.page, P = lang === 'en' && EN().PARTS && EN().PARTS.VIS ? EN().PARTS : PARTS;
  const zip = (k) => P[k].map((e, j) => [e[0], e[1], RECT[k][j]]);
  if (pg === 'TRACKS') return { list: zip('LIVE').concat(zip('TRACKS')), knobs: [184, 56] };
  if (id === 22) return { list: zip('LIVE').concat(zip('REC')), knobs: [184, 56] };
  if (id === 8 && (pg === 'KIT' || pg === 'SOUND')) return { list: zip('LIVE').concat(zip('KITP')), knobs: [184, 56] };
  if (id === 23) return { list: zip('MENU'), rows: true };
  if (id === 20) return { list: zip('VIS'), knobs: null };
  if (id === 12) return { list: zip('PUNCH'), knobs: [184, 56] };
  if (id === 16) return { list: zip('GRID'), knobs: [180, 60] };
  if (id === 18) return { list: zip('NOTES'), knobs: [180, 60] };
  if (id === 19) {                                   /* 有幾行就框幾行；空的歌曲只框中間的提示 */
    const n = Math.min(5, +(u.k && u.k.LINES) || 0), L = zip('SONG');
    return { list: n ? L.slice(0, 5).map((e, j) => j ? [e[0], e[1], e[2].slice(0, n)] : e) : [L[0], L[5]], knobs: [184, 56] };
  }
  if (id === 1) return { list: zip('LAYER'), knobs: [180, 60] };
  if (FRAME.has(id) || id === 8) {
    const gk = GRAPHED.has(id) ? id : 'big', g = P.GRAPH[gk];
    return { list: zip('HEAD').concat([[g[0], g[1], RECT.GRAPH]]).concat(zip('FOOT')), knobs: [22, 50], big: gk === 'big' };
  }
  return null;
}
/* 語言切換：'zh' 用這個檔的中文，'en' 用 help_en.js */
let lang = 'zh';
const EN = () => window.SLOOP_HELP_EN || { PAGE: {}, F: {}, E: {}, G: {} };
function setLang(l) { lang = l === 'en' ? 'en' : 'zh'; }
function pageText(pg) { return lang === 'en' ? (EN().PAGE[pg] || PAGE[pg]) : PAGE[pg]; }
function glossList() {
  if (lang !== 'en') return G;
  const o = {}, x = EN().G; for (const k in G) o[k] = [G[k][0], '', x[k] || '']; return o;
}
function glossAt(label) { const g = gloss(label); if (!g || lang !== 'en') return g; const l = (label || '').replace(/\s+\d$/, '').trim(); const k = G[l] ? l : l.toUpperCase(); return [g[0], '', EN().G[k] || '']; }
function field(pg, eng, label) {
  if (lang === 'en') { const en = EN(); const r = fieldIn(en.F, en.E, pg, eng, label); if (r) return r; }
  return fieldIn(F, E, pg, eng, label);
}
function fieldIn(F, E, pg, eng, label) {
  const l = (label || '').replace(/\s+\d$/, '').trim(); if (!l) return null;
  if (pg === 'ENGINE') return E[eng + ':' + l] || F[l] || null;
  if ((pg === 'ENV' || pg === 'ENV DEST') && eng === 'DRUMS') return E['DRUMS:' + l] || null;
  return F[pg + ':' + l] || E[eng + ':' + l] || null;
}
return { PAGE, pageOf, field, gloss: glossAt, G, setLang, pageText, glossList, parts, get lang() { return lang; } };
})();
