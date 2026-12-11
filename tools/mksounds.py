#!/usr/bin/env python3
# sounds.js: every factory sound and drum kit of SLOOP 3 with what its short name means (zh-TW and English).
# The names, their category (BASS, KEYS…), their engine and the order PRESETS goes through them come from the
# firmware itself (sloop3-fm1/app/preset_data.c, engine/drumkits.c, app/engdesc.c); only the explanations are
# written here. A name the firmware has and this file does not is an error, so a new SLOOP 3 version is noticed.
#     python3 tools/mksounds.py            (writes sounds.js next to index.html)
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
U = os.path.join(ROOT, 'sloop3-fm1')

# the categories as SOUNDS shows them (gb_kind_name, then fw/main.c sb_cat_name)
CAT = {
    'FAVS':  ('Favourites', '最愛', '你自己加入的最多 16 個常用音色（SOUNDS 頁轉 KNOB 4 FAV 加入 / 移除）。', 'Up to 16 sounds you marked (SOUNDS page, KNOB 4 FAV adds or removes).'),
    'BASS':  ('Bass', '貝斯', '低音聲部：撐住和弦的根音、和大鼓一起做律動。大多是單音（MONO）並自動降八度。', 'Low parts that hold the chord roots and lock with the kick. Mostly mono and pitched an octave or two down.'),
    'KEYS':  ('Keys', '鍵盤', '鋼琴、電鋼琴這類「彈下去就慢慢消失」的鍵盤樂器，適合彈和弦。', 'Pianos and electric pianos: struck, then fading. Good for chords.'),
    'ORGAN': ('Organ', '風琴', '按著就一直響、不會衰減的風琴聲（Hammond 音輪風琴、教堂風琴、手風琴）。', 'Organs that sound for as long as you hold the key (tonewheel, church, accordion).'),
    'PAD':   ('Pad', '鋪底', '慢慢浮上來、長長延續的柔和背景聲，用來把和弦「鋪」在歌曲底下。', 'Soft, slow, long sounds that lay chords under the song.'),
    'LEAD':  ('Lead', '主旋律', '負責唱主旋律的突出音色，通常單音、可以滑音。', 'Sounds that stand out and carry the melody, often mono with glide.'),
    'PLUCK': ('Pluck', '撥奏 / 敲擊', '一撥或一敲就很快消失的短音：吉他、豎琴、木琴、鐘聲等。', 'Short sounds that die away fast: plucked strings, mallets, bells.'),
    'STAB':  ('Stab', '短促和弦 / 銅管', '短而有力的「一下」，常是一整個和弦或銅管齊奏，用來加重拍點。', 'Short, punchy hits, often a whole chord or a brass section, to accent beats.'),
    'VOICE': ('Voice', '人聲', '人聲類別（原廠音色把人聲放在 PAD / LEAD / BASS 裡，所以這一類通常是空的、不會出現）。', 'Voice category (the factory voice sounds sit in PAD, LEAD and BASS, so this one is usually empty and skipped).'),
    'FX':    ('Effects', '效果音 / 打擊', '環境聲、噪音、刮碟、切片和打擊樂，不一定有明確音高。', 'Atmospheres, noises, scratches, slices and percussion, not always pitched.'),
    'YOURS': ('Your sounds', '你的音色', '你自己存的 32 個音色位置（SAVE > TOOLS 存）。', 'Your 32 saved sound places.'),
    'DX7':   ('DX7 voices', 'DX7 音色庫', '你匯入的 DX7 音色庫（FM6 引擎播放），沒匯入時不出現。', 'The DX7 voices of your imported bank (played by FM6); not shown when there is none.'),
    'KIT':   ('Drum kit', '鼓組', '鼓軌（第 5 軌）只能用鼓組，每套 16 個鼓聲。', 'The drum track (track 5) takes kits only, 16 sounds each.'),
    'YOUR KITS': ('Your kits', '你的鼓組', '用你自己的取樣（USR）或你自己合成（SYN）的鼓組。', 'Kits from your own samples (USR) or your own synthesised kits (SYN).'),
}
# the engines as the screen names them (app/engdesc.c) for the ENG_* of preset_data.c
ENG = {
    'VA': 'ANALOG', 'DRUM': 'DRUMS', 'FM': 'DIGITAL', 'LOFI': 'LOFI', 'PD': 'PHASE', 'WHEEL': 'WHEEL', 'NOISE': 'NOISE',
    'VOICE': 'VOICE', 'TRIO': 'TRIO', 'PHYS': 'PHYS', 'FM6': 'FM6', 'SAMPLE': 'SAMPLE', 'GRAIN': 'GRAIN', 'SLICE': 'SLICE',
}
ENGT = {
    'ANALOG':  ('Virtual analog', '類比模擬', '模擬傳統類比合成器：振盪器（鋸齒、方波…）經過濾波器。', 'Models a classic analog synth: oscillators through a filter.'),
    'DIGITAL': ('4-operator FM', '4 運算子 FM', '頻率調變合成，擅長電鋼琴、鐘聲、金屬感的聲音。', 'Frequency modulation; good at electric pianos, bells, metallic tones.'),
    'PHASE':   ('Phase distortion', '相位失真', '仿 80 年代 Casio CZ 合成器的做法（音色名的 CZ 就是它）。', 'The 1980s Casio CZ method (the CZ in the names).'),
    'LOFI':    ('Lo-fi chip', '8-bit 晶片', '老電玩主機的聲音晶片：方波、三角波、噪音，位元很低。', 'Old game-console sound chips: pulse, triangle, noise, few bits.'),
    'SAMPLE':  ('Sampler', '取樣', '播放錄好的真實樂器（鋼琴、低音提琴、顫音琴、銅管、弦樂、長笛、刮碟、打擊樂）。', 'Plays recordings of real instruments.'),
    'VOICE':   ('Voice / formant', '人聲共振峰', '用母音的共振峰做出像人聲、口琴、講話盒的聲音。', 'Vowel formants: choirs, talkbox, harmonica.'),
    'TRIO':    ('Three oscillators', '三振盪器', '三個振盪器可以各自定音程，一指就彈出和弦（STAB 類常用）。', 'Three oscillators at set intervals: one finger plays a chord.'),
    'WHEEL':   ('Tonewheel organ', '音輪風琴', '模擬 Hammond 風琴的拉桿、打擊音和旋轉喇叭。', 'A Hammond-style organ: drawbars, percussion, rotary speaker.'),
    'GRAIN':   ('Granular', '顆粒合成', '把取樣切成很小的顆粒重疊播放，變成雲霧般的質地。', 'Tiny grains of a sample layered into a cloud.'),
    'FM6':     ('6-operator FM (DX7 style)', '6 運算子 FM（DX7 式）', 'Yamaha DX7 那種 6 運算子 FM，可以讀 DX7 音色庫。', 'Yamaha DX7-style 6-operator FM; reads DX7 banks.'),
    'PHYS':    ('Physical modelling', '物理模型', '用數學模擬弦、鼓皮、金屬條實際的振動。', 'Simulates real strings, drum skins and bars vibrating.'),
    'NOISE':   ('Noise', '噪音', '各種顏色的噪音經過濾波，做風聲、雨聲、雜訊、上升音效。', 'Filtered noise for wind, rain, crackle and risers.'),
    'DRUMS':   ('Drum kits', '鼓組', '鼓軌的引擎：取樣鼓組或合成鼓組。', 'The drum track engine: sampled or synthesised kits.'),
    'SLICE':   ('Slicer', '切片', '把一段鼓 loop 或你的取樣切成幾片，用鍵盤彈每一片。', 'Cuts a drum loop or your sample into slices played from the keys.'),
}
# the pieces the short names are made of
PARTS = [
    ('STR', 'Strings', '弦樂', 'Strings'), ('STB', 'Stab', '短促和弦', 'Stab'), ('LD', 'Lead', '主旋律', 'Lead'),
    ('PNO', 'Piano', '鋼琴', 'Piano'), ('GTR', 'Guitar', '吉他', 'Guitar'), ('ORGN / ORG', 'Organ', '風琴', 'Organ'),
    ('EP', 'Electric piano', '電鋼琴', 'Electric piano'), ('SECT', 'Section', '（樂器）組', 'Section'),
    ('MTL', 'Metal', '金屬', 'Metal'), ('MEMB', 'Membrane', '鼓皮', 'Membrane'), ('NZ', 'Noise', '噪音', 'Noise'),
    ('SQR', 'Square', '方波', 'Square wave'), ('SAW', 'Sawtooth', '鋸齒波', 'Sawtooth wave'), ('SINE', 'Sine', '正弦波', 'Sine wave'),
    ('PWM', 'Pulse-width modulation', '脈衝寬度調變', 'Pulse-width modulation'), ('SUB', 'Sub (bass)', '超低音', 'Sub bass'),
    ('SYN', 'Synth', '合成器', 'Synth'), ('VOX', 'Voice', '人聲', 'Voice'), ('MIN / MIN7', 'Minor / minor 7th', '小三和弦 / 小七和弦', 'Minor / minor seventh chord'),
    ('UP', 'Upright', '直立（低音提琴）', 'Upright (double bass)'), ('GRAND', 'Grand piano', '平台鋼琴', 'Grand piano'),
    ('ATMOS', 'Atmosphere', '氛圍', 'Atmosphere'), ('PHYS', 'Physical model', '物理模型', 'Physical model'),
    ('FM', 'Frequency modulation', '頻率調變合成', 'FM synthesis'), ('DX', 'Yamaha DX7', 'Yamaha DX7 合成器', 'Yamaha DX7 synth'),
    ('CZ', 'Casio CZ', 'Casio CZ 合成器', 'Casio CZ synth'), ('M1', 'Korg M1', 'Korg M1 合成器', 'Korg M1 synth'),
    ('303', 'Roland TB-303', 'Roland TB-303 貝斯機', 'Roland TB-303 bass machine'),
    ('808 / 909 / 606', 'Roland TR-808 / TR-909 / TR-606', 'Roland 的經典鼓機', 'Classic Roland drum machines'),
    ('B3', 'Hammond B-3', 'Hammond B-3 風琴', 'Hammond B-3 organ'), ('GB', 'Game Boy', '任天堂 Game Boy', 'Nintendo Game Boy'),
    ('NES', 'Nintendo Entertainment System', '任天堂紅白機', 'Nintendo NES'), ('1BIT / 8BIT', '1-bit / 8-bit', '位元數（越少越粗糙）', 'Bit depth (fewer = rougher)'),
    ('GM', 'General MIDI', 'General MIDI 標準鼓組', 'General MIDI standard kit'), ('LO-FI / LOFI', 'Low fidelity', '低傳真、老舊質感', 'Low fidelity, worn sound'),
    ('USR', 'User', '使用者（你自己的）', 'User (your own)'), ('D.', 'Deep', '深（Deep House）', 'Deep (Deep House)'),
]
# a sound: (full name, 中文名, 中文說明, English explanation)
S = {
 # ANALOG
 '808 BOOM':   ('808 boom', '808 轟鳴貝斯', '把 Roland TR-808 鼓機的長尾大鼓當貝斯彈，音高會往下掉、音與音之間滑過去。嘻哈、trap 的招牌低音。', 'The long Roland TR-808 kick played as a bass, pitch dropping and gliding between notes. The hip-hop and trap low end.'),
 '808 DIRTY':  ('Dirty 808', '失真 808 貝斯', '加了失真、比較髒的 808 貝斯，在小喇叭上也聽得到。', 'A distorted 808 bass that cuts through small speakers.'),
 'SUB BASS':   ('Sub bass', '超低音貝斯', '接近純正弦波的極低音，比較是「感覺到」而不是聽到，給歌曲最底層的重量。', 'A near-pure sine very low down, felt more than heard.'),
 '808 SLIDE':  ('808 slide', '滑音 808', '滑音時間很長的 808，連著彈兩個音會明顯從一個音滑到另一個。', 'An 808 with a long glide: legato notes slide audibly.'),
 'ACID 303':   ('Acid (Roland TB-303)', '酸性貝斯', '模仿 Roland TB-303 貝斯機：高共振濾波器的「嘰嗚」聲加滑音，acid house 的聲音。', 'After the Roland TB-303: squelchy resonant filter and slides, the acid house sound.'),
 'PLUGG BASS': ('Plugg bass', 'Plugg 貝斯', 'plugg（一種柔和、夢幻的 trap 子風格）常用的圓滑貝斯。', 'The round bass of plugg, a soft dreamy trap style.'),
 'REESE':      ('Reese bass', 'Reese 貝斯', '兩個稍微走音的鋸齒波互相拍動，發出低沉的嗡嗡聲，drum & bass 常用。名稱來自 Kevin Saunderson 的 Reese 作品。', 'Two detuned saws beating into a growl, a drum & bass staple named after Kevin Saunderson\'s Reese project.'),
 'WOBBLE':     ('Wobble bass', 'Wobble 貝斯', 'LFO 一直搖動濾波器，發出「哇哇哇」的 dubstep 貝斯。', 'An LFO sweeps the filter: the "wub wub" dubstep bass.'),
 'FUNK BASS':  ('Funk bass', '放克貝斯', '有彈性、咬字清楚的合成貝斯，適合放克的切分節奏。', 'A bouncy, articulate synth bass for funk grooves.'),
 'G-FUNK LD':  ('G-funk lead', 'G-funk 主旋律', 'LD＝Lead。90 年代美國西岸嘻哈（G-funk）那種高音、帶顫音和滑音、像口哨的主旋律。', 'LD = lead. The high, whistling, gliding lead of 1990s West Coast G-funk.'),
 'TRAP PLUCK': ('Trap pluck', 'Trap 撥奏', 'trap 常用的短促撥奏聲，適合彈快速的旋律或分解和弦。', 'A short trap pluck for quick melodies and arpeggios.'),
 'SYN BRASS':  ('Synth brass', '合成器銅管', 'SYN＝Synth。用合成器做的銅管聲，80 年代流行樂常見。', 'SYN = synth. Brass made with a synth, very 1980s.'),
 'SUPERSAW':   ('Supersaw', '超級鋸齒波', '很多個稍微走音的鋸齒波疊在一起，又寬又亮，trance、EDM 的主旋律和和弦。', 'Many detuned saws stacked: wide and bright, the trance and EDM lead.'),
 'WARM PAD':   ('Warm pad', '溫暖鋪底', '柔和、溫暖的背景和弦聲。', 'A soft, warm chord bed.'),
 'DARK STR':   ('Dark strings', '暗色弦樂', 'STR＝Strings。偏暗、柔和的合成弦樂鋪底。', 'STR = strings. Dark, soft synth strings.'),
 'ATMOS PAD':  ('Atmospheric pad', '氛圍鋪底', 'ATMOS＝Atmosphere。起音很慢、帶輕微音高搖動的空靈背景。', 'ATMOS = atmosphere. A slow, airy, slightly drifting pad.'),
 'PAN FLUTE':  ('Pan flute', '排笛', '帶氣音和顫音的排笛（排簫）。', 'A breathy pan flute with vibrato.'),
 'FAT LEAD':   ('Fat lead', '厚主旋律', '厚實、有份量的合成器主旋律。', 'A thick, heavy synth lead.'),
 'MONO BASS':  ('Mono bass', '單音貝斯', '經典的單音（MONO）鋸齒波合成貝斯。', 'A classic monophonic saw bass.'),
 'PWM LEAD':   ('PWM lead', 'PWM 主旋律', 'PWM＝Pulse-Width Modulation（脈衝寬度調變）：方波的寬窄一直變化，聲音會流動。', 'PWM = pulse-width modulation: the pulse keeps changing width, so the tone moves.'),
 'SAW BASS':   ('Saw bass', '鋸齒波貝斯', '用鋸齒波做的明亮合成貝斯。', 'A bright sawtooth bass.'),
 'SINE PAD':   ('Sine pad', '正弦波鋪底', '用最純的正弦波做的柔和鋪底。', 'A gentle pad made of pure sine waves.'),
 # DIGITAL (FM)
 'RHODES':     ('Rhodes electric piano', 'Rhodes 電鋼琴', 'Fender Rhodes 電鋼琴：溫暖、圓潤，帶一點左右搖晃（tremolo），靈魂樂、爵士常用。', 'The Fender Rhodes electric piano: warm and round with a little tremolo.'),
 'DX RHODES':  ('DX7 electric piano', 'DX7 電鋼琴', 'DX＝Yamaha DX7。80 年代抒情歌那種清脆、帶鐘聲感的 FM 電鋼琴。', 'DX = Yamaha DX7. The glassy 1980s ballad FM electric piano.'),
 'WURLI':      ('Wurlitzer electric piano', 'Wurlitzer 電鋼琴', 'Wurlitzer 電鋼琴：比 Rhodes 更尖、更有咬勁。', 'The Wurlitzer electric piano: reedier and more biting than a Rhodes.'),
 'CLAV':       ('Clavinet', 'Clavinet 擊弦鍵盤', 'Hohner Clavinet：短促、帶鼻音的擊弦鍵盤，放克的招牌。', 'The Hohner Clavinet: short, nasal, the funk keyboard.'),
 'M1 PIANO':   ('Korg M1 piano', 'M1 鋼琴', 'Korg M1 合成器的鋼琴聲，90 年代 house 音樂裡彈和弦的那種亮鋼琴。', 'The Korg M1 piano, the bright chord piano of 1990s house.'),
 'AFRO KEYS':  ('Afro keys', 'Afro 電鋼琴', 'Afrobeats 常用的柔和電鋼琴和弦聲。', 'A soft electric piano for Afrobeats chords.'),
 'TRAP BELL':  ('Trap bell', 'Trap 鐘聲', 'trap 旋律常用的明亮鐘聲。', 'The bright bell of trap melodies.'),
 'MUSIC BOX':  ('Music box', '音樂盒', '小巧清脆的音樂盒聲。', 'A tiny, tinkling music box.'),
 'MARIMBA':    ('Marimba', '馬林巴木琴', '木質音條的低音木琴，圓潤溫暖。', 'A wooden-bar marimba, round and warm.'),
 'KALIMBA':    ('Kalimba', '卡林巴（拇指琴）', '用拇指撥金屬片的非洲拇指琴。', 'The African thumb piano.'),
 'PLUGG BELL': ('Plugg bell', 'Plugg 鐘聲', 'plugg 風格常用的夢幻鐘聲，殘響很長。', 'The dreamy, long-tailed bell of plugg.'),
 'GLASS PAD':  ('Glass pad', '玻璃鋪底', '晶瑩、像玻璃的 FM 鋪底。', 'A glassy, shimmering FM pad.'),
 'FM BASS':    ('FM bass', 'FM 貝斯', '用 FM 合成做的貝斯，有一點金屬感的起音。', 'A bass made with FM, with a slightly metallic attack.'),
 'STEEL DRUM': ('Steel drum', '鋼鼓', '千里達的鋼鼓（steel pan），加勒比海風情。', 'The Trinidad steel drum.'),
 'GLOCKEN':    ('Glockenspiel', '鐘琴（鐵琴）', 'GLOCKEN＝Glockenspiel，金屬音條的小鐵琴，音很高、很亮（自動升八度）。', 'GLOCKEN = glockenspiel: small metal bars, very high and bright (an octave up).'),
 'CELESTA':    ('Celesta', '鋼片琴', '像鍵盤版的鐘琴，聲音柔和夢幻（《胡桃鉗》糖梅仙子那種）。', 'A keyboard glockenspiel, soft and magical.'),
 'XYLOPHONE':  ('Xylophone', '木琴', '高音、乾脆的木琴。', 'A high, dry xylophone.'),
 'HARP':       ('Harp', '豎琴', '撥弦的豎琴，殘響長。', 'A plucked harp with a long ring.'),
 'BASS GTR':   ('Bass guitar', '電貝斯', 'GTR＝Guitar。用 FM 模仿的電貝斯（彈撥的四弦貝斯）。', 'GTR = guitar. An FM electric bass guitar.'),
 'TUBE BELL':  ('Tubular bells', '管鐘', '一根根金屬管做成的管鐘，像教堂鐘聲，尾音很長。', 'Tubular bells: long, church-like ringing.'),
 'FM PLUCK':   ('FM pluck', 'FM 撥奏', 'FM 合成的短促撥奏聲。', 'A short FM pluck.'),
 'FM GRAND':   ('FM grand piano', 'FM 平台鋼琴', 'GRAND＝Grand piano。用 FM 合成模仿的平台鋼琴。', 'GRAND = grand piano, imitated with FM.'),
 # PHASE (Casio CZ)
 'CZ BASS':    ('Casio CZ bass', 'CZ 貝斯', 'CZ＝Casio CZ 系列合成器。它那種相位失真做出來的貝斯。', 'CZ = Casio CZ synths. Their phase-distortion bass.'),
 'SOFT KEYS':  ('Soft keys', '柔和鍵盤', '柔和、不刺耳的鍵盤聲。', 'A soft, mellow keyboard.'),
 'CZ STRING':  ('Casio CZ strings', 'CZ 弦樂', 'Casio CZ 風格的合成弦樂鋪底。', 'Casio CZ-style synth strings.'),
 'RESO PLUCK': ('Resonant pluck', '共振撥奏', 'RESO＝Resonance。帶共振感、很「嗚」的撥奏聲。', 'RESO = resonance. A pluck with a resonant "ow".'),
 'CZ BRASS':   ('Casio CZ brass', 'CZ 銅管', 'Casio CZ 風格的合成銅管。', 'Casio CZ-style synth brass.'),
 'CZ LEAD':    ('Casio CZ lead', 'CZ 主旋律', 'Casio CZ 風格的主旋律。', 'A Casio CZ-style lead.'),
 'CZ PAD':     ('Casio CZ pad', 'CZ 鋪底', 'Casio CZ 風格的鋪底。', 'A Casio CZ-style pad.'),
 'CZ RESO':    ('Casio CZ resonant', 'CZ 共振', '用 CZ 的「共振波形」做出像濾波器掃動的撥奏聲。', 'Uses the CZ\'s resonant waveforms for a filter-sweep-like pluck.'),
 # LOFI
 'GAME LEAD':  ('Game lead', '電玩主旋律', '老電玩的方波主旋律。', 'An old video-game pulse lead.'),
 'GB BASS':    ('Game Boy bass', 'Game Boy 貝斯', 'GB＝任天堂 Game Boy。Game Boy 晶片的低音。', 'GB = Nintendo Game Boy. Its chip bass.'),
 '8BIT ARP':   ('8-bit arpeggio', '8-bit 琶音', '8BIT＝8 位元。電玩音樂裡飛快的分解和弦。', '8BIT = 8-bit. The fast chip-tune arpeggio.'),
 'NES BASS':   ('NES bass', '紅白機貝斯', 'NES＝任天堂紅白機（Nintendo Entertainment System）。它用三角波做的低音。', 'NES = Nintendo Entertainment System. Its triangle-wave bass.'),
 'CHIP CHORD': ('Chip chord', '晶片和弦', '用電玩晶片聲彈的和弦（STAB 類）。', 'Chords in a game-chip voice.'),
 '1BIT BEEP':  ('1-bit beep', '1-bit 嗶聲', '1BIT＝1 位元，只有「開 / 關」兩種值，像早期電腦喇叭的嗶嗶聲。', '1BIT = 1-bit: only on or off, the early-computer beeper.'),
 'WAVE LEAD':  ('Wave lead', '波形記憶體主旋律', '用 Game Boy 的「波形記憶體」聲道（WRAM）做的主旋律。', 'A lead on the Game Boy\'s wave-RAM channel.'),
 'CHIP NOISE': ('Chip noise', '晶片噪音', '電玩晶片的噪音聲道，做爆炸、打擊類效果音。', 'The game chip\'s noise channel, for blasts and hits.'),
 # SAMPLE
 'GRAND PNO':  ('Grand piano', '平台鋼琴', 'PNO＝Piano。真實的 Steinway 平台鋼琴取樣。', 'PNO = piano. A sampled Steinway grand.'),
 'UP BASS':    ('Upright bass', '直立貝斯（低音提琴）', 'UP＝Upright。低音提琴撥弦的真實取樣，爵士常用。', 'UP = upright. A sampled double bass, plucked.'),
 'VIBES':      ('Vibraphone', '顫音琴', 'VIBES＝Vibraphone，金屬音條的顫音琴真實取樣。', 'VIBES = vibraphone, sampled.'),
 'HORN STAB':  ('Horn stab', '銅管短奏', '小號＋長號一起短促吹一下的真實取樣。', 'A sampled trumpet + trombone hit.'),
 'STRING STB': ('String stab', '弦樂短奏', 'STB＝Stab。小提琴＋中提琴跳弓（短促）的真實取樣。', 'STB = stab. Sampled violins and violas, spiccato.'),
 'LOFI FLUTE': ('Lo-fi flute', 'Lo-fi 長笛', '長笛取樣，加上老舊、低傳真的質感，lo-fi hip hop 常用。', 'A sampled flute with a worn lo-fi feel.'),
 'SCRATCH':    ('Scratch', '刮碟', 'DJ 用唱盤刮唱片的聲音取樣。', 'A sampled DJ vinyl scratch.'),
 'GM KIT':     ('General MIDI kit', 'GM 打擊樂', 'GM＝General MIDI。標準鼓組和手打擊樂的取樣，放在合成器軌上用鍵盤彈。', 'GM = General MIDI. The standard drum and hand-percussion samples, played on a synth track.'),
 'DUSTY PNO':  ('Dusty piano', '舊唱片鋼琴', '鋼琴取樣加上像舊唱片的灰塵感。', 'The piano sample with an old-record dustiness.'),
 'LOFI KEYS':  ('Lo-fi keys', 'Lo-fi 鋼琴', '低傳真處理的鋼琴，lo-fi hip hop 的和弦聲。', 'A lo-fi treated piano for lo-fi hip-hop chords.'),
 'DEEP BASS':  ('Deep bass', '深沉低音', '直立貝斯取樣再降一個八度，又深又沉。', 'The upright bass sample an octave lower.'),
 # VOICE
 'CHOIR AAH':  ('Choir "aah"', '合唱「啊」', '合唱團唱「啊」的人聲鋪底。', 'A choir singing "aah".'),
 'SOUL OOH':   ('Soul "ooh"', '靈魂樂「喔」', '靈魂樂背景和聲那種「喔～」。', 'Soul backing vocals singing "ooh".'),
 'TALKBOX':    ('Talk box', '講話盒', '讓樂器聲像在說話的效果（母音一直變化），放克、G-funk 常用。', 'Makes the synth seem to talk (moving vowels), heard in funk and G-funk.'),
 'WOW BASS':   ('"Wow" bass', '「哇」貝斯', '母音從「喔」變到「哇」的貝斯。', 'A bass that says "wow".'),
 'HARMONICA':  ('Harmonica', '口琴', '帶簧片鼻音的口琴。', 'A reedy harmonica.'),
 'ROBOT':      ('Robot', '機器人聲', '單調的機器人說話聲。', 'A flat robot voice.'),
 'VOX PAD':    ('Voice pad', '人聲鋪底', 'VOX＝Voice（拉丁文的「聲音」）。用人聲做的鋪底。', 'VOX = voice. A pad made of voices.'),
 # TRIO
 'FAT BASS':   ('Fat bass', '厚貝斯', '三個振盪器疊在一起的厚貝斯。', 'Three stacked oscillators: a fat bass.'),
 'MIN STAB':   ('Minor stab', '小三和弦短奏', 'MIN＝Minor。按一個鍵就彈出一個小三和弦的短促聲。', 'MIN = minor. One key plays a short minor chord.'),
 'MIN7 STAB':  ('Minor 7th stab', '小七和弦短奏', 'MIN7＝小七和弦。按一個鍵就彈出小七和弦，deep house 常用。', 'MIN7 = minor seventh. A one-finger minor-7th chord hit, deep-house style.'),
 'RAVE STAB':  ('Rave stab', 'Rave 和弦短奏', '90 年代 rave / hardcore 那種很衝的和弦短奏。', 'The hard chord hit of 1990s rave.'),
 'DUB CHORD':  ('Dub chord', 'Dub 和弦', 'dub techno 那種短和弦，配上延遲的回音。', 'The short dub-techno chord with echoes.'),
 'SAW PAD':    ('Saw pad', '鋸齒波鋪底', '鋸齒波疊出來的明亮鋪底。', 'A bright pad of stacked saws.'),
 'SYNC LEAD':  ('Sync lead', '硬同步主旋律', 'SYNC＝Hard sync（硬同步），聲音尖銳、會「撕裂」的主旋律。', 'SYNC = hard sync: a tearing, cutting lead.'),
 'HOOVER':     ('Hoover', 'Hoover 音色', '外號「吸塵器（Hoover）」的嗡嗡聲，源自 Roland Alpha Juno，rave 和 hardcore 的招牌。', 'The "vacuum cleaner" whine from the Roland Alpha Juno, a rave classic.'),
 'ACCORDION':  ('Accordion', '手風琴', '簧片的手風琴聲。', 'A reedy accordion.'),
 'ENSEMBLE':   ('String ensemble', '合奏', '像 70 年代弦樂合奏機的寬廣鋪底（三個振盪器相差一個八度）。', 'A wide 1970s string-machine pad (oscillators an octave apart).'),
 '80S POLY':   ('1980s polysynth', '80 年代複音合成器', '80 年代流行歌裡的複音合成器和弦聲。', 'The polysynth chords of 1980s pop.'),
 'SQR LEAD':   ('Square lead', '方波主旋律', 'SQR＝Square。方波的空心主旋律。', 'SQR = square. A hollow square-wave lead.'),
 'POWER STAB': ('Power stab', '強力和弦短奏', '根音＋五度的強力和弦（power chord）短奏。', 'A power-chord (root + fifth) hit.'),
 'PULSE PAD':  ('Pulse pad', '脈衝波鋪底', '方波（脈衝波）疊成的鋪底。', 'A pad of pulse waves.'),
 # WHEEL
 'SOUL ORGAN': ('Soul organ', '靈魂樂風琴', 'Hammond 風琴的靈魂樂音色。', 'A soul-style Hammond organ.'),
 'GOSPEL':     ('Gospel organ', '福音風琴', '黑人教會福音音樂那種飽滿的 Hammond。', 'The full Hammond of gospel church music.'),
 'JAZZ ORGAN': ('Jazz organ', '爵士風琴', '帶打擊音（percussion）的爵士 Hammond。', 'A jazz Hammond with percussion.'),
 'DIRTY B3':   ('Dirty Hammond B-3', '失真 B3 風琴', 'B3＝Hammond B-3 風琴。推到破音的搖滾 / 藍調 Hammond。', 'B3 = Hammond B-3. Driven into overdrive, rock and blues style.'),
 'HOUSE ORGN': ('House organ', 'House 風琴', 'ORGN＝Organ。90 年代 house 的風琴和弦 / 貝斯聲。', 'ORGN = organ. The 1990s house organ.'),
 'ROCK ORGAN': ('Rock organ', '搖滾風琴', '搖滾樂的 Hammond，旋轉喇叭加破音。', 'A rock Hammond with rotary speaker and drive.'),
 'CHAPEL':     ('Chapel organ', '小教堂風琴', '像小教堂裡的柔和風琴。', 'A soft chapel organ.'),
 'REGGAE ORG': ('Reggae organ', '雷鬼風琴', 'ORG＝Organ。雷鬼樂反拍「啵啵」的風琴。', 'ORG = organ. The off-beat "bubble" organ of reggae.'),
 # GRAIN
 'LOFI CLOUD': ('Lo-fi cloud', 'Lo-fi 雲', '鋼琴取樣打成顆粒，變成一團朦朧的雲。', 'The piano sample turned into a hazy cloud.'),
 'VIBE HAZE':  ('Vibraphone haze', '顫音琴霧', '顫音琴取樣做成的霧狀鋪底。', 'A misty pad from the vibraphone sample.'),
 'FLUTE DUST': ('Flute dust', '長笛塵', '長笛取樣散成細碎顆粒的主旋律。', 'The flute sample scattered into fine grains.'),
 'STR CLOUD':  ('Strings cloud', '弦樂雲', 'STR＝Strings。弦樂取樣做成的雲狀鋪底。', 'STR = strings. A cloud pad from the strings sample.'),
 'SHIMMER':    ('Shimmer', '閃爍', '閃閃發亮、往上飄的顆粒鋪底。', 'A glittering, rising grain pad.'),
 'DRONE':      ('Drone', '持續音', '一直延續、幾乎不變的低沉持續音。', 'A long, almost unchanging drone.'),
 'PNO FREEZE': ('Piano freeze', '凍結鋼琴', 'PNO＝Piano。把鋼琴的一瞬間「凍住」拉長成鋪底。', 'PNO = piano. One instant of piano frozen into a pad.'),
 'HORN CLOUD': ('Horn cloud', '銅管雲', '銅管取樣做成的雲狀鋪底。', 'A cloud pad from the horns sample.'),
 # FM6
 'TINE EP':    ('Tine electric piano', '音叉電鋼琴', 'EP＝Electric Piano。Tine 是 Rhodes 裡面發聲的金屬音叉。DX7 式的電鋼琴。', 'EP = electric piano; tines are the metal rods a Rhodes rings with. A DX7-style EP.'),
 'GLASS BELL': ('Glass bell', '玻璃鐘', '清脆的玻璃感鐘聲。', 'A crystal-clear bell.'),
 'ROUND BASS': ('Round bass', '圓潤貝斯', '圓滑、飽滿的 FM 貝斯。', 'A round, full FM bass.'),
 'BRASS SECT': ('Brass section', '銅管組', 'SECT＝Section。整組銅管一起吹的聲音。', 'SECT = section. A whole brass section.'),
 'SOFT PAD':   ('Soft pad', '柔和鋪底', '柔和的 FM 鋪底。', 'A soft FM pad.'),
 'WOOD BARS':  ('Wooden bars', '木條', '敲擊木質音條（木琴類）的聲音。', 'Struck wooden bars, xylophone-like.'),
 'DRAWBARS':   ('Drawbar organ', '拉桿風琴', 'Drawbar 是 Hammond 風琴上調音色的拉桿。FM 做的風琴。', 'Drawbars are the tone sliders of a Hammond; an FM organ.'),
 'NYLON PICK': ('Nylon-string pick', '尼龍弦撥奏', '撥尼龍弦（古典吉他）的聲音。', 'A plucked nylon string.'),
 # PHYS
 'BELL TREE':  ('Bell tree', '樹鈴', '一串由大到小的鈴，刷過去叮叮叮。', 'A cascade of nested bells.'),
 'MODAL BAR':  ('Modal bar', '敲擊音條', '物理模型模擬被敲擊的實心音條。', 'A modelled struck bar.'),
 'STR PLUCK':  ('String pluck', '撥弦', 'STR＝String。模擬一根被撥動的弦。', 'STR = string. A modelled plucked string.'),
 'BOWED MTL':  ('Bowed metal', '弓拉金屬', 'MTL＝Metal。用弓拉金屬片（像鋸琴）的長音。', 'MTL = metal. Metal played with a bow, like a musical saw.'),
 'THUMB PNO':  ('Thumb piano', '拇指琴', 'PNO＝Piano。拇指琴（卡林巴）的物理模型。', 'PNO = piano. A modelled thumb piano (kalimba).'),
 'HAND DRUM':  ('Hand drum', '手鼓', '用手拍的鼓皮。', 'A drum skin struck by hand.'),
 'MEMB TOMS':  ('Membrane toms', '鼓皮通鼓', 'MEMB＝Membrane（鼓皮）。模擬通鼓，用鍵盤彈出不同音高。', 'MEMB = membrane. Modelled toms, pitched across the keys.'),
 'SITAR':      ('Sitar', '西塔琴', '印度西塔琴，有共鳴弦一起震動的嗡嗡聲。', 'The Indian sitar with its buzzing sympathetic strings.'),
 'PHYS HARP':  ('Physical-model harp', '物理模型豎琴', 'PHYS＝Physical model。用物理模型做的豎琴。', 'PHYS = physical model. A modelled harp.'),
 'NYLON GTR':  ('Nylon guitar', '古典吉他', 'GTR＝Guitar。尼龍弦的古典吉他。', 'GTR = guitar. A nylon-string classical guitar.'),
 'STEEL GTR':  ('Steel guitar', '鋼弦吉他', 'GTR＝Guitar。鋼弦的民謠吉他。', 'GTR = guitar. A steel-string acoustic guitar.'),
 'MUTED GTR':  ('Muted guitar', '悶音吉他', 'GTR＝Guitar。用手掌悶住琴弦的短促吉他聲。', 'GTR = guitar. A palm-muted guitar.'),
 'PLUCK BASS': ('Plucked bass', '撥弦貝斯', '模擬撥弦的貝斯。', 'A modelled plucked bass.'),
 'KOTO':       ('Koto', '日本箏', '日本的十三弦箏。', 'The Japanese 13-string koto.'),
 'BANJO':      ('Banjo', '斑鳩琴', '美國鄉村音樂的斑鳩琴，聲音乾亮。', 'The bright, twangy banjo.'),
 'CELLO BOW':  ('Bowed cello', '大提琴拉弓', '用弓拉的大提琴長音。', 'A bowed cello.'),
 'TANPURA':    ('Tanpura', '坦布拉', '印度音樂裡一直彈著當持續音的弦樂器。', 'The Indian drone lute.'),
 'CHIMES':     ('Chimes', '風鈴 / 管鐘', '金屬鈴管的叮噹聲。', 'Ringing metal chimes.'),
 'BIG BELL':   ('Big bell', '大鐘', '大型鐘的低沉長音。', 'A large, deep bell.'),
 'VIBRA BAR':  ('Vibraphone bar', '顫音琴音條', '模擬顫音琴的金屬音條。', 'A modelled vibraphone bar.'),
 'GLASS BOWL': ('Glass bowl', '玻璃頌缽', '摩擦玻璃碗（頌缽）發出的長音。', 'A singing glass bowl.'),
 'STEEL PAN':  ('Steel pan', '鋼鼓', '物理模型做的千里達鋼鼓。', 'A modelled Trinidad steel pan.'),
 'WOOD BLOCK': ('Wood block', '木魚 / 木塊', '敲木塊的「叩叩」聲。', 'A knocking wood block.'),
 'TABLA':      ('Tabla', '塔布拉鼓', '印度的一對手鼓，會「嗡」地滑音。', 'The Indian hand-drum pair with its bending tone.'),
 'CONGA':      ('Conga', '康加鼓', '拉丁音樂的高身手鼓。', 'The tall Latin hand drum.'),
 'TIMPANI':    ('Timpani', '定音鼓', '管弦樂團的大型定音鼓。', 'Orchestral kettle drums.'),
 # NOISE
 'WIND':       ('Wind', '風聲', '用噪音做的風聲。', 'Wind made from noise.'),
 'RAIN':       ('Rain', '雨聲', '劈哩啪啦的雨聲。', 'Pattering rain.'),
 'NZ ARCADE':  ('Arcade noise', '電玩噪音', 'NZ＝Noise。老電玩晶片那種有音高的噪音。', 'NZ = noise. The pitched noise of old arcade chips.'),
 'NZ METAL':   ('Metallic noise', '金屬噪音', 'NZ＝Noise。帶金屬感的噪音。', 'NZ = noise. Metallic noise.'),
 'OCEAN':      ('Ocean', '海浪', '一波一波的海浪聲。', 'Rolling waves.'),
 'VINYL':      ('Vinyl crackle', '唱片底噪', '黑膠唱片的劈啪雜音。', 'Record crackle.'),
 'HISS':       ('Hiss', '嘶嘶聲', '像錄音帶的嘶嘶底噪。', 'Tape-like hiss.'),
 'RISER':      ('Riser', '上升音效', '越來越高、越來越大的噪音，用在段落進高潮前。', 'Noise that rises in pitch and level before a drop.'),
 'NZ SNARE':   ('Noise snare', '噪音小鼓', 'NZ＝Noise。用噪音做的小鼓聲。', 'NZ = noise. A snare made from noise.'),
 'BITCRUSH':   ('Bitcrush', '降位元', '把聲音位元數壓低的粗糙數位雜音。', 'Gritty, bit-reduced digital noise.'),
 'RADIO':      ('Radio', '收音機雜訊', '沒對準電台的收音機雜訊。', 'An untuned radio.'),
 # SLICE
 'BREAK 16':   ('Break, 16 slices', '鼓 break 切 16 片', '內建的鼓 loop（break）切成 16 片，每個鍵彈一片。', 'The built-in drum break cut into 16 slices, one per key.'),
 'CHOP 8':     ('Chop, 8 slices', '切 8 片', '鼓 loop 切成 8 片，按著才響（GATE）。', 'The break cut into 8 slices, sounding while held (GATE).'),
 'REVERSE':    ('Reverse', '反轉', '倒著播放的切片。', 'Slices played backwards.'),
 'USR SLICE':  ('User slice', '切你的取樣', 'USR＝User。把你自己匯入的取樣（USR1–4）自動切片。', 'USR = user. Auto-slices your own sample (USR1–4).'),
}
# a kit: (中文說明, English) — the style each is for is the firmware's own (engine/drumkits.c)
KIT = {
 'ACOUSTIC': ('真實鼓組', 'General MIDI 標準原聲鼓組的真實取樣，原樣播放。', 'The sampled General MIDI acoustic kit as it is.'),
 'DEEP':     ('深沉', '同一套原聲鼓取樣，調低、調暗。', 'The same acoustic samples, lower and darker.'),
 'TIGHT':    ('緊實', '同一套原聲鼓取樣，每一聲都縮短。', 'The same acoustic samples, shortened.'),
 'BRIGHT':   ('明亮', '同一套原聲鼓取樣，調高、更亮。', 'The same acoustic samples, higher and brighter.'),
 'DUST':     ('灰塵', '同一套原聲鼓取樣，調低、調暗並降成 8 位元，像舊唱片。', 'The same acoustic samples, lower, darker and 8-bit, like an old record.'),
 'USR1':     ('你的取樣 1', '把你匯入的取樣槽 1 當鼓組。', 'Your sample slot 1 as a kit.'),
 'USR2':     ('你的取樣 2', '把你匯入的取樣槽 2 當鼓組。', 'Your sample slot 2 as a kit.'),
 'USR3':     ('你的取樣 3', '把你匯入的取樣槽 3 當鼓組。', 'Your sample slot 3 as a kit.'),
 'USR4':     ('你的取樣 4', '把你匯入的取樣槽 4 當鼓組。', 'Your sample slot 4 as a kit.'),
 'USR3+4':   ('你的取樣 3＋4', '取樣槽 3 和 4 合成一套鼓組。', 'Sample slots 3 and 4 as one kit.'),
 'SYN1':     ('你的合成鼓組 1', '你自己合成的鼓組，一開始是 808 的複本。', 'Your own synthesised kit; starts as a copy of 808.'),
 'SYN2':     ('你的合成鼓組 2', '你自己合成的鼓組，一開始是 909 的複本。', 'Your own synthesised kit; starts as a copy of 909.'),
 'SYN3':     ('你的合成鼓組 3', '你自己合成的鼓組，一開始是 TRAP 的複本。', 'Your own synthesised kit; starts as a copy of TRAP.'),
 'SYN4':     ('你的合成鼓組 4', '你自己合成的鼓組，一開始是 TECHNO 的複本。', 'Your own synthesised kit; starts as a copy of TECHNO.'),
}
# the synthesised kits: their style as the firmware writes it -> (中文風格, 中文說明, English)
STYLE = {
 '808':     ('Roland TR-808 鼓機，嘻哈的基礎聲音。', 'The Roland TR-808, the sound of hip hop.'),
 '909':     ('Roland TR-909 鼓機，house 和 techno 的基礎。', 'The Roland TR-909, the base of house and techno.'),
 '606':     ('Roland TR-606 鼓機，常和 TB-303 一起做 acid。', 'The Roland TR-606, the TB-303\'s partner in acid.'),
 '80S':     ('80 年代流行歌的電子鼓（大殘響小鼓）。', '1980s pop electronic drums (big reverb snare).'),
 'VINTAGE': ('早期的節奏機（rhythm box），像老風琴附的自動伴奏鼓。', 'An early rhythm box, like an old organ\'s auto-rhythm.'),
 'TRAP':    ('trap：低沉 808、很快的 hi-hat 連打。', 'Trap: deep 808s and rolling hi-hats.'),
 'DRILL':   ('UK drill：滑動的 808、切分的小鼓。', 'UK drill: sliding 808s, syncopated snares.'),
 'BOOMBAP': ('90 年代東岸嘻哈那種「蹦－啪」厚實鼓聲。', 'The thick "boom-bap" of 1990s East Coast hip hop.'),
 'LO-FI':   ('lo-fi hip hop：柔和、帶灰塵感。', 'Lo-fi hip hop: soft and dusty.'),
 'PHONK':   ('phonk：孟菲斯嘻哈風、牛鈴很多。', 'Phonk: Memphis rap feel, lots of cowbell.'),
 'HOUSE':   ('house 舞曲。', 'House music.'),
 'D.HOUSE': ('D.＝Deep。deep house，比較柔和、溫暖。', 'D. = deep. Deep house, softer and warmer.'),
 'TECHNO':  ('techno 電子舞曲，冷硬。', 'Techno, hard and cold.'),
 'MINIMAL': ('minimal techno，聲音少而精細。', 'Minimal techno, few, small sounds.'),
 'ELECTRO': ('electro，80 年代電子放克 / 霹靂舞。', 'Electro, 1980s electro-funk and breakdance.'),
 'DISCO':   ('disco 迪斯可。', 'Disco.'),
 'GARAGE':  ('UK garage，跳動的切分節奏。', 'UK garage, skippy shuffled beats.'),
 'JUNGLE':  ('jungle / drum & bass，快速切碎的 break。', 'Jungle / drum & bass, fast chopped breaks.'),
 'DUBSTEP': ('dubstep 等 bass music，半速的重拍。', 'Dubstep and bass music, half-time weight.'),
 'DEMBOW':  ('dembow 是雷鬼動（reggaeton）的招牌節奏。', 'Dembow, the rhythm of reggaeton.'),
 'AMAPIANO':('amapiano，南非的 house，有招牌的 log drum。', 'Amapiano, South African house with its log drum.'),
 'AFRO':    ('Afrobeat 非洲節奏。', 'Afrobeat.'),
 'LATIN':   ('拉丁打擊樂。', 'Latin percussion.'),
 'TRIBAL':  ('部落風的大量通鼓與打擊。', 'Tribal: lots of toms and percussion.'),
 'SYNTHWV': ('SYNTHWV＝Synthwave，80 年代復古電子風。', 'SYNTHWV = synthwave, retro 1980s electronic.'),
 'CHIP':    ('chiptune，電玩晶片做的鼓聲。', 'Chiptune: drums from a game chip.'),
 'ARCADE':  ('video game，大型電玩的音效鼓。', 'Video-game arcade drums.'),
 'GLITCH':  ('glitch，故障、數位碎裂感的聲音。', 'Glitch: broken, digital crackle.'),
 'INDUSTR': ('INDUSTR＝Industrial，工業音樂，金屬撞擊感。', 'INDUSTR = industrial: metallic, harsh hits.'),
 'HYPER':   ('HYPER＝Hyperpop，誇張、尖銳的電子流行。', 'HYPER = hyperpop: loud, exaggerated electronic pop.'),
 'AMBIENT': ('ambient 氛圍音樂，輕柔的打擊。', 'Ambient: gentle percussion.'),
 'JAZZ':    ('爵士鼓，刷子和 ride 鈸。', 'Jazz: brushes and ride.'),
}

