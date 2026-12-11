/* 按住功能鈕時（或在特別的頁面），黑白鍵不只是發聲：這裡說明每個鍵在那一層做什麼。
 * 依據：sloop3-fm1 fw/main.c 的 keys() 與 ui 的方塊文字（由 fw.wasm 的 w_tiles 讀出）。
 * T = {w:[[style,text]×16], b:[[style,text]×11], sub, drum, playing, pick} */
(function () {
const PAD = ['KICK','KICK2','SNARE','CLAP','HAT','OPEN','PEDAL','RIM','SNR 2','TOM L','TOM H','CRASH','RIDE','SHAKE','CONGA','BELL'];
const DB_A = [0,2,7,3,4,5,9,11,12,13,15], DB_B = [1,8,7,3,6,5,10,11,12,14,15];
const NOTE = ['F','F#','G','G#','A','A#','B','C','C#','D','D#','E'];
const WID = [0,2,4,6,7,9,11,12,14,16,18,19,21,23,24,26], BID = [1,3,5,8,10,13,15,17,20,22,25];
const noteOf = k => NOTE[k % 12] + (3 + Math.floor((k + 5) / 12));
const pair = i => DB_A[i] === DB_B[i] ? PAD[DB_A[i]] : PAD[DB_A[i]] + ' / ' + PAD[DB_B[i]];

const PK = {
 zh: {
  '1/4':'把剛剛那 1/4 拍的聲音一直重複（循環）。', '1/8':'把剛剛那 1/8 拍一直重複，比 1/4 更快。', '1/16':'把剛剛那 1/16 拍一直重複，像連發。', '1/32':'把剛剛那 1/32 拍一直重複，幾乎變成嗡嗡聲。',
  STUT:'很短的片段快速連發，像口吃（stutter）。', REV:'把剛剛的聲音倒過來播（reverse）。', STOP:'像錄音帶停機：速度和音高一路往下掉到停。', HALF:'半速播放：變慢、音高低一個八度。',
  LP:'低通濾波掃頻：高音被慢慢切掉，聲音變悶。', HP:'高通濾波掃頻：低音被慢慢切掉，聲音變薄。', PHONE:'電話 / 小收音機那種窄窄的聲音。', CRUSH:'降低位元數（bitcrush）：粗糙的數位破音。',
  ALIAS:'降低取樣率：帶金屬味的數位失真。', GATE:'每 1/16 拍快速開關音量，把聲音切成一段一段。', ECHO:'把整個混音送進延遲，產生回音。', WOBBL:'錄音帶轉速不穩，音高搖晃（wobble）。',
  '-LOW':'切掉低頻：大鼓和貝斯消失（kill low）。', '-MID':'切掉中頻（kill mid）。', '-HIGH':'切掉高頻：鈸和高音消失（kill high）。', RWND:'倒帶音效（rewind）。',
  'OCT+':'整個混音升高一個八度。', FLANG:'Flanger：像噴射機掠過的掃動聲。', PAN:'聲音自動在左右之間來回移動（auto pan）。', FREEZ:'凍結：抓住當下的聲音，一直延續下去。',
  '8T':'用 1/8 三連音的長度循環重複。', MONO:'立體聲變單聲道。', FADE:'音量慢慢淡出。'
 },
 en: {
  '1/4':'Repeats the last 1/4 beat over and over (a loop).', '1/8':'Repeats the last 1/8 beat, faster than 1/4.', '1/16':'Repeats the last 1/16 beat, like a drum roll.', '1/32':'Repeats the last 1/32 beat, almost a buzz.',
  STUT:'A very short slice fired fast, like a stutter.', REV:'Plays the last moment backwards (reverse).', STOP:'Tape stop: speed and pitch fall until it stops.', HALF:'Half speed: slower and an octave lower.',
  LP:'Low-pass sweep: the highs fade out, the sound gets muffled.', HP:'High-pass sweep: the lows fade out, the sound gets thin.', PHONE:'The narrow sound of a phone or small radio.', CRUSH:'Bitcrush: fewer bits, a rough digital grit.',
  ALIAS:'Lower sample rate: a metallic digital distortion.', GATE:'Switches the volume on and off every 1/16 beat, chopping the sound.', ECHO:'Sends the whole mix into the delay: an echo.', WOBBL:'Unsteady tape speed: the pitch wobbles.',
  '-LOW':'Cuts the lows: kick and bass disappear (kill low).', '-MID':'Cuts the mids (kill mid).', '-HIGH':'Cuts the highs: cymbals and top end disappear (kill high).', RWND:'A rewind sound effect.',
  'OCT+':'The whole mix one octave up.', FLANG:'Flanger: a sweeping jet-plane sound.', PAN:'The sound moves left and right by itself (auto pan).', FREEZ:'Freeze: grabs the sound of this moment and holds it.',
  '8T':'Loops in 1/8-triplet lengths.', MONO:'Stereo becomes mono.', FADE:'The volume slowly fades out.'
 }
};

const Z = {
 kw: n => '白鍵 ' + n, kb: n => '黑鍵 ' + n, tile: n => '方塊 ' + n,
 none: '在這一層沒有作用，也不會發聲。',
 tileIsKey: n => '這一格對應白鍵 ' + n + '。\n\n',
 punchEnd: '\n\n按著才作用在整個混音上，放開就恢復。',
 MENU: { 0:'打開上次存的專案。\n\n如果有還沒存的改動，第一次按會顯示 AGAIN: CHANGES LOST，3 秒內再按一次才打開（沒存的改動會不見）。\n從沒存過會顯示 NOTHING SAVED YET。',
         2:'開一個新的空白專案。\n\n要按兩次：第一次顯示 AGAIN FOR A NEW ONE，3 秒內再按一次才清空。',
         4:'把整個專案存進機器（所有軌、pattern、歌曲、音色設定）。' },
 menuT: ['MENU 與右邊的字', '按住 HOME 時的設定選單。右邊是目前的分區名稱（SCREEN、LIGHTS、AUDIO、SEQ、SYSTEM），轉 SELECT 換分區。\n\n這時白鍵 1、3、5 是專案鍵：\n白鍵 1＝OPEN 打開\n白鍵 3＝NEW 新專案\n白鍵 5＝SAVE 存檔'],
 MIX: {
  mute: n => '第 ' + n + ' 軌靜音開關。\n\n亮＝有聲音\n暗＝靜音\n裡面的長條＝這一軌現在的音量。',
  solo: n => 'S' + n + '：第 ' + n + ' 軌獨奏（solo）開關。\n\n開了 solo 的軌才聽得到，可以同時開好幾軌；全部關掉就恢復。',
  10: '按著時打過門（fill），放開就停。', 11: '在下一小節自動打一小節過門。再按一次取消。',
  12: '在這一層沒有作用。', 13: '這一格只是提示：白鍵 16 是 TAP 拍速鍵。按這個鍵沒有作用。', 14: '這一格顯示目前的 BPM（每分鐘幾拍）。按這個鍵沒有作用。',
  15: 'TAP 拍速：照你要的節奏連點幾下，BPM 會變成你點的速度。',
  b0: 'MIDI LEARN 開關。\n\n開啟後螢幕提示 TURN A KNOB：動外接 MIDI 控制器的旋鈕，再轉機器上要對應的旋鈕，兩個就綁在一起。\n再按一次結束（MIDI LEARN DONE）。'
 },
 mixT: ['MIX 與右邊的提示', '按住 GLO 的混音層。\n\n1-5 MUTE＝上排白鍵 1–5 是第 1–5 軌的靜音\n6-10 SOLO＝白鍵 6–10 是第 1–5 軌的獨奏\nALGO: TRACK＝轉 ALGORITHM 換 KNOB 1–4 要調的軌（白框那一軌）。\n\nKNOB 1–4 調那一軌的 LVL 音量、PAN 左右、DLY 延遲量、REV 殘響量。'],
 SONG: {
  pat: n => 'Pattern ' + n + '。\n\n點一下：換到這個 pattern（播放中會在下一小節換）。同時按好幾個＝串接（CHAIN），依序輪流播。\n按住 1.5 秒：方塊慢慢填滿，滿了就把目前的內容存進 pattern ' + n + '，並存專案。\n\n實心＝現在在播\n黃框閃＝排隊中，下一小節換過去\n暗底＝有內容\n空的＝還沒有內容\n角落小點＝內容跟現在這個不一樣\nAGAIN＝3 秒內再按一次就存進去',
  8: '在這一層沒有作用。',
  12: 'LOOP / SONG 播放模式切換（黑鍵 2 也一樣）。\n\nLOOP＝每一軌一直重複自己的 pattern\nSONG＝照錄好的歌曲順序播。\n\n在 SONG 頁按時，會從目前那一行開始播。沒錄過歌曲會顯示 NO SONG: REC。',
  13: 'SONG REC 錄歌曲（黑鍵 1 也一樣）。\n\n按一下：從下一小節開始，把你接下來切換 pattern 的順序錄成一首歌。\n再按一次：停止並保留（SONG KEPT）。\n錄的時候方塊變紅。',
  14: '換 pattern 的範圍（黑鍵 3 也一樣）。\n\nALL＝所有軌一起換\nTRACK＝只換目前這一軌',
  15: '打開 SONG 頁：看和編輯歌曲的每一行（播哪個 pattern、幾小節）。',
  b0: '同白鍵 14：SONG REC 錄歌曲。', b1: '同白鍵 13：LOOP / SONG 切換。', b2: '同白鍵 15：ALL / TRACK 切換。'
 },
 songT: sub => ['SONG 與右邊的提示', '按住 SAVE 的 pattern 與歌曲層。右邊的提示：\n\n' + (
   /^SONG REC/.test(sub) ? 'SONG REC · PLAY YOUR PATTERNS＝正在錄歌，現在切換的 pattern 順序會被錄下來。'
 : /^SONG ·/.test(sub) ? sub + '＝SONG 模式，整首歌共 ' + (sub.match(/\d+/) || ['?'])[0] + ' 小節。'
 : /^CHAIN/.test(sub) ? sub + '＝串接中，照箭頭順序輪流播這幾個 pattern。'
 : 'TAP: PATTERN＝點一下白鍵 1–8 換 pattern\nHOLD: SAVE＝按住 1.5 秒存進去' + (/TRACK/.test(sub) ? '\n· TRACK＝只影響目前這一軌' : '')) +
   '\n\n上排兩行＝pattern 1–8\n白鍵 13＝LOOP / SONG\n白鍵 14＝SONG REC\n白鍵 15＝ALL / TRACK\n白鍵 16＝SONG 頁'],
 KEY: { any: (n, d) => '把整首歌的調設成 ' + n + '（所有合成器軌一起改，鼓軌不受影響）。不會發聲。' + (d ? '' : '\n\n格子上寫的是這個白鍵平常彈出的音或和弦；亮的＝主音（調的第一個音）。') },
 keyT: (sub, d) => ['KEY 與右邊的提示', '按住 SELECT 的調性層：任何一個鍵（黑白都可）都會把歌曲的調設成那個音。\n\n' + (d ? 'DRUMS · NO SCALE＝鼓軌沒有調性，但按鍵一樣會改其他軌的調。' : sub + '＝目前的調與音階' + (/·/.test(sub) ? '，· 後面是移調的半音數' : '') + '。\n\nKNOB 1–4：CHORD 和弦、SCALE 音階、KEYS 黑鍵用法、TRANSP 移調。')],
 ERASE: {
  w: (n, d, pl) => (d ? '刪掉 ' + n + ' 這個鼓聲' : '刪掉 ' + n + ' 這個音（和弦模式時是整個和弦）') + (pl ? '：按住時，播放頭經過的地方才會被刪。' : '：整個 pattern 裡的都刪掉。') + '\n\n暗底＝pattern 裡有它\n空的＝沒有它\nOCT− 復原、OCT+ 重做。',
  b: d => d ? '切換成 MUTE 模式：白鍵變成鼓聲的靜音開關。' : null
 },
 eraseT: (sub, d) => ['ERASE 與右邊的提示', '按住 EDIT 的刪除層，按一個鍵就把那個' + (d ? '鼓聲' : '音') + '從 pattern 裡刪掉。\n\n' + sub.replace(/ · /g, '\n') .replace('KEY HELD: ERASES AS IT PASSES', 'KEY HELD: ERASES AS IT PASSES＝播放中，按住的鍵在播放頭經過時刪').replace('KEY: ITS NOTE · THE WHOLE PATTERN', 'KEY: ITS NOTE＝按鍵刪掉那個音\nTHE WHOLE PATTERN＝整個 pattern').replace('KEY HELD: ERASES', 'KEY HELD: ERASES＝按住的鍵在播放頭經過時刪').replace('KEY: ITS SOUND OUT', 'KEY: ITS SOUND OUT＝按鍵刪掉那個鼓聲').replace('BLACK KEY: MUTE', 'BLACK KEY: MUTE＝按任一黑鍵換成 MUTE 模式') + '\n\n按住 EDIT 時：OCT− 復原、OCT+ 重做。'],
 MUTE: { w: n => n + ' 在音序裡靜音 / 取消靜音（直接彈還是有聲音）。\n\n紅色 OFF＝靜音中。\n這個狀態不會存檔，也不能復原。', b: '回到 ERASE 刪除模式。' },
 muteT: ['MUTE 與右邊的提示', '鼓軌的即時靜音模式。\n\nKEY: ITS SOUND＝白鍵把那個鼓聲開 / 關\nBLACK KEY: ERASE＝按黑鍵回到刪除模式'],
 ROLL: { w: n => '按住＝' + n + ' 照 KNOB 1 的 RATE 速度一直連打；放開就停。播放中會對齊拍子。', b: n => '按住＝' + n + ' 照 RATE 一直連打（如果這個鍵有聲音）。' },
 rollT: ['ROLL 與右邊的提示', '按住 ARP 的連打層。\n\nKEY HELD · REPEATS＝按住的鍵會一直重複。\nKNOB 1 RATE＝連打速度（1/8、1/16、1/32、32T、1/64）。\n白底的格子＝正在按著的鍵。'],
 STEPS: {
  w: (n, txt, d) => '第 ' + n + ' 步（這一頁的）。\n\n點一下：空的就放入' + (d ? '目前選的鼓聲' : '你最後彈的音 / 和弦') + '，已經有就刪掉。\n按住：編輯這一步，KNOB 1–4 改' + (d ? '鼓聲、力度、連打、微移' : '音高、長度等') + '；按住時再點別的白鍵＝一起編輯那幾步。\n\n亮＝這一步有' + (d ? '擊點' : '音（寫著音名）') + '\n白框＝播放位置',
  b: (i, d) => d ? '選要編的鼓聲：' + pair(i) + '。' + (DB_A[i] !== DB_B[i] ? '\n再按一次切到另一個。' : '') : (i < 4 ? '跳到第 ' + (i + 1) + ' 頁（第 ' + (i * 16 + 1) + '–' + (i * 16 + 16) + ' 步）。pattern 超過 16 步時才有。' : null)
 },
 stepsT: (sub, d) => ['STEPS / STEP 與右邊的提示', '按住 SEQ 的步進層：16 個白鍵＝16 步。\n\n' + (/^LOCK/.test(sub) ? sub.replace(' · ', '\n') + '\nLOCK＝這一步鎖定的參數和數值（-- 表示沒鎖）\n後面＝這一步的播放條件。' : sub + '＝' + (d ? '第幾軌 · 目前選的鼓聲' : '第幾軌 · 第幾頁 / 共幾頁')) + '\n\n標題 STEP n＝正在按住第 n 步編輯，+數字＝還有幾步一起編。'],
 GRID: { w: n => '第 ' + n + ' 步：在目前選中的鼓聲那一排放一擊，已經有就清掉。不會發聲。', b: i => '選要編的鼓聲：' + pair(i) + '。' + (DB_A[i] !== DB_B[i] ? '\n再按一次切到另一個。' : '') },
 SOUNDS: { w: (n, pick) => pick ? (n ? '換成「' + n + '」這個音色，接著彈出它的聲音。' : '這一格沒有音色。') : null },
 soundsT: sub => ['類別名稱與右邊的提示', '音色瀏覽：標題是類別（KEYS、BASS…），轉 KNOB 1 CAT 換類別、KNOB 2 PAGE 換頁。\n\n右邊＝頁數 · 目前的音色（* 表示改過還沒存）· ' + (/KEYS PICK/.test(sub) ? 'KEYS PICK＝按白鍵就選那一格的音色' : 'EDIT: KEYS＝鍵盤正常彈奏')]
};

const E = {
 kw: n => 'White key ' + n, kb: n => 'Black key ' + n, tile: n => 'Tile ' + n,
 none: 'Does nothing in this layer and makes no sound.',
 tileIsKey: n => 'This tile is white key ' + n + '.\n\n',
 punchEnd: '\n\nWorks on the whole mix only while held; let go and it is back to normal.',
 MENU: { 0:'Opens the project you saved last.\n\nWith unsaved changes, the first press shows AGAIN: CHANGES LOST; press again within 3 s to open it (the changes are lost).\nNever saved: NOTHING SAVED YET.',
         2:'Starts a new, empty project.\n\nPress twice: the first shows AGAIN FOR A NEW ONE; press again within 3 s to clear.',
         4:'Saves the whole project in the unit (tracks, patterns, song, sounds).' },
 menuT: ['MENU and the text on the right', 'The settings menu while HOME is held. On the right: the section (SCREEN, LIGHTS, AUDIO, SEQ, SYSTEM); turn SELECT to change it.\n\nWhite keys 1, 3, 5 are the project keys:\nWhite key 1 = OPEN\nWhite key 3 = NEW\nWhite key 5 = SAVE'],
 MIX: {
  mute: n => 'Mute on/off for track ' + n + '.\n\nLit = sounding\nDark = muted\nThe bar inside = its level now.',
  solo: n => 'S' + n + ': solo on/off for track ' + n + '.\n\nOnly soloed tracks are heard; several can be on. All off: back to normal.',
  10: 'Plays a drum fill while held; stops when let go.', 11: 'Plays a one-bar fill at the next bar. Press again to cancel.',
  12: 'Does nothing in this layer.', 13: 'Only a hint: white key 16 is the TAP tempo key. This key does nothing.', 14: 'Shows the BPM (beats per minute). This key does nothing.',
  15: 'TAP tempo: tap a few times in time and the BPM follows your taps.',
  b0: 'MIDI LEARN on/off.\n\nThe screen says TURN A KNOB: move a knob on your MIDI controller, then the knob on the unit it should drive; they are linked.\nPress again to finish (MIDI LEARN DONE).'
 },
 mixT: ['MIX and the hint on the right', 'The mix layer while GLO is held.\n\n1-5 MUTE = white keys 1–5 mute tracks 1–5\n6-10 SOLO = white keys 6–10 solo tracks 1–5\nALGO: TRACK = turn ALGORITHM to pick the track KNOB 1–4 adjust (the framed one).\n\nKNOB 1–4: that track\'s LVL level, PAN, DLY delay send, REV reverb send.'],
 SONG: {
  pat: n => 'Pattern ' + n + '.\n\nTap: switch to this pattern (while playing, at the next bar). Several at once = a CHAIN, played in turn.\nHold 1.5 s: the tile fills; when full, what plays now is saved into pattern ' + n + ' and the project is saved.\n\nSolid = playing now\nBlinking yellow frame = queued for the next bar\nDim = has notes\nEmpty = nothing yet\nCorner dot = differs from the current one\nAGAIN = press again within 3 s to save',
  8: 'Does nothing in this layer.',
  12: 'LOOP / SONG play mode (black key 2 too).\n\nLOOP = each track repeats its own pattern\nSONG = plays the recorded song in order.\n\nOn the SONG page it starts from the line shown. With no song: NO SONG: REC.',
  13: 'SONG REC (black key 1 too).\n\nPress: from the next bar, the order in which you switch patterns is recorded as a song.\nPress again: stop and keep it (SONG KEPT).\nThe tile turns red while recording.',
  14: 'Which tracks a pattern switch affects (black key 3 too).\n\nALL = every track\nTRACK = only the current track',
  15: 'Opens the SONG page: see and edit each line of the song (which pattern, how many bars).',
  b0: 'Same as white key 14: SONG REC.', b1: 'Same as white key 13: LOOP / SONG.', b2: 'Same as white key 15: ALL / TRACK.'
 },
 songT: sub => ['SONG and the hint on the right', 'The pattern and song layer while SAVE is held. The hint on the right:\n\n' + (
   /^SONG REC/.test(sub) ? 'SONG REC · PLAY YOUR PATTERNS = recording; the patterns you switch to now are recorded.'
 : /^SONG ·/.test(sub) ? sub + ' = SONG mode; the song is ' + (sub.match(/\d+/) || ['?'])[0] + ' bars long.'
 : /^CHAIN/.test(sub) ? sub + ' = a chain; these patterns play in the arrows\' order.'
 : 'TAP: PATTERN = tap white keys 1–8 to switch patterns\nHOLD: SAVE = hold 1.5 s to save into one' + (/TRACK/.test(sub) ? '\n· TRACK = the current track only' : '')) +
   '\n\nTop two rows = patterns 1–8\nWhite key 13 = LOOP / SONG\nWhite key 14 = SONG REC\nWhite key 15 = ALL / TRACK\nWhite key 16 = SONG page'],
 KEY: { any: (n, d) => 'Sets the key of the song to ' + n + ' (every synth track; the drums are not affected). Makes no sound.' + (d ? '' : '\n\nThe tile shows the note or chord this white key plays; lit = the root (first note of the key).') },
 keyT: (sub, d) => ['KEY and the hint on the right', 'The key layer while SELECT is held: any key, white or black, sets the song\'s key to its note.\n\n' + (d ? 'DRUMS · NO SCALE = the drums have no key, but the keys still set the other tracks\' key.' : sub + ' = the key and scale now' + (/·/.test(sub) ? '; after · the transpose in semitones' : '') + '.\n\nKNOB 1–4: CHORD, SCALE, KEYS (what the black keys do), TRANSP.')],
 ERASE: {
  w: (n, d, pl) => (d ? 'Erases the ' + n + ' sound' : 'Erases the note ' + n + ' (the whole chord in chord mode)') + (pl ? ': while held, only where the playhead passes.' : ': everywhere in the pattern.') + '\n\nDim = it is in the pattern\nEmpty = it is not\nOCT− undo, OCT+ redo.',
  b: d => d ? 'Switches to MUTE mode: the white keys mute drum sounds.' : null
 },
 eraseT: (sub, d) => ['ERASE and the hint on the right', 'The erase layer while EDIT is held: a key removes that ' + (d ? 'drum sound' : 'note') + ' from the pattern.\n\n' + sub.replace(/ · /g, '\n') + '\n\nWith EDIT held: OCT− undo, OCT+ redo.'],
 MUTE: { w: n => 'Mutes / unmutes ' + n + ' in the sequencer (playing it by hand still sounds).\n\nRed OFF = muted.\nNot saved and not undoable.', b: 'Back to ERASE mode.' },
 muteT: ['MUTE and the hint on the right', 'The drums\' live mute mode.\n\nKEY: ITS SOUND = a white key turns that drum sound off / on\nBLACK KEY: ERASE = a black key goes back to erase mode'],
 ROLL: { w: n => 'Hold = ' + n + ' repeats at KNOB 1\'s RATE until you let go. While playing it stays on the beat.', b: n => 'Hold = ' + n + ' repeats at the RATE (if this key has a sound).' },
 rollT: ['ROLL and the hint on the right', 'The roll layer while ARP is held.\n\nKEY HELD · REPEATS = a held key keeps repeating.\nKNOB 1 RATE = how fast (1/8, 1/16, 1/32, 32T, 1/64).\nWhite tiles = keys held now.'],
 STEPS: {
  w: (n, txt, d) => 'Step ' + n + ' (of this page).\n\nTap: empty, it gets ' + (d ? 'the drum sound picked' : 'the note / chord you played last') + '; filled, it is cleared.\nHold: edit this step; KNOB 1–4 change ' + (d ? 'sound, level, ratchet, nudge' : 'pitch, length and so on') + '. While holding, tap other white keys to edit those steps too.\n\nLit = this step has ' + (d ? 'a hit' : 'a note (its name shown)') + '\nWhite frame = playhead',
  b: (i, d) => d ? 'Picks the drum sound to edit: ' + pair(i) + '.' + (DB_A[i] !== DB_B[i] ? '\nPress again for the other one.' : '') : (i < 4 ? 'Goes to page ' + (i + 1) + ' (steps ' + (i * 16 + 1) + '–' + (i * 16 + 16) + '). Only when the pattern is longer than 16 steps.' : null)
 },
 stepsT: (sub, d) => ['STEPS / STEP and the hint on the right', 'The step layer while SEQ is held: the 16 white keys are 16 steps.\n\n' + (/^LOCK/.test(sub) ? sub.replace(' · ', '\n') + '\nLOCK = the parameter locked on this step and its value (-- = none)\nAfter it = the step\'s play condition.' : sub + ' = ' + (d ? 'the track · the drum sound picked' : 'the track · page / pages')) + '\n\nTitle STEP n = step n is held for editing; +number = how many more steps are edited with it.'],
 GRID: { w: n => 'Step ' + n + ': places a hit for the drum sound picked, or clears it. Makes no sound.', b: i => 'Picks the drum sound to edit: ' + pair(i) + '.' + (DB_A[i] !== DB_B[i] ? '\nPress again for the other one.' : '') },
 SOUNDS: { w: (n, pick) => pick ? (n ? 'Switches to the sound "' + n + '", then plays it.' : 'This tile has no sound.') : null },
 soundsT: sub => ['Category and the hint on the right', 'The sound browser: the title is the category (KEYS, BASS…); KNOB 1 CAT changes it, KNOB 2 PAGE turns the page.\n\nOn the right = page · the sound now (* = changed, not saved) · ' + (/KEYS PICK/.test(sub) ? 'KEYS PICK = a white key picks that tile\'s sound' : 'EDIT: KEYS = the keys play normally')]
};

/* 現在是哪一層 */
function kind(u, pg) {
  const id = +u.page, t = (u.title || '').trim();
  if (id === 23) return 'MENU'; if (id === 12) return 'PUNCH'; if (id === 16 && pg === 'GRID') return 'GRID'; if (id === 19) return 'SONG';
  if (pg === 'SOUNDS') return 'SOUNDS';
  if (id !== 1) return null;
  if (/^STEP/.test(t)) return 'STEPS';
  return ['MIX', 'SONG', 'KEY', 'ROLL', 'ERASE', 'MUTE'].includes(t) ? t : null;
}

/* 一個鍵：black=false/true，i 從 0 起；回傳 [標題, 說明] 或 null（單純發聲） */
function key(K, black, i, T, L) {
  const X = L === 'en' ? E : Z, n = i + 1, tt = (black ? T.b[i] : T.w[i])[1], k = black ? BID[i] : WID[i];
  const ttl = (black ? X.kb(n) : X.kw(n)) + (tt ? ' · ' + tt : L === 'en' ? ' (' + noteOf(k) + ')' : '（' + noteOf(k) + '）');
  let b = null;
  switch (K) {
    case 'MENU': b = !black && X.MENU[i] || X.none; break;
    case 'PUNCH': b = (PK[L === 'en' ? 'en' : 'zh'][tt] || '') + X.punchEnd; break;
    case 'MIX': b = black ? (i === 0 ? X.MIX.b0 : X.none) : i < 5 ? X.MIX.mute(n) : i < 10 ? X.MIX.solo(n - 5) : X.MIX[i]; break;
    case 'SONG': b = black ? (X.SONG['b' + i] || X.none) : i < 8 ? X.SONG.pat(n) : i < 12 ? X.SONG[8] : X.SONG[i]; break;
    case 'KEY': b = X.KEY.any(NOTE[k % 12], T.drum || black); break;
    case 'ERASE': b = black ? X.ERASE.b(T.drum) || X.ERASE.w(noteOf(k), false, T.playing) : X.ERASE.w(tt || noteOf(k), T.drum, T.playing); break;
    case 'MUTE': b = black ? X.MUTE.b : X.MUTE.w(PAD[i]); break;
    case 'ROLL': b = black ? X.ROLL.b(noteOf(k)) : X.ROLL.w(tt || noteOf(k)); break;
    case 'STEPS': b = black ? X.STEPS.b(i, T.drum) : X.STEPS.w(n, tt, T.drum); break;
    case 'GRID': b = black ? X.GRID.b(i) : X.GRID.w(n); break;
    case 'SOUNDS': {
      if (black) break;
      const x = window.SLOOP_SOUNDS && tt ? window.SLOOP_SOUNDS.info(tt, L) : null, en = L === 'en';
      const d = x ? x.name + (x.zh && !en ? '＝' + x.zh + (x.full ? '（' + x.full + '）' : '') : x.full ? ' = ' + x.full : '') + (en ? ': ' : '：') + x.text + '\n' + (en ? 'Category ' : '類別 ') + x.cat + (en ? ' · engine ' : ' · 引擎 ') + x.eng : '';
      const w = X.SOUNDS.w(tt, T.pick); b = w && d ? d + '\n\n' + w : (w || d || null); break;
    }
  }
  return b ? [ttl, b] : null;
}

/* 螢幕上的標題列說明 */
function title(K, T, L) {
  const X = L === 'en' ? E : Z, s = T.sub || '';
  switch (K) {
    case 'MENU': return X.menuT; case 'MIX': return X.mixT; case 'SONG': return X.songT(s); case 'KEY': return X.keyT(s, T.drum);
    case 'ERASE': return X.eraseT(s, T.drum); case 'MUTE': return X.muteT; case 'ROLL': return X.rollT; case 'STEPS': return X.stepsT(s, T.drum);
    case 'SOUNDS': return X.soundsT(s);
  }
  return null;
}

/* 方塊在 240×240 螢幕上的位置（app/ui.c）：回傳 {id:[x,y,w,h]}，id 是 w0..w15 / b0..b10 */
const AFTER = [0,1,2,4,5,7,8,9,11,12,14];
function rects(K, cols) {
  const r = {};
  if (K === 'PUNCH') {
    for (let w = 0; w < 16; w++) r['w' + w] = [2 + (w % 4) * 60, 40 + Math.floor(w / 4) * 36 + 19, 56, 17];
    AFTER.forEach((w, i) => r['b' + i] = [w % 4 < 3 ? 60 * (w % 4 + 1) - 26 : 186, 40 + Math.floor(w / 4) * 36, 52, 17]);
  } else if (cols === 5) for (let i = 0; i < 16; i++) r['w' + i] = [3 + (i % 5) * 47, 48 + Math.floor(i / 5) * 33, 44, 30];
  else for (let i = 0; i < 16; i++) r['w' + i] = [2 + (i % 4) * 60, 42 + Math.floor(i / 4) * 36, 56, 32];
  return r;
}
function tileText(K, id, T, L) {
  const X = L === 'en' ? E : Z, black = id[0] === 'b', i = +id.slice(1), kk = key(K, black, i, T, L);
  if (!kk) return null;
  return [black ? kk[0] : X.tile(i + 1) + ' ＝ ' + kk[0], kk[1]];
}
function parse(s) {
  const a = s.split('\t'), f = a[28] || '000', c = x => { const j = x.indexOf(':'); return [+x.slice(0, j) || 0, x.slice(j + 1)]; };
  return { w: a.slice(0, 16).map(c), b: a.slice(16, 27).map(c), sub: a[27] || '', drum: f[0] === '1', playing: f[1] === '1', pick: f[2] === '1' };
}
window.SLOOP_KEYS = { kind, key, title, rects, tileText, parse };
})();
