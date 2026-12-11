/* 教學模式：從頭一步一步教 SLOOP 3。每一步：說明、要亮起來提示的元件、完成條件。
 * 完成條件 done(S) 讀韌體狀態：S.u（w_ui：page、name、title、trk）、S.T（w_tiles：title 旁提示、drum、playing）、
 * S.ev（這一步開始後的操作：{t:'b',i} 按鈕、{t:'k',n,w,b} 鍵、{t:'e',id} 旋鈕、{t:'l',i,v} 鎖）、S.latch、S.s0（這一步開始時的狀態）。
 * 沒有 done 的步驟只是說明，按「下一步」繼續。 */
(function () {
const B = { OCTm:0, OCTp:1, FX:2, SEL:3, ENV:4, LFO:5, EDIT:6, GLO:7, HOME:8, SAVE:9, ARP:10, SEQ:11, PLAY:12, REC:13 };
const bt = i => '.bt[data-b="' + i + '"]', pin = i => '[data-pin="' + i + '"]', kn = k => '.kn[data-k="' + k + '"]', wk = n => '[data-wk="' + n + '"]', bk = n => '[data-bk="' + n + '"]';
const evs = (S, f) => S.ev.filter(f).length;
const pressed = (S, i) => evs(S, e => e.t === 'b' && e.i === i) > 0;
const turned = (S, id) => evs(S, e => e.t === 'e' && (!id || id.includes(e.id))) > 0;
const keysW = (S, f) => evs(S, e => e.t === 'k' && e.w && (!f || f(e)));
const keysB = S => evs(S, e => e.t === 'k' && e.b);
const locked = (S, i) => !!(S.latch & 1 << i);
const title = S => (S.u.title || '').trim();
const page = S => +S.u.page;
const kv = (S, k) => (S.u.k || {})[k];
const pname = S => S.u.name || '';
const presses = (S, i) => evs(S, e => e.t === 'b' && e.i === i);

const L = [
{ id:'idea', t:{zh:'SLOOP 3 是什麼', en:'What SLOOP 3 is'}, steps:[
 { zh:'SLOOP 3 把 FM-1 變成一台「循環音序器＋合成器」。\n\n你彈或點出一小段，它會一直循環；你再一層一層疊上去，最後把幾段串成一首歌。\n\n這個教學會帶你實際操作一遍。上面 FM-1 上亮黃框的地方，就是這一步要動的東西；做對了會自動打勾，也可以隨時按「下一步」跳過。',
   en:'SLOOP 3 turns the FM-1 into a looping sequencer plus synth.\n\nPlay or tap in a short phrase and it keeps looping; layer more on top, then chain the parts into a song.\n\nThis tutorial walks you through it hands-on. The part of the FM-1 above outlined in yellow is what to use in each step; doing it ticks the step, and you can always press Next to skip.' },
 { zh:'格子與時間\n\n一步（一格）＝1/16 音符\n16 步＝一小節（4/4）\n\n即時彈進去的音會保留原本的時間點（每一步再細分成 96 份），QUANT 決定要對齊格子多少。',
   en:'Grid and timing\n\nOne step = a 1/16 note\n16 steps = one bar (4/4)\n\nNotes played live keep their timing (each step is split into 96 ticks); QUANT sets how much they snap to the grid.' },
 { zh:'結構\n\n5 軌：1–4 合成器，5 鼓\n每軌 8 個 pattern（一段可循環的樂句）\n一個 pattern 1–128 步，用 1/16 一步時最長 8 小節（DIV 可以改一步的長度）\n每軌長度可以不同，循環會錯開\n一首歌＝依序排「每軌播哪個 pattern、播幾小節」，最多 96 行\n機器裡存一個專案',
   en:'Structure\n\n5 tracks: 1–4 synths, 5 drums\n8 patterns per track (a phrase that loops)\nA pattern is 1–128 steps, up to 8 bars at 1/16 a step (DIV changes a step\'s length)\nTracks can have different lengths, so loops drift against each other\nA song = in order, which pattern each track plays and for how many bars, up to 96 lines\nOne project is stored in the unit' }
]},
{ id:'start', t:{zh:'開機與第一個聲音', en:'Power on and first sounds'}, steps:[
 { zh:'開機：在一打開網頁時的歡迎卡點「開始教學」（或「略過教學」）。瀏覽器要你點一下才允許發出聲音；已經開機的話，這一步會自動打勾。', en:'Power on: on the welcome card shown when the page opens, click "Start the lessons" (or "Skip"). Browsers need a click before they play sound; if it is already on, this step ticks itself.', hl:['#power'], done:S => S.on },
 { zh:'這是主畫面 TRACKS：5 條橫列就是 5 軌。\n\n左邊＝軌號\n中間＝音色名稱\n下面的細條＝這一軌的 pattern 長度與播放位置\n\n滑鼠移到螢幕上任何東西都會跳出說明。', en:'This is the home screen, TRACKS: the 5 rows are the 5 tracks.\n\nLeft = track number\nMiddle = sound name\nThin bar below = the pattern\'s length and play position\n\nHover anything on the screen for an explanation.', hl:['#bez'] },
 { zh:'彈幾個鍵盤上的鍵（白鍵、黑鍵都可以）。', en:'Play a few keys on the keyboard (white or black).', hl:[wk(5), wk(6), wk(7), wk(8)], done:S => evs(S, e => e.t === 'k') >= 3 },
 { zh:'點 OCT+ 升一個八度，再彈幾個鍵。OCT− 降回來。', en:'Press OCT+ to go up an octave and play again. OCT− brings it back down.', hl:[bt(B.OCTp), bt(B.OCTm)], done:S => pressed(S, B.OCTp) || pressed(S, B.OCTm) },
 { zh:'MASTER 是總音量。旋鈕可以用滑鼠滾輪轉，或按住往上 / 往下拖。', en:'MASTER is the main volume. Turn knobs with the mouse wheel, or drag up / down.', hl:[kn('MASTER')], done:S => turned(S, ['MASTER']) }
]},
{ id:'tracks', t:{zh:'選軌與換音色', en:'Tracks and sounds'}, steps:[
 { zh:'轉 ALGORITHM 換軌。螢幕上選中的那一軌會跟著換，彈鍵盤就是那一軌的聲音。', en:'Turn ALGORITHM to change track. The selected track on screen follows; the keys now play that track.', hl:[kn('ALGORITHM')], done:S => +S.u.trk !== +S.s0.u.trk },
 { zh:'轉到第 5 軌：這是鼓軌，每個鍵是一種鼓聲。彈幾下聽聽看。', en:'Go to track 5: the drum track, each key a drum sound. Play a few.', hl:[kn('ALGORITHM')], done:S => S.T.drum && evs(S, e => e.t === 'k') >= 2 },
 { zh:'轉回第 1 軌，然後轉 PRESETS 換音色。螢幕會跳出音色清單，4 秒後自動關掉。', en:'Go back to track 1, then turn PRESETS to change the sound. A sound list pops up and closes after 4 s.', hl:[kn('ALGORITHM'), kn('PRESETS')], done:S => +S.u.trk === 0 && turned(S, ['PRESETS']) }
]},
{ id:'play', t:{zh:'播放與速度', en:'Play and tempo'}, steps:[
 { zh:'按 PLAY。開機時就有一段示範，所有軌會一起循環播放。', en:'Press PLAY. There is a demo at power-on; all tracks loop together.', hl:[bt(B.PLAY)], done:S => S.T.playing },
 { zh:'在主畫面轉 SELECT 改速度（BPM，每分鐘幾拍）。不在主畫面就先點 HOME。', en:'On the home screen, turn SELECT to change the tempo (BPM). Not on the home screen? Press HOME first.', hl:[kn('SELECT'), bt(B.HOME)], done:S => page(S) === 0 && turned(S, ['SELECT']) },
 { zh:'再按一次 PLAY 停止。', en:'Press PLAY again to stop.', hl:[bt(B.PLAY)], done:S => !S.T.playing }
]},
{ id:'steps', t:{zh:'用 SEQ 點出鼓的節奏', en:'Tap a drum beat with SEQ'}, steps:[
 { zh:'轉 ALGORITHM 到第 5 軌（鼓）。', en:'Turn ALGORITHM to track 5 (drums).', hl:[kn('ALGORITHM')], done:S => S.T.drum },
 { zh:'要「按住」SEQ。用滑鼠一直按著不方便，所以點 SEQ 旁邊的「鎖」小圓鈕，讓它一直按著。', en:'You need to hold SEQ. Holding the mouse is awkward, so click the small lock dot next to SEQ to keep it held.', hl:[pin(B.SEQ)], done:S => title(S) === 'STEPS' },
 { zh:'現在螢幕是 STEPS：16 格＝16 個白鍵＝16 步。\n\n亮的格子＝那一步有擊點\n標題右邊的小字＝第幾軌 · 目前選的鼓聲\n\n點黑鍵 1 選 KICK（大鼓），再點一次會換成 KICK2。', en:'The screen shows STEPS: 16 tiles = 16 white keys = 16 steps.\n\nLit tile = that step has a hit\nSmall text right of the title = track · drum sound picked\n\nPress black key 1 to pick KICK; press again for KICK2.', hl:[bk(1)], done:S => keysB(S) >= 1 },
 { zh:'點白鍵放擊點，例如 3、7、11、15（反拍）。已經亮的再點一次會清掉。', en:'Tap white keys to place hits, e.g. 3, 7, 11, 15 (the off-beats). Tap a lit one to clear it.', hl:[wk(3), wk(7), wk(11), wk(15)], done:S => keysW(S) >= 2 && title(S) === 'STEPS' },
 { zh:'換別的鼓聲試試：黑鍵 2＝SNARE，黑鍵 5＝HAT。點黑鍵後再點白鍵放擊點。', en:'Try another sound: black key 2 = SNARE, black key 5 = HAT. Pick with a black key, then tap white keys.', hl:[bk(2), bk(5)], done:S => keysB(S) >= 1 && keysW(S) >= 1 },
 { zh:'點底下黃色列的「全部放開」解除鎖住，然後按 PLAY 聽聽看你點的節奏。', en:'Click "Release all" in the yellow bar below to unlock, then press PLAY to hear your beat.', hl:['#unhold', bt(B.PLAY)], done:S => !S.latch && S.T.playing },
 { zh:'小技巧：按住 SEQ 時「按住」某一步，標題會變成 STEP n，這時 KNOB 1–4 可以改那一步的鼓聲、力度、連打（RATCH）和微移（NUDGE）。\n\n按 PLAY 停止後繼續。', en:'Tip: with SEQ held, hold a step and the title becomes STEP n; KNOB 1–4 then change that step\'s sound, level, ratchet and nudge.\n\nPress PLAY to stop, then continue.', hl:[bt(B.PLAY)], done:S => !S.T.playing }
]},
{ id:'rec', t:{zh:'即時錄音', en:'Recording live'}, steps:[
 { zh:'轉 ALGORITHM 回第 1 軌（合成器），確定已經停止播放。', en:'Turn ALGORITHM back to track 1 (a synth) and make sure playback is stopped.', hl:[kn('ALGORITHM')], done:S => +S.u.trk === 0 && !S.T.playing },
 { zh:'點 REC。停止中點 REC＝準備錄音（REC READY），螢幕中間會告訴你怎麼開始。', en:'Press REC. While stopped, REC arms recording (REC READY); the middle of the screen says how to start.', hl:[bt(B.REC)], done:S => page(S) === 22 },
 { zh:'照螢幕中間的字做：\n\nPLAY A NOTE＝彈第一個音就開始錄\nPRESS PLAY＝按 PLAY，先數四拍再錄\nPLAY FREELY＝自由彈，停下來後機器幫你算出小節和 BPM', en:'Do what the middle of the screen says:\n\nPLAY A NOTE = the first note starts recording\nPRESS PLAY = press PLAY for a four-beat count-in\nPLAY FREELY = play freely; the unit works out the bars and BPM afterwards', hl:['#bez', wk(5)], done:S => S.T.playing || (page(S) !== 22 && evs(S, e => e.t === 'k') > 0) },
 { zh:'彈一段旋律。pattern 循環回來時，你會聽到剛剛彈的；繼續彈會疊上去（overdub）。\n\n彈好了點 REC 結束錄音（音樂繼續播）。', en:'Play a melody. When the pattern loops you hear what you played; playing more layers on top (overdub).\n\nPress REC to stop recording (the music keeps playing).', hl:[bt(B.REC)], done:S => pressed(S, B.REC) },
 { zh:'按 PLAY 停止。\n\n小提醒：按住 REC 2 秒會清除這一軌（按住 EDIT＋OCT− 可以救回來）。', en:'Press PLAY to stop.\n\nNote: holding REC for 2 s clears the track (hold EDIT + OCT− to bring it back).', hl:[bt(B.PLAY)], done:S => !S.T.playing }
]},
{ id:'erase', t:{zh:'刪除與復原', en:'Erase and undo'}, steps:[
 { zh:'點 EDIT 旁的鎖，讓 EDIT 一直按著。螢幕變成 ERASE 層。', en:'Click the lock next to EDIT to keep it held. The screen shows the ERASE layer.', hl:[pin(B.EDIT)], done:S => title(S) === 'ERASE' || title(S) === 'MUTE' },
 { zh:'每一格是一個音（鼓軌是一種鼓聲），暗底的＝pattern 裡有。點一個暗底格子對應的白鍵，就把那個音整個刪掉。', en:'Each tile is a note (a drum sound on the drums); dim = it is in the pattern. Press the white key of a dim tile to erase that note everywhere.', hl:['#bez'], done:S => keysW(S) >= 1 },
 { zh:'後悔了？EDIT 還鎖著時點 OCT−＝復原（undo），OCT+＝重做（redo）。', en:'Changed your mind? With EDIT still held, OCT− = undo, OCT+ = redo.', hl:[bt(B.OCTm)], done:S => pressed(S, B.OCTm) && locked(S, B.EDIT) },
 { zh:'點 EDIT 的鎖（或「全部放開」）解除。', en:'Click EDIT\'s lock (or "Release all") to unlock.', hl:[pin(B.EDIT), '#unhold'], done:S => !locked(S, B.EDIT) }
]},
{ id:'sound', t:{zh:'改音色', en:'Shaping the sound'}, steps:[
 { zh:'「點一下」EDIT（不要按住）：進入音色頁。螢幕上排的四個欄位對應 KNOB 1–4。', en:'Tap EDIT (don\'t hold it): the sound pages. The four fields at the top match KNOB 1–4.', hl:[bt(B.EDIT)], done:S => page(S) >= 2 && page(S) <= 9 },
 { zh:'一邊彈鍵盤，一邊轉 KNOB 1–4，聽聲音怎麼變。滑鼠移到欄位上會說明它是什麼。', en:'Play the keys while turning KNOB 1–4 and hear the change. Hover a field to see what it is.', hl:[kn('KNOB 1'), kn('KNOB 2'), kn('KNOB 3'), kn('KNOB 4')], done:S => turned(S, ['KNOB 1', 'KNOB 2', 'KNOB 3', 'KNOB 4']) },
 { zh:'再點一次 EDIT（或轉 SELECT）換下一頁，例如 OSC → FLT（濾波器）。右下角的 1/6、2/6 是第幾頁。', en:'Tap EDIT again (or turn SELECT) for the next page, e.g. OSC → FLT (filter). 1/6, 2/6 at the bottom tell the page.', hl:[bt(B.EDIT), kn('SELECT')], done:S => (S.u.name || '') !== (S.s0.u.name || '') && page(S) >= 2 },
 { zh:'其他音色頁：點 ENV（包絡：聲音怎麼起、怎麼收）、LFO（自動搖動某個參數）、FX（效果）。各點一個看看。', en:'More sound pages: ENV (envelope: how a sound starts and ends), LFO (wobbles a parameter by itself), FX (effects). Try one.', hl:[bt(B.ENV), bt(B.LFO), bt(B.FX)], done:S => [5, 7, 10].includes(page(S)) },
 { zh:'點 HOME 回主畫面。', en:'Press HOME to go back to the home screen.', hl:[bt(B.HOME)], done:S => page(S) === 0 }
]},
{ id:'pattern', t:{zh:'Pattern 與歌曲', en:'Patterns and songs'}, steps:[
 { zh:'點 SAVE 旁的鎖。螢幕變成 SONG 層：上面 8 格是 pattern 1–8，實心的是現在這一個。', en:'Click the lock next to SAVE. The SONG layer: the top 8 tiles are patterns 1–8, the solid one is current.', hl:[pin(B.SAVE)], done:S => title(S) === 'SONG' },
 { zh:'把現在的內容存一份到 pattern 2：在白鍵 2 上「按住滑鼠不放」約 1.5 秒，方塊填滿後會顯示 SAVED。', en:'Copy what plays now into pattern 2: hold the mouse down on white key 2 for about 1.5 s; the tile fills and shows SAVED.', hl:[wk(2)], done:S => /SAV/.test(S.T.w[1][1]) || S.T.w[1][0] === 1 },
 { zh:'點一下白鍵 2 換到 pattern 2，再點白鍵 1 換回來。播放中換 pattern 會等到下一小節才換（黃框閃＝排隊中）。', en:'Tap white key 2 to switch to pattern 2, then white key 1 to switch back. While playing, the switch waits for the next bar (blinking yellow frame = queued).', hl:[wk(2), wk(1)], done:S => keysW(S, e => e.w === 2) >= 1 && keysW(S, e => e.w === 1) >= 1 },
 { zh:'把幾段串成歌（先看就好）：\n\n① 播放中，SAVE 鎖著時點白鍵 14（SONG REC）\n② 依序切換 pattern，它會記下順序\n③ 再點白鍵 14 停止\n④ 白鍵 13 切到 SONG＝照錄好的順序播\n⑤ 白鍵 16＝SONG 頁，可以改每一行', en:'Chaining parts into a song (just read for now):\n\n① While playing, with SAVE held, press white key 14 (SONG REC)\n② Switch patterns in order; it records the order\n③ Press white key 14 again to stop\n④ White key 13 switches to SONG = plays the recorded order\n⑤ White key 16 = the SONG page, to edit each line', hl:[wk(13), wk(14), wk(16)] },
 { zh:'解除 SAVE 的鎖。', en:'Unlock SAVE.', hl:[pin(B.SAVE), '#unhold'], done:S => !locked(S, B.SAVE) }
]},
{ id:'mix', t:{zh:'混音：靜音與獨奏', en:'Mixing: mute and solo'}, steps:[
 { zh:'按 PLAY 播放，然後點 GLO 旁的鎖。螢幕變成 MIX。', en:'Press PLAY, then click the lock next to GLO. The screen shows MIX.', hl:[bt(B.PLAY), pin(B.GLO)], done:S => S.T.playing && title(S) === 'MIX' },
 { zh:'白鍵 1–5＝第 1–5 軌靜音。點白鍵 5 讓鼓安靜，再點一次恢復。', en:'White keys 1–5 mute tracks 1–5. Press white key 5 to silence the drums, again to bring them back.', hl:[wk(5)], done:S => keysW(S, e => e.w === 5) >= 2 },
 { zh:'白鍵 6–10＝獨奏（S1–S5）：只聽開了 solo 的軌。點白鍵 6 只聽第 1 軌，再點一次恢復。\n\nKNOB 1–4 調選中那一軌的音量、左右、延遲、殘響（ALGORITHM 換軌）。', en:'White keys 6–10 solo (S1–S5): only soloed tracks are heard. Press white key 6 to hear only track 1, again to undo.\n\nKNOB 1–4 set the selected track\'s level, pan, delay and reverb (ALGORITHM picks the track).', hl:[wk(6)], done:S => keysW(S, e => e.w === 6) >= 2 },
 { zh:'解除 GLO 的鎖，按 PLAY 停止。', en:'Unlock GLO and press PLAY to stop.', hl:[pin(B.GLO), bt(B.PLAY)], done:S => !locked(S, B.GLO) && !S.T.playing }
]},
{ id:'punch', t:{zh:'表演效果', en:'Performance effects'}, steps:[
 { zh:'按 PLAY，然後點 FX 旁的鎖。螢幕是 PUNCH：每個鍵上寫著一種效果。', en:'Press PLAY, then click the lock next to FX. The PUNCH screen: each key shows an effect.', hl:[bt(B.PLAY), pin(B.FX)], done:S => S.T.playing && page(S) === 12 },
 { zh:'在鍵上按住滑鼠：效果只在按著時作用，放開就恢復。試試白鍵 1（1/4 循環）、白鍵 6（REV 倒播）、白鍵 9（LP 變悶）。滑鼠移到鍵上會說明效果。', en:'Hold the mouse on a key: the effect works only while held. Try white key 1 (1/4 loop), 6 (REV) and 9 (LP). Hover a key to read about its effect.', hl:[wk(1), wk(6), wk(9)], done:S => evs(S, e => e.t === 'k') >= 2 },
 { zh:'解除 FX 的鎖，按 PLAY 停止。', en:'Unlock FX and press PLAY to stop.', hl:[pin(B.FX), bt(B.PLAY)], done:S => !locked(S, B.FX) && !S.T.playing }
]},
{ id:'save', t:{zh:'存檔', en:'Saving'}, steps:[
 { zh:'點 HOME 旁的鎖：專案鍵與設定選單。', en:'Click the lock next to HOME: the project keys and the settings menu.', hl:[pin(B.HOME)], done:S => page(S) === 23 },
 { zh:'點白鍵 5（SAVE）把整個專案存起來。\n\n白鍵 1＝OPEN 打開上次存的\n白鍵 3＝NEW 新專案\n這兩個要在 3 秒內按兩次，避免誤按。', en:'Press white key 5 (SAVE) to save the whole project.\n\nWhite key 1 = OPEN the last saved\nWhite key 3 = NEW project\nThose two need a second press within 3 s, so you can\'t hit them by accident.', hl:[wk(5)], done:S => keysW(S, e => e.w === 5) >= 1 },
 { zh:'解除 HOME 的鎖。\n\n恭喜，基本操作都走過一遍了！之後想複習，隨時點上面的「教學模式」，從目錄挑一課。', en:'Unlock HOME.\n\nWell done, you have been through the basics! To review, click "Lessons" at the top any time and pick a lesson.', hl:[pin(B.HOME), '#unhold'], done:S => !locked(S, B.HOME) }
]},
{ id:'piece', t:{zh:'從零做出一段音樂', en:'A piece from scratch'}, steps:[
 { zh:'最後一課：從一個空的專案，做出一段 8 小節、會一直循環的小曲子。\n\n和弦：C G Am F｜C Am F G（1 5 6m 4｜1 6m 4 5）\n順序：鼓 → 貝斯 → 和弦 → 旋律 → 編排 → 存檔\n\n新專案的音色剛好合用：第 1 軌 808 BOOM（貝斯）、第 2 軌 RHODES（電鋼琴）、第 3 軌 LOFI FLUTE（長笛）、第 5 軌鼓。\n\n下一步會開新專案，現在的內容會不見；想留著，先去「存檔」那一課存起來。',
   en:'Last lesson: from an empty project to an 8-bar piece that loops.\n\nChords: C G Am F | C Am F G (I V vi IV | I vi IV V)\nOrder: drums → bass → chords → melody → arrangement → save\n\nA new project\'s sounds fit nicely: track 1 808 BOOM (bass), track 2 RHODES (electric piano), track 3 LOFI FLUTE, track 5 drums.\n\nThe next step starts a new project and what is there now is lost; to keep it, save it first (the Saving lesson).' },
 { zh:'開新專案：點 HOME 旁的鎖，然後在 3 秒內點白鍵 3（NEW）兩下。第一下會出現 AGAIN FOR A NEW ONE。', en:'New project: click the lock next to HOME, then press white key 3 (NEW) twice within 3 s. The first press shows AGAIN FOR A NEW ONE.', hl:[pin(B.HOME), wk(3)], done:S => locked(S, B.HOME) && keysW(S, e => e.w === 3) >= 2 },
 { zh:'解除 HOME 的鎖，回到主畫面。新專案是 92 BPM；轉 SELECT 改成你喜歡的速度，例如 96。', en:'Unlock HOME to get back to the home screen. A new project is at 92 BPM; turn SELECT to taste, e.g. 96.', hl:[pin(B.HOME), kn('SELECT')], done:S => !locked(S, B.HOME) && page(S) === 0 && turned(S, ['SELECT']) },
 { zh:'先做鼓。轉 ALGORITHM 到第 5 軌，再點 SEQ 旁的鎖，螢幕變成 STEPS。', en:'Drums first. Turn ALGORITHM to track 5, then click the lock next to SEQ: the STEPS screen.', hl:[kn('ALGORITHM'), pin(B.SEQ)], done:S => S.T.drum && title(S) === 'STEPS' },
 { zh:'大鼓：點黑鍵 1，標題旁出現 KICK（再點一次是 KICK2，都可以）。然後點白鍵 1、5、9、13，每一拍一下。', en:'Kick: press black key 1; KICK shows by the title (again: KICK2, either is fine). Then tap white keys 1, 5, 9, 13, one on every beat.', hl:[bk(1), wk(1), wk(5), wk(9), wk(13)], done:S => /KICK/.test(S.T.sub) && keysW(S) >= 4 },
 { zh:'小鼓：點黑鍵 2（SNARE），再點白鍵 5、13，落在第 2、4 拍。', en:'Snare: press black key 2 (SNARE), then white keys 5 and 13, on beats 2 and 4.', hl:[bk(2), wk(5), wk(13)], done:S => /SNARE/.test(S.T.sub) && keysW(S, e => e.w === 5 || e.w === 13) >= 2 },
 { zh:'Hi-hat：點黑鍵 5（HAT），再點白鍵 3、7、11、15（反拍）。', en:'Hi-hat: press black key 5 (HAT), then white keys 3, 7, 11, 15 (the off-beats).', hl:[bk(5), wk(3), wk(7), wk(11), wk(15)], done:S => /HAT/.test(S.T.sub) && keysW(S) >= 4 },
 { zh:'點「全部放開」解除 SEQ 的鎖，按 PLAY 聽聽鼓。可以讓它一直播，邊做邊聽；想安靜時再按一次 PLAY。', en:'Click "Release all" to unlock SEQ and press PLAY to hear the beat. Leave it playing and listen as you build; press PLAY again for quiet.', hl:['#unhold', bt(B.PLAY)], done:S => !S.latch && S.T.playing },
 { zh:'貝斯：轉 ALGORITHM 到第 1 軌（808 BOOM），然後「點」SEQ（不要按住），點到螢幕上方寫 PATTERN 為止（點一下是 NOTES，再點一下是 PATTERN）。', en:'Bass: turn ALGORITHM to track 1 (808 BOOM), then tap SEQ (don\'t hold it) until the top of the screen says PATTERN (once: NOTES, again: PATTERN).', hl:[kn('ALGORITHM'), bt(B.SEQ)], done:S => +S.u.trk === 0 && /^PATTERN/.test(pname(S)) },
 { zh:'PATTERN 頁：KNOB 1 LEN＝幾格，KNOB 2 DIV＝一格多長。\n\n把 KNOB 2 轉到 1/2：一格＝半個小節（二分音符），LEN 16 格＝8 小節。這樣一個和弦只要寫兩格。', en:'The PATTERN page: KNOB 1 LEN = how many steps, KNOB 2 DIV = how long a step is.\n\nTurn KNOB 2 to 1/2: a step = half a bar (a half note), LEN 16 steps = 8 bars. A chord then takes just two steps.', hl:[kn('KNOB 2')], done:S => +S.u.trk === 0 && kv(S, 'DIV') === '1/2' && kv(S, 'LEN') === '16' },
 { zh:'往左轉 SELECT 一格回到 NOTES（鋼琴捲簾）。再點 OCT− 兩下，讓音低兩個八度，貝斯才夠低。', en:'Turn SELECT one click left, back to NOTES (the piano roll). Then press OCT− twice so the notes are two octaves down, low enough for a bass.', hl:[kn('SELECT'), bt(B.OCTm)], done:S => +S.u.trk === 0 && /^NOTES/.test(pname(S)) && presses(S, B.OCTm) >= 2 },
 { zh:'在 NOTES 頁，每點一個鍵，就把那個音寫進 STEP 那一格，然後自動跳到下一格。\n\n白鍵 5＝C、8＝F、9＝G、10＝A。依序點這 16 下：\n\n5 5 9 9 10 10 8 8\n5 5 10 10 8 8 9 9\n\n（C C G G A A F F｜C C A A F F G G）\n點錯了？轉 KNOB 1 回到那一格，重點一次就會蓋掉。',
   en:'On NOTES, each key you press is written into the STEP shown, then the cursor moves to the next step.\n\nWhite key 5 = C, 8 = F, 9 = G, 10 = A. Press these 16 in order:\n\n5 5 9 9 10 10 8 8\n5 5 10 10 8 8 9 9\n\n(C C G G A A F F | C C A A F F G G)\nWrong note? Turn KNOB 1 back to that step and press again to replace it.', hl:[wk(5), wk(8), wk(9), wk(10)], done:S => +S.u.trk === 0 && /^NOTES/.test(pname(S)) && keysW(S) >= 16 },
 { zh:'點 OCT+ 兩下回到原本的八度。八度是所有軌共用的，不調回來，接下來的和弦會太低。', en:'Press OCT+ twice to get back to the normal octave. The octave is shared by all tracks; leave it down and the chords will be too low.', hl:[bt(B.OCTp)], done:S => presses(S, B.OCTp) >= 2 },
 { zh:'和弦：轉 ALGORITHM 到第 2 軌（RHODES），然後點 SEL，螢幕是 SEL 1/2。\n\nKNOB 2 SCL 轉到 MAJ（大調）\nKNOB 4 CHORD 轉到 TRIAD（三和弦）\n\n現在一個白鍵就是一個和弦：白鍵 5＝C、9＝G、10＝Am、8＝F。可以先彈彈看。', en:'Chords: turn ALGORITHM to track 2 (RHODES), then tap SEL: the SEL 1/2 page.\n\nKNOB 2 SCL to MAJ (major)\nKNOB 4 CHORD to TRIAD\n\nNow one white key plays a whole chord: white key 5 = C, 9 = G, 10 = Am, 8 = F. Try a few.', hl:[kn('ALGORITHM'), bt(B.SEL), kn('KNOB 2'), kn('KNOB 4')], done:S => +S.u.trk === 1 && kv(S, 'SCL') === 'MAJ' && kv(S, 'CHORD') === 'TRIAD' },
 { zh:'點 SEQ 直到 PATTERN 頁。這次一個和弦一小節：KNOB 2 DIV 轉到 1BAR，KNOB 1 LEN 轉到 8（8 格＝8 小節）。', en:'Tap SEQ until the PATTERN page. This time one chord a bar: KNOB 2 DIV to 1BAR, KNOB 1 LEN to 8 (8 steps = 8 bars).', hl:[bt(B.SEQ), kn('KNOB 1'), kn('KNOB 2')], done:S => +S.u.trk === 1 && /^PATTERN/.test(pname(S)) && kv(S, 'DIV') === '1BAR' && kv(S, 'LEN') === '8' },
 { zh:'往左轉 SELECT 回 NOTES，依序點這 8 下：\n\n5 9 10 8｜5 10 8 9\n\n（C G Am F｜C Am F G）\n\n想要更有味道的 G7：用電腦鍵盤，按住 ;（G# 黑鍵）再按 .（白鍵 G），就是 G7。',
   en:'Turn SELECT left back to NOTES and press these 8 in order:\n\n5 9 10 8 | 5 10 8 9\n\n(C G Am F | C Am F G)\n\nFor a richer G7: on the computer keyboard, hold ; (the G# black key) and press . (white key G): that is G7.', hl:[kn('SELECT'), wk(5), wk(8), wk(9), wk(10)], done:S => +S.u.trk === 1 && /^NOTES/.test(pname(S)) && keysW(S) >= 8 },
 { zh:'旋律：轉 ALGORITHM 到第 3 軌（LOFI FLUTE），點 SEQ 直到 PATTERN，KNOB 2 DIV 轉到 1/2（LEN 保持 16）。', en:'Melody: turn ALGORITHM to track 3 (LOFI FLUTE), tap SEQ until PATTERN, and turn KNOB 2 DIV to 1/2 (keep LEN 16).', hl:[kn('ALGORITHM'), bt(B.SEQ), kn('KNOB 2')], done:S => +S.u.trk === 2 && /^PATTERN/.test(pname(S)) && kv(S, 'DIV') === '1/2' && kv(S, 'LEN') === '16' },
 { zh:'往左轉 SELECT 回 NOTES，依序點這 16 下（每小節兩個音，都是和弦裡的音）：\n\n7 9｜8 6｜5 7｜8 10\n9 7｜10 12｜10 8｜6 8\n\n（E G｜F D｜C E｜F A｜G E｜A C｜A F｜D F）\n\n最後的 F 會往下走到開頭的 E，聽起來就像回到家。',
   en:'Turn SELECT left back to NOTES and press these 16 in order (two notes a bar, all from the chord):\n\n7 9 | 8 6 | 5 7 | 8 10\n9 7 | 10 12 | 10 8 | 6 8\n\n(E G | F D | C E | F A | G E | A C | A F | D F)\n\nThe last F steps down to the E at the start, so the loop feels like coming home.', hl:[kn('SELECT'), wk(5), wk(6), wk(7), wk(8), wk(9), wk(10), wk(12)], done:S => +S.u.trk === 2 && /^NOTES/.test(pname(S)) && keysW(S) >= 16 },
 { zh:'點 HOME 回主畫面，沒在播就按 PLAY。四軌一起：鼓、貝斯、和弦、旋律！\n\n主畫面上 KNOB 1 是 SWING，轉一點點會更有律動感；KNOB 2 是選中那一軌的音量。', en:'Press HOME for the home screen and PLAY if it is stopped. Four tracks together: drums, bass, chords, melody!\n\nOn the home screen KNOB 1 is SWING; a little gives it more groove. KNOB 2 is the selected track\'s level.', hl:[bt(B.HOME), bt(B.PLAY)], done:S => page(S) === 0 && S.T.playing },
 { zh:'編排：一首歌通常一層一層加進來。點 GLO 旁的鎖（MIX），點白鍵 1、2、3 讓貝斯、和弦、旋律安靜，只剩鼓。\n\n然後每隔幾小節點一個回來：白鍵 1（貝斯）→ 2（和弦）→ 3（旋律）。這就是現場表演的前奏。', en:'Arrangement: songs usually build up layer by layer. Click the lock next to GLO (MIX) and press white keys 1, 2, 3 to mute bass, chords and melody: drums only.\n\nThen bring one back every few bars: white key 1 (bass) → 2 (chords) → 3 (melody). That is a live intro.', hl:[pin(B.GLO), wk(1), wk(2), wk(3)], done:S => title(S) === 'MIX' && [1, 2, 3].every(w => keysW(S, e => e.w === w) >= 2) },
 { zh:'解除 GLO 的鎖，再點 HOME 旁的鎖，點白鍵 5（SAVE）把這首存起來。', en:'Unlock GLO, then click the lock next to HOME and press white key 5 (SAVE) to keep your piece.', hl:[pin(B.GLO), pin(B.HOME), wk(5)], done:S => locked(S, B.HOME) && !locked(S, B.GLO) && keysW(S, e => e.w === 5) >= 1 },
 { zh:'解除 HOME 的鎖。\n\n恭喜，你從零做出了一段音樂！接下來可以試試：\n\n按住 FX 加表演效果（「表演效果」那一課）\n在第 3 軌用 REC 即興錄一段新旋律，存成 pattern 2（「Pattern 與歌曲」那一課）\n第 4 軌 WARM PAD 用同樣的方法鋪一層長音', en:'Unlock HOME.\n\nWell done, you made a piece from scratch! Next, try:\n\nHolding FX for performance effects (the Performance effects lesson)\nRecording a new melody on track 3 with REC and saving it as pattern 2 (the Patterns and songs lesson)\nA layer of long notes on track 4 (WARM PAD), the same way', hl:[pin(B.HOME), '#unhold'], done:S => !locked(S, B.HOME) }
]}
];
window.SLOOP_LESSONS = L;
})();