def main():
    src = open(os.path.join(U, 'app/preset_data.c')).read()
    kinds = re.search(r'gb_kind_name\[K_N\] = \{([^}]*)\}', src).group(1)
    kinds = re.findall(r'"([^"]+)"', kinds)
    KI = ['K_BASSE', 'K_KEYS', 'K_ORGUE', 'K_PAD', 'K_LEAD', 'K_PLUCK', 'K_BRASS', 'K_VOIX', 'K_FX', 'K_KIT']
    pre = re.findall(r'\{ "([^"]+)",\s*ENG_(\w+), (K_\w+),', src)
    kits = re.findall(r'"([^"]+)"', re.search(r'gb_dkit_names\[GB_NKITS\] = \{([^}]*)\}', open(os.path.join(U, 'engine/drumkits.c')).read()).group(1))
    styles = dict(re.findall(r'\{ "([^"]+)", "([^"]+)", 0x', open(os.path.join(U, 'engine/drumkits.c')).read()))
    miss = [n for n, e, k in pre if e != 'DRUM' and n not in S] + [n for n in kits if n not in KIT and n not in STYLE]
    if miss: sys.exit('no explanation for: ' + ', '.join(miss))
    # PRESETS goes kind by kind, then as written (app/presets.c before())
    order = sorted(range(len(pre)), key=lambda i: (KI.index(pre[i][2]), i))
    L = []
    for i in order:
        n, e, k = pre[i]
        if e == 'DRUM': continue
        f, zh, dz, de = S[n]
        if f.upper().replace('-', ' ') == n.replace('-', ' '): f = ''
        L.append([n, kinds[KI.index(k)], ENG[e], f, zh, dz, de])
    K = []
    for n in kits:
        if n in KIT:
            zh, dz, de = KIT[n]; cat = 'YOUR KITS' if n[:3] in ('USR', 'SYN') else 'KIT'
            f = ('User sample ' + n[3:]) if n[:3] == 'USR' else ('Synth kit ' + n[3:]) if n[:3] == 'SYN' else ''
        else: zh = ''; dz, de = STYLE[n]; cat = 'KIT'; f = styles.get(n, ''); f = '' if f == n else f
        K.append([n, cat, 'DRUMS', f, zh, dz, de])
    out = {'cats': CAT, 'engines': ENGT, 'parts': PARTS, 'sounds': L, 'kits': K}
    js = ('/* SLOOP 3 的每個原廠音色與鼓組：短名稱的意思。由 tools/mksounds.py 從韌體 (sloop3-fm1/app/preset_data.c、\n'
          ' * engine/drumkits.c) 產生，請改那個腳本，不要直接改這個檔。\n'
          ' * Every SLOOP 3 factory sound and kit and what its short name means; written by tools/mksounds.py. */\n'
          'window.SLOOP_SOUNDS = (() => {\nconst D = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n' + TAIL)
    open(os.path.join(ROOT, 'sounds.js'), 'w').write(js)
    print('sounds.js: %d sounds, %d kits' % (len(L), len(K)))

TAIL = r'''const BY = {};
for (const r of D.sounds.concat(D.kits)) BY[r[0]] = r;
/* 一個音色名稱：{name, cat, eng, full, zh, text}，找不到傳回 null（例如你自己存的音色） */
function info(name, lang) {
  const r = BY[(name || '').replace(/\s*\*$/, '').trim()]; if (!r) return null;
  const en = lang === 'en';
  return { name: r[0], cat: r[1], eng: r[2], full: r[3], zh: r[4], text: en ? r[6] : r[5] };
}
function cat(c, lang) { const x = D.cats[c]; return x && { full: x[0], zh: x[1], text: lang === 'en' ? x[3] : x[2] }; }
function engine(e, lang) { const x = D.engines[e]; return x && { full: x[0], zh: x[1], text: lang === 'en' ? x[3] : x[2] }; }
return { info, cat, engine, sounds: D.sounds, kits: D.kits, cats: D.cats, engines: D.engines, parts: D.parts };
})();
'''

if __name__ == '__main__':
    main()
