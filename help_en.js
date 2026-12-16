/* English help text. Same keys as help.js (which holds the Traditional Chinese text).
 * Source: page and parameter names in the SLOOP 3 firmware (fw/main.c, app/engdesc.c) and the official guide. */
window.SLOOP_HELP_EN = (() => {
const PAGE = {
 TRACKS: ['Home screen: TRACKS', 'Overview of the five tracks: each track\'s sound, its 16 steps of notes and its volume. Top left is the tempo; the box at top right is the pattern that is playing. Press HOME again here for the visualizer. Turn SELECT to change the tempo (BPM).'],
 FX: ['FX 1/7: effect sends', 'How much of this track goes to the distortion, chorus, delay and reverb.'],
 FILTER: ['FILTER: track filter', 'The FILTER under FX is a DJ-style filter per track; the FILTER under EDIT is the ANALOG engine\'s own filter.'],
 SLICER: ['SLICER: rhythmic slicer', 'Chops the sound into pieces with a rhythm pattern; the 16 steps are drawn at the top.'],
 INSERT: ['INSERT: insert effect', 'An effect on this track only (after the distortion). What A, B and C do depends on TYPE.'],
 'INSERT 2': ['INSERT 2: insert effect wet/dry', ''],
 DLY: ['DLY: delay (shared)', 'A tempo-synced delay shared by all tracks; each track decides how much to send with DLY on FX 1/7.'],
 'REV/CHO': ['REV/CHO: reverb and chorus (shared)', 'Reverb and stereo chorus shared by all tracks.'],
 SEL: ['SEL: key and chords', 'Set the song\'s root note and scale, so the keys play only notes in the scale, or one finger plays a whole chord.'],
 'SEL 2': ['SEL 2: transpose and strum', ''],
 ENV: ['ENV: envelope', 'How a note\'s volume changes over time, from key press until it dies away (ADSR).'],
 'ENV DEST': ['ENV DEST: envelope destinations', 'Let the same envelope also move brightness, pitch or waveform. Positive and negative values set the direction.'],
 LFO: ['LFO: low frequency oscillator', 'A slow, repeating modulation source for vibrato, wah-wah and volume wobble.'],
 'LFO 2': ['LFO 2: LFO sync and trigger', ''],
 'LFO DEST': ['LFO DEST: LFO destinations', 'What the LFO wobbles, and how much.'],
 VOICE: ['VOICE: voice mode', 'Poly or mono, glide, and which note sounds when you hold several keys in mono.'],
 'VOICE 2': ['VOICE 2: trim, detune, pan', ''],
 GLOBAL: ['GLOBAL: song-wide settings', ''],
 MASTER: ['MASTER: master effects', 'Effects on the whole mix.'],
 SYSTEM: ['SYSTEM: MIDI and system', 'MIDI in and out, clock sync, CPU load.'],
 DRUMS: ['DRUMS (GLO): drum track MIDI and mix', ''],
 TEXTURE: ['TEXTURE: background texture', 'A looping ambient bed under the whole mix (vinyl crackle, tape, rain…). It uses no track.'],
 'TEXTURE 2': ['TEXTURE 2: texture breathing', ''],
 MIDI: ['MIDI: MIDI in and out', ''],
 'MIDI 2': ['MIDI 2: more MIDI settings', ''],
 REC: ['REC (GLO): recording rules', ''],
 RECSCR: ['REC ready screen', 'REC is armed and waiting for you. PLAY counts in and then records, or recording starts on your first note (see START). Press REC again to cancel.'],
 PROJECT: ['PROJECT 3/3: project', 'Save, start a new project, or load a saved one. Turn the knob one click to run it; when data would be lost, turn one more click to confirm.'],
 SONG: ['SONG: song', 'Arrange each track\'s patterns into a song.'],
 ARP: ['ARP: arpeggiator', 'Hold a chord and its notes are played one at a time automatically.'],
 'ARP 2': ['ARP 2: arpeggiator details', ''],
 NOTES: ['NOTES: piano roll', 'Write notes step by step. A key writes its note into the current step\nPRESETS zooms 8/16/32/64 steps; hold OCT+ for this note\'s settings sheet.'],
 SHEET: ['SHEET: settings for one note / hit', 'KNOB 1 picks a row\nKNOB 2 changes it\nOCT+ applies\nOCT− closes.'],
 PATTERN: ['PATTERN: this track\'s pattern', ''],
 GRID: ['DRUMS grid editor', 'Black keys pick a drum sound; white keys are the 16 steps of this page (they make no sound). OCT−/OCT+ turn pages; hold OCT+ for the hit settings sheet.'],
 KIT: ['KIT: drum kit', '16 pads that flash when hit. PRESETS also changes the kit.'],
 SOUND: ['SOUND: one drum sound', 'Press a key or turn KNOB 1 to pick a drum sound, then set its pitch, length and volume.'],
 SOUNDS: ['SOUNDS: choose a sound', '16 sounds laid out on the 16 white keys. From EDIT the white keys pick one directly; from PRESETS it closes by itself after 4 seconds.'],
 PUNCH: ['PUNCH (hold FX): performance effects', 'Also hold any key: that key\'s effect works on the whole mix while you hold it.'],
 KEY: ['KEY (hold SEL): key / chord layer', 'Press a key to set the song\'s key to that note.'],
 ERASE: ['ERASE (hold EDIT): erase layer', 'Press a key to erase every note of that pitch (drums: that sound). +OCT− undo, +OCT+ redo.'],
 MIX: ['MIX (hold GLO): mixer layer', 'Keys 1–5 mute tracks 1–5, keys 6–10 solo them\nALGORITHM picks the track to adjust.'],
 ROLL: ['ROLL (hold ARP): roll layer', 'Hold a key to repeat it at RATE; while recording it is written as a ratchet.'],
 STEPS: ['STEPS (hold SEQ): step layer', 'The white keys are the 16 steps; also hold a step to edit that step alone.'],
 PSONG: ['SONG (hold SAVE): pattern and song layer', 'White keys 1–8 switch pattern (hold 1.5 s = store into it and save the project)\n13 LOOP/SONG\n14 SONG REC\n15 this track / all\n16 SONG screen.'],
 MENU: ['Settings menu (hold HOME)', 'SELECT changes section, KNOB 1–4 change settings, press HOME to close.'],
 VIS: ['Visualizer', 'SELECT changes between 6 styles\nHOME or any page button closes it.'],
 ENGINE: ['Sound engine parameters', 'The parameters of this track\'s sound engine; their meaning depends on the engine (shown below).']
};
const F = {
 'TRACKS:SWING': 'Overall swing (how late the off-beats are); 0 is perfectly even.', 'TRACKS:LEVEL': 'Volume of the current track.', 'TRACKS:STEPS': 'Number of steps (length) of the current track\'s pattern.', 'TRACKS:PAN': 'Left/right position of the current track; 0 is centre.',
 'FX:DST': 'Amount of distortion (drive).', 'FX:CHO': 'Send to the chorus effect.', 'FX:DLY': 'Send to the delay effect.', 'FX:REV': 'Send to the reverb effect.',
 'FILTER:FILT': 'One-knob DJ filter: left is low-pass (more muffled), right is high-pass (thinner), centre is OFF.',
 'FILTER:TYPE': 'ANALOG filter type:\nLP low-pass\nBP band-pass\nHP high-pass.', 'FILTER:CUT': 'Cutoff: where the filter starts cutting; lower is more muffled.', 'FILTER:RES': 'Resonance: a boost around the cutoff; higher is sharper and more "squelchy".', 'FILTER:KTR': 'Key tracking: higher notes open the filter more.',
 'SLICER:SLCR': 'Slicer mode:\nOFF\nGATE (volume on/off in rhythm)\nSTUT (stutter repeats).', 'SLICER:PAT': 'Slicer rhythm pattern number.', 'SLICER:RATE': 'Length of each slot (1/16 etc).', 'SLICER:DEPTH': 'How deep the cut is; 100 cuts fully.',
 'INSERT:TYPE': 'Effect type:\nSOFT/HARD clipping\nFOLD wavefolder\nFUZZ\nCRUSH bitcrusher\nPHASR phaser\nFLANG flanger\nCHOR chorus.', 'INSERT:A': 'Distortions:\nDRIVE\nCRUSH: bit depth\nPHASR/FLANG/CHOR: RATE.', 'INSERT:B': 'Distortions:\nTONE\nCRUSH: sample rate; modulation types: DEPTH.', 'INSERT:C': 'Distortions:\nLEVEL\nCRUSH: low-pass LPF; modulation types: feedback FDBK.',
 'INSERT 2:MIX': 'Insert effect wet/dry; 100 is fully wet.',
 'DLY:TIME': 'Delay time in note values (1/8. is a dotted eighth).', 'DLY:FDBK': 'Feedback: how many times the echo repeats.', 'DLY:COLR': 'Echo tone: lower is darker, higher is brighter.', 'DLY:MIX': 'Output level of the delay itself.',
 'REV/CHO:SIZE': 'Reverb room size.', 'REV/CHO:DAMP': 'Reverb high-frequency damping; higher is darker.', 'REV/CHO:CRT': 'Chorus speed (Hz).', 'REV/CHO:CDP': 'Chorus depth.',
 'SEL:ROOT': 'Root note (the song\'s key).', 'SEL:SCL': 'Scale: CHR is all 12 notes; others are major, minor, pentatonic and so on.', 'SEL:QNT': 'Correct the notes you play into the scale: OFF, or play the scale on white keys only, etc.', 'SEL:CHORD': 'Chord mode: each white key plays a whole chord (triad, seventh…).',
 'SEL 2:TRANS': 'Transpose the track (semitones).', 'SEL 2:STRUM': 'Strum: chord notes come one after another; the number is ms between notes. Right is low to high, left is high to low.', 'SEL 2:VLEAD': 'Voice leading: ON picks the inversion closest to the previous chord, so changes sound smoother.',
 'ENV:ATK': 'Attack: how long after pressing the key the volume takes to reach maximum.', 'ENV:DEC': 'Decay: how long it takes to fall from maximum to the sustain level.', 'ENV:SUS': 'Sustain: the level held while you keep the key down.', 'ENV:REL': 'Release: how long the sound takes to fade after you let go.',
 'ENV DEST:FLT': 'Envelope moves brightness (filter); positive gets brighter then darker.', 'ENV DEST:PIT': 'Envelope moves pitch, like an 808 "boom" dropping down.', 'ENV DEST:SHP': 'Envelope moves the engine\'s waveform / tone.', 'ENV DEST:SYNC': 'ON: ATK, DEC and REL are in note lengths, synced to tempo.',
 'LFO:RATE': 'LFO speed (Hz, or note value when synced).', 'LFO:WAVE': 'LFO shape: sine, triangle, square, saw, random…', 'LFO:PHS': 'Start phase.', 'LFO:FADE': 'Time for the LFO to fade in after a key press.',
 'LFO 2:SYNC': 'Sync LFO speed to the beat: OFF or 4BAR…1/32.', 'LFO 2:TRIG': 'NOTE: restart the LFO on every note\nFREE: let it run.', 'LFO 2:POL': 'BI swings up and down\nUNI goes one way only.',
 'LFO DEST:PIT': 'Wobble pitch = vibrato.', 'LFO DEST:FLT': 'Wobble filter = wah-wah.', 'LFO DEST:SHP': 'Wobble the engine\'s waveform / tone.', 'LFO DEST:AMP': 'Wobble volume = tremolo.',
 'VOICE:VCE': 'POLY polyphonic\nMONO one note\nLEG legato mono (connected notes don\'t retrigger)\nUNI unison (several voices stacked on one note).', 'VOICE:GLIDE': 'Glide time from one note to the next.', 'VOICE:GLMOD': 'Glide mode:\nRATE fixed speed\nTIME fixed time.', 'VOICE:PRIO': 'In mono, which held key sounds:\nLAST pressed\nLOW lowest\nHIGH highest.',
 'VOICE 2:TRIM': 'Volume trim of the sound (dB).', 'VOICE 2:DTUNE': 'Detune between voices in poly/unison; more is thicker.', 'VOICE 2:PAN': 'Left/right position of this sound.', 'VOICE 2:MUTE': 'Mute this track.',
 'GLOBAL:BPM': 'Tempo (beats per minute). Set it here, or turn SELECT on the home screen.', 'GLOBAL:SWING': 'Swing for all tracks.', 'GLOBAL:CLICK': 'Metronome: OFF or on.',
 'MASTER:DUST': 'Make the whole mix sound like an old sampler / record: lower bits, lower sample rate, a little noise.', 'MASTER:DUCK': 'Sidechain: every kick pushes the synth tracks down and lets them back up, for a "pumping" feel.', 'MASTER:FILT': 'DJ filter on the master: left low-pass, right high-pass, centre OFF.', 'MASTER:ROLL': 'Roll speed for hold ARP + key.',
 'SYSTEM:OUT': 'MIDI out:\nKEYS sends only what you play\nSEQ also sends the sequencer\'s notes.', 'SYSTEM:SYNC': 'Clock source:\nINT own tempo\nUSB or TRS follow external MIDI clock.', 'SYSTEM:IN': 'MIDI in:\nTRACKS plays each track by channel\nCLOCK only takes clock\nCH n only one channel.', 'SYSTEM:CPU': 'Current CPU load; when too high, fewer voices are played.',
 'DRUMS:CH': 'MIDI channel of the drum track.', 'DRUMS:LVL': 'Drum track volume.', 'DRUMS:REV': 'Drum track reverb send.', 'DRUMS:DLY': 'Drum track delay send.',
 'TEXTURE:SRC': 'Background source:\nOFF\nVINYL\nTAPE\nRAIN\nWIND\nRADIO noise\nROOM tone\nUSR1–4 your samples.', 'TEXTURE:LEVEL': 'Background volume.', 'TEXTURE:TONE': 'Background filter: left low-pass, right high-pass, centre none.', 'TEXTURE:MOVE': 'How much the background rises and falls (breathes) with RATE.',
 'TEXTURE 2:RATE': 'Length of one breath: 1, 2, 4, 8, 16 bars.', 'TEXTURE 2:WHEN': 'PLAY: only while playing\nALWAYS: all the time.', 'TEXTURE 2:DUCK': 'ON: the kick also ducks the background.',
 'MIDI:IN': 'MIDI in mode (same as IN on SYSTEM).', 'MIDI:GOT': 'Count of MIDI messages received, to check the connection.', 'MIDI:OUT': 'MIDI out mode (same as OUT on SYSTEM).', 'MIDI:BEND': 'Pitch-bend range (semitones).',
 'MIDI 2:FX CH': 'MIDI channel that triggers punch-in effects remotely (OFF or 1–16).', 'MIDI 2:DR MAP': 'How external MIDI notes map to the 16 drum sounds: GM standard or 1-16 in order.', 'MIDI 2:REMOTE': 'CC 102–115 on this channel press the FM-1\'s 14 buttons remotely.', 'MIDI 2:CLOCK': 'OUT: the FM-1 is the master and sends MIDI clock and start/stop over USB.',
 'REC:TRACK': 'Changing track while recording:\nSTOP stops recording\nKEEP keeps recording on the new track.', 'REC:START': 'How recording starts:\nNOTE on your first note\nCLICK after a one-bar count-in.',
 'RECSCR:MODE': 'TEMPO: record at the current tempo\nFREE: free recording, the loop length and tempo come from what you play.', 'RECSCR:LENGTH': 'Bars to record (1, 2, 4).', 'RECSCR:START': 'NOTE: start on the first note\nCOUNT: PLAY counts four beats first.', 'RECSCR:QUANT': 'ON: notes snap to the grid\nOFF: keep where you actually played them.',
 'PROJECT:SAVE': 'One click = save the current project.', 'PROJECT:NEW': 'One click = start a new empty project (one more click confirms when data would be lost).', 'PROJECT:LOAD': 'One click = load a saved project.',
 'SONG:LINE': 'Song line being edited.', 'SONG:PAT': 'Which pattern this line uses.', 'SONG:BARS': 'How many bars this line plays.', 'SONG:LINES': 'How many lines the song has.',
 'ARP:MODE': 'Arp pattern:\nUP\nDN down\nUPDN\nRND random\nORD order pressed\nREPEAT\nCHORD whole chord\nEtc.', 'ARP:RATE': 'Length of each note (1/16 etc).', 'ARP:OCT': 'How many octaves the arp spans.', 'ARP:GATE': 'How long each note actually sounds (percent).',
 'ARP 2:SWG': 'Arp swing.', 'ARP 2:PROB': 'Chance each note plays; below 100 some are skipped at random.', 'ARP 2:HOLD': 'ON: the arp keeps going after you let go (latch).', 'ARP 2:ORD': 'NOTE: by pitch\nPLAY: in the order you pressed.',
 'NOTES:STEP': 'Which step is being edited (chords are picked note by note).', 'NOTES:NOTE': 'Pitch of this note.', 'NOTES:LEN': 'Length of this note (steps).', 'NOTES:FORCE': 'Velocity: GHOST, SOFT, NORM, HARD, ACC (accent).',
 'PATTERN:LEN': 'Pattern length (steps, up to 128).', 'PATTERN:DIV': 'Length of each step (1/16 etc); sets the playback speed.', 'PATTERN:SWG': 'This track\'s own swing.', 'PATTERN:GATE': 'Length ratio of all notes.',
 'GRID:SOUND': 'Which drum sound to edit.', 'GRID:STEP': 'Which step to go to.', 'GRID:HIT': 'Turn right to place a hit on this step, left to clear it.', 'GRID:LEVEL': 'Velocity of this hit: GHOST, SOFT, NORM, HARD.',
 'KIT:KIT': 'Drum kit (ACOUSTIC, 808, 909, BOOMBAP…, then your USR / SYN kits).', 'KIT:LEVEL': 'Volume of the whole kit.', 'KIT:REVERB': 'Reverb send of the whole kit.', 'KIT:PAN': 'Left/right position of the whole kit.',
 'SOUND:SOUND': 'Which drum sound (you can also press a key).', 'SOUND:TUNE': 'Pitch of this drum sound (semitones).', 'SOUND:DEC': 'Length of this drum sound.', 'SOUND:LEVEL': 'Volume of this drum sound (−12 to +6 dB).',
 'SOUNDS:CAT': 'Sound category: FAVS, BASS, KEYS, ORGAN, PAD, LEAD, PLUCK, STAB, FX, YOURS, DX7 (drum track: KIT).', 'SOUNDS:PAGE': 'Page in this category (16 per page).', 'SOUNDS:MOVE': 'In FAVS, move this favourite one place earlier / later.', 'SOUNDS:FAV': 'Turn right to add the current sound to favourites, left to remove it.',
 'PUNCH:FILTER': 'DJ filter on the master.', 'PUNCH:DUST': 'Old-sampler texture.', 'PUNCH:DUCK': 'Kick sidechain pumping.', 'PUNCH:TRK FLT': 'Filter of the current track.',
 'KEY:CHORD': 'Chord mode (same as CHORD on SEL).', 'KEY:SCALE': 'Scale.', 'KEY:KEYS': 'How the keys map to the scale (same as QNT on SEL).', 'KEY:TRANSP': 'Transpose.',
 'ERASE:SHIFT': 'Shift all notes one step earlier / later.', 'ERASE:LENGTH': 'Pattern length.', 'ERASE:TRANSP': 'Transpose all notes.',
 'MIX:LVL': 'This track\'s volume.', 'MIX:PAN': 'This track\'s left/right position.', 'MIX:DLY': 'This track\'s delay send.', 'MIX:REV': 'This track\'s reverb send.',
 'ROLL:RATE': 'Roll speed.',
 'STEPS:NOTE': 'Pitch written when you press a step key.', 'STEPS:SOUND': 'Drum sound written when you press a step key.', 'STEPS:DIV': 'Length of each step.', 'STEPS:SWING': 'This track\'s swing.', 'STEPS:STEPS': 'Pattern length.', 'STEPS:VEL': 'Velocity of this step.', 'STEPS:RATCH': 'How many times this step repeats (ratchet).', 'STEPS:NUDGE': 'Move this step slightly earlier / later.', 'STEPS:PROB': 'Chance this step plays.', 'STEPS:WHEN': 'Condition for this step to play (e.g. every 2nd time, on FILL).',
 'MENU:COLOR': 'Screen colour theme.', 'MENU:KNOB ACCEL': 'Knob acceleration: ON jumps further when you turn fast.', 'MENU:LIGHTS': 'Button / key light brightness.', 'MENU:KEYS': 'Key lights: OFF, C keys, white keys, all.', 'MENU:NOTES': 'Key lights follow what you play.', 'MENU:SPEAKER LOWCUT': 'Turn ON for the built-in speaker: cuts lows it can\'t play and replaces them with harmonics, so drums are much clearer. Turn OFF with headphones.', 'MENU:USB AUDIO': 'What USB audio carries: MASTER output or FULL.', 'MENU:USB RATE': 'USB audio sample rate (applies at next boot).', 'MENU:FILTER RESO': 'Resonance of each track filter (0 is clean).', 'MENU:DRUM PREVIEW': 'ON: turning the knob to pick a drum sound on the grid plays it.', 'MENU:2ND CORE': 'ON uses both CPU cores for sound, roughly doubling available voices.', 'MENU:HARDWARE CALIBRATION': 'Calibrate buttons and knobs.', 'MENU:MIDI LEARN CLEAR': 'Clear MIDI LEARN mappings.', 'MENU:VERSION': 'Firmware version.', 'MENU:STEP ADVANCE': 'Whether NOTES moves to the next step after you release a key.',
 'SHEET:SLIDE': 'Slide into the next note.', 'SHEET:RATCHET': 'How many times this hit repeats.', 'SHEET:NUDGE': 'Move slightly earlier / later.', 'SHEET:FILL': 'Play only during FILL.', 'SHEET:MOVE': 'Move this note to another step.', 'SHEET:COPY': 'Copy.', 'SHEET:DELETE': 'Delete.'
};
const E = {
 'ANALOG:WAVE': 'Oscillator waveform:\nSAW (bright)\nSQR square (hollow)\nTRI triangle\nSIN sine (pure)\nPWM pulse-width modulation.', 'ANALOG:DTN': 'Detune of the second oscillator; more is thicker.', 'ANALOG:MIX': 'Mix between the two oscillators.', 'ANALOG:NOIS': 'Amount of white noise.', 'ANALOG:CUT': 'Filter cutoff; lower is more muffled.', 'ANALOG:RES': 'Filter resonance.', 'ANALOG:DRV': 'Distortion driving the filter.', 'ANALOG:KTR': 'Key tracking: higher notes open the filter more.',
 'DIGITAL:ALG': 'How the 4 operators connect (algorithm 1–8).', 'DIGITAL:R2': 'Frequency ratio of operator 2.', 'DIGITAL:R3': 'Frequency ratio of operator 3.', 'DIGITAL:R4': 'Frequency ratio of operator 4.', 'DIGITAL:IDX': 'FM amount; more is brighter and more metallic.', 'DIGITAL:MDEC': 'Modulation decay: short is a "ding", long stays bright.', 'DIGITAL:FB': 'Feedback; more is rougher.',
 'PHASE:WAVE': 'Phase-distortion waveform.', 'PHASE:WAVE2': 'Second waveform (or none).', 'PHASE:DCW': 'Distortion amount (brightness).', 'PHASE:ENV': 'Envelope amount on DCW.', 'PHASE:DTN': 'Detune.', 'PHASE:LINE': 'How the two lines combine: MIX or RING modulation.', 'PHASE:SUB': 'Sub-oscillator one octave down.',
 'LOFI:CHIP': 'Chip mode: 4BIT, 4B/2, 8BIT, 1BIT, STEP.', 'LOFI:WAVE': 'Waveform:\nPLS pulse\nTRI\nSAW\nNOIS noise\nWRAM wavetable.', 'LOFI:DUTY': 'Pulse width / wavetable position.', 'LOFI:CRSH': 'Resolution crunch.', 'LOFI:SWP': 'Pitch sweep (video-game effect).', 'LOFI:VIB': 'Vibrato.', 'LOFI:ARP': 'Chip arpeggio: OFF, OCT, MAJ, MIN.', 'LOFI:TONE': 'Tone, dark to bright.',
 'SAMPLE:SET': 'Sample set: PIANO, BASS, VIBES, HORNS, STRGS, FLUTE, SCRCH, PERC, USR1–4.', 'SAMPLE:TUNE': 'Pitch (semitones).', 'SAMPLE:BITS': 'Bit depth; lower is grittier.', 'SAMPLE:LOOP': 'Whether long notes loop.', 'SAMPLE:CUT': 'Tone (filter).', 'SAMPLE:DRV': 'Distortion.',
 'VOICE:VOWL': 'Vowel (vocal formant).', 'VOICE:VOWL2': 'Second vowel.', 'VOICE:TALK': 'Time to morph from the first vowel to the second.', 'VOICE:SHIFT': 'Formant shift (semitones).', 'VOICE:BUZZ': 'Vocal-cord buzz.', 'VOICE:BRTH': 'Breath.', 'VOICE:Q': 'Sharpness of the formants.', 'VOICE:RAND': 'Random variation.',
 'TRIO:WAVE': 'Waveform combination of the three oscillators (16 kinds).', 'TRIO:INT2': 'Interval of oscillator 2 (semitones).', 'TRIO:INT3': 'Interval of oscillator 3 (semitones).', 'TRIO:DTN': 'Detune.', 'TRIO:MODE': 'Filter type: LP, BP, HP, NOT (notch).', 'TRIO:CUT': 'Cutoff.', 'TRIO:RES': 'Resonance.', 'TRIO:PW': 'Pulse width.',
 'WHEEL:REG': 'Organ drawbar registration (16 kinds).', 'WHEEL:SUB': 'Low drawbars.', 'WHEEL:BODY': 'Middle drawbars.', 'WHEEL:TOP': 'High drawbars.', 'WHEEL:PERC': 'Percussive harmonic: 2ND, 3RD, SOFT, SLOW.', 'WHEEL:CLICK': 'Key click.', 'WHEEL:DRV': 'Distortion.', 'WHEEL:ROTR': 'Rotary speaker: OFF, SLOW, FAST.',
 'GRAIN:SRC': 'Source sample for granular synthesis.', 'GRAIN:POS': 'Where in the sample grains are taken from.', 'GRAIN:SIZE': 'Grain size.', 'GRAIN:DENS': 'Grain density.', 'GRAIN:PTCH': 'Pitch (semitones).', 'GRAIN:SPRD': 'Spread of grain positions.', 'GRAIN:RAND': 'Randomness.', 'GRAIN:TONE': 'Tone, dark to bright.',
 'FM6:ALG': '6-operator algorithm: PAT uses the patch\'s own, or 1–32.', 'FM6:FB': 'Feedback.', 'FM6:MLVL': 'Modulator level = brightness.', 'FM6:MRAT': 'Modulator frequency ratio.', 'FM6:MEG': 'Make modulator envelopes faster / slower.', 'FM6:VMOD': 'How much velocity affects brightness.', 'FM6:DTUN': 'Detune spread of the carriers.', 'FM6:PTCH': 'DX7 patch:\nF1–F8 factory\nB1–B27 your library.',
 'PHYS:MODEL': 'Physical model:\nMODAL struck\nSTRNG string\nMEMB drum skin\nSYMP sympathetic strings.', 'PHYS:STRC': 'Structure (material / chord).', 'PHYS:BRIT': 'Brightness.', 'PHYS:DAMP': 'Damping (how long it rings).', 'PHYS:POS': 'Strike / pluck position.', 'PHYS:ACC': 'Accent.', 'PHYS:BOW': 'Bowing amount.', 'PHYS:EXC': 'Amount of excitation sound.',
 'NOISE:MODE': 'Noise type:\nANLG analog\nDUST crackle\nLFSR digital\nMETA metallic.', 'NOISE:COLR': 'Noise colour: white → pink → brown.', 'NOISE:FREQ': 'Filter frequency.', 'NOISE:RES': 'Resonance.', 'NOISE:TRK': 'Key tracking.', 'NOISE:DENS': 'Impulse density.', 'NOISE:DRFT': 'Drift.', 'NOISE:CRSH': 'Crunch.',
 'SLICE:SRC': 'Slice source: BREAK built-in drum break or USR1–4.', 'SLICE:DIV': 'Cut into 4, 8, 16, 32 slices, or AUTO at the hits.', 'SLICE:STRT': 'First slice on the keyboard.', 'SLICE:PTCH': 'Playback speed = pitch.', 'SLICE:MODE': 'ONE plays the whole slice\nGATE plays while held\nLOOP loops while held.', 'SLICE:REV': 'Reverse.', 'SLICE:DCAY': 'Fade-out of each slice.', 'SLICE:TONE': 'Gentle filter.',
 'DRUMS:KIT': 'Drum kit.', 'DRUMS:TUNE': 'Pitch of the whole kit.', 'DRUMS:DEC': 'Length of the whole kit.', 'DRUMS:DRIVE': 'Distortion on the whole kit.'
};
/* Glossary explanations in English: key → one-line explanation (the full English name is in help.js) */
const G = {
 BPM:'Beats per minute. Higher is faster.', SWING:'Delays every second note a little for groove.', SWG:'Same as SWING.', PAN:'Position between the left and right speakers.', STEPS:'How many slots (steps) a pattern has.',
 DST:'Pushes the sound into breakup, rougher and more aggressive.', CHO:'Copies the sound a few times, slightly detuned, so it sounds wider and thicker.', DLY:'Echo effect.', REV:'Simulated room or hall ambience. Also used for REV (reverse).',
 FDBK:'The effect output goes back into its input, so echoes repeat many times.', DAMP:'Makes highs die away faster, so the sound gets darker.',
 FILT:'Cuts or boosts some frequencies; mostly used to make a sound brighter or more muffled.', CUT:'The frequency where the filter starts cutting.', RES:'A boost around the cutoff; the sound gets sharper and "squelchy".', KTR:'The higher you play, the more the filter opens.',
 LP:'Lets lows through and cuts highs: more muffled.', HP:'Lets highs through and cuts lows: thinner.', BP:'Keeps only a middle band, like a radio.',
 ENV:'How a note\'s volume (or tone) changes over time from key press until it ends.', ADSR:'Attack, decay, sustain, release.',
 ATK:'How long the volume takes to reach maximum after you press.', DEC:'How long it takes to fall from maximum to the sustain level. On drums, DEC is the length of the hit.', SUS:'The level held while you keep the key down (a level, not a time).', REL:'How long the sound takes to fade after you let go.',
 LFO:'A wave too slow to hear as a pitch, repeating, used to wobble pitch, volume or brightness automatically.', RATE:'Speed of an LFO, arp, roll, etc.', PHS:'Where in the waveform it starts.', TRIG:'When the LFO restarts.', POL:'BI swings both ways, UNI one way only.',
 DEST:'Which parameter a modulation controls.',
 OSC:'The sound source; sets the basic waveform (saw, square…).', WAVE:'SAW (bright, like strings and brass)\nSQR square (hollow, like a clarinet)\nTRI triangle\nSIN sine (purest).', DTN:'Two oscillators at slightly different pitch, for a thicker sound.', NOIS:'Unpitched hiss for air or percussion.',
 VCE:'POLY plays chords\nMONO one note\nLEG legato\nUNI unison.', POLY:'Several notes at once (chords).', MONO:'One note at a time; good for bass and leads.', LEG:'Connected notes don\'t retrigger.', UNI:'Several voices stacked on one note; very thick.',
 GLIDE:'Slide from one note to the next.', PRIO:'In mono, which held key sounds.',
 SEL:'(Button) sets key, scale and chords.', ROOT:'The song\'s key, e.g. C.', SCL:'CHR chromatic (all 12 notes)\nMAJ major\nMIN minor\nPENT pentatonic\nEtc.', CHR:'All 12 notes available.', QNT:'Corrects notes into the scale, or onto the grid.', QUANT:'Snaps recorded notes to the grid.',
 CHORD:'Several notes sounding at once.', TRANS:'Shift everything up or down by semitones.', STRUM:'Chord notes come one after another.', VLEAD:'Picks the closest inversion when chords change, so it sounds smooth.',
 ARP:'Hold a chord and its notes are played one by one automatically.', OCT:'One octave up = same note name at twice the frequency.', GATE:'How long each note sounds, as a percentage of its slot.', PROB:'Chance each note plays.', HOLD:'Keeps going after you let go.',
 SEQ:'The machine that plays notes from a grid automatically; the heart of SLOOP.', STEP:'One slot in a pattern, usually a sixteenth note.', PATTERN:'A looping phrase of notes (8 per track, up to 128 steps).', DIV:'Length of each slot:\n1/16 sixteenth\n1/8 eighth\nT triplet\n. dotted.',
 RATCH:'Fast repeats within one step, common on hi-hats.', NUDGE:'Moves a note slightly earlier or later, off the grid.', FILL:'Notes that play only during FILL, for section endings.', VEL:'How hard a note is played (the FM-1 keys are not velocity-sensitive, so GHOST/SOFT/NORM/HARD are used).',
 KIT:'A set of 16 drum sounds.', TUNE:'Pitch.', CH:'1–16, so different instruments each take their own messages.',
 SLCR:'Cuts the sound in rhythm for a choppy feel.', STUT:'Repeats a short bit.', INSERT:'An effect on one track only (versus a shared "send" effect).', MIX:'Balance between dry sound and effect.',
 SEND:'How much each track sends to the shared effects (DLY, REV, CHO).', DUCK:'The kick pushes other sounds down, for a "pumping" groove.', DUST:'Lower bits, lower sample rate, noise: like an old sampler or record.', ROLL:'Repeats while held.',
 PUNCH:'A performance effect that works while held and stops when released.', TEXTURE:'Ambient sound laid underneath.',
 MIDI:'The standard for sending notes and control between instruments; not sound itself.', SYNC:'Lock to a clock or the beat.', CLOCK:'Signal that keeps several machines at the same tempo.', CC:'The MIDI message used for turning knobs.',
 CPU:'When too high, fewer notes are played.', ALG:'How operators connect in FM synthesis.', FM:'One wave rapidly changes another wave\'s frequency, for bells, electric pianos and metallic tones.', IDX:'FM brightness.',
 ANALOG:'Models a classic analog synth: oscillator → filter.', DIGITAL:'4-operator FM engine.', SAMPLE:'Plays recorded real instruments.', GRAIN:'Cuts a sample into tiny grains and rebuilds it.', LOFI:'Video-game console sound.', PHYS:'Maths that simulates strings, drum skins and metal bars.', WHEEL:'Models a Hammond organ.', PHASE:'Casio CZ style.', TRIO:'Three oscillators.', FM6:'DX7-style FM.',
 GHOST:'A very soft note.', SONG:'Plays patterns in the arranged order.', CHAIN:'Several patterns played in turn.', LAYER:'While a function button is held, the keys and knobs temporarily do something else.',
 RESCUE:'Hold OCT− at power-on to start with an empty project.', ct:'1/100 of a semitone.'
};
const PARTS = {
 LIVE: [
  ['Big number + BPM', 'Tempo in beats per minute. Turn SELECT on the home screen to change it.'],
  ['■ square / ▶ triangle', 'Transport: grey square = stopped, white triangle = playing. PLAY toggles it.'],
  ['LOOP / SONG', 'Shown when stopped: the play mode.\n\nLOOP = every track repeats its current pattern\nSONG = plays the arrangement from the SONG page.\n\nSwitch with hold SAVE + white key 13.\nWhile playing it shows bar.beat instead, e.g. 3.2 = bar 3, beat 2.'],
  ['Four small squares', 'The four beats of a bar. While playing, the lit one is the current beat; beat 1 is red.'],
  ['Number box, top right', 'Which pattern (1–8, each track has 8) the current track is playing, in the track\'s colour; dim when stopped. Blinking yellow means you picked the next pattern and it switches at the end of the bar. Change pattern: hold SAVE + white key 1–8.'],
  ['Battery', 'Battery level. Fixed at 85% on this web version.'],
  ['Red REC and dot', 'Recording (dot steady) or armed (dot blinking).']
 ],
 TRACKS: [
  ['Coloured numbers 1–5 on the left', 'The five tracks:\n1–4 synths\n5 drums.\n\nThe bright one is the selected track (turn ALGORITHM to change); knobs and keys act on it.'],
  ['White name + coloured word', 'The white text is the track\'s sound name; the dim word after it is its sound engine (DIGITAL, DRUMS…). It is left out when the name is long.'],
  ['Row of 16 small cells', 'The 16 steps of the track\'s pattern. A coloured cell has a note; while playing, the white line under it shows the current step.'],
  ['Short bar on the right', 'The track\'s volume (LEVEL). Empty and MUTE when muted\nSOLO when soloed; red REC when this track is recording.']
 ],
 HEAD: [
  ['■ / ▶ top left', 'Stopped / playing. A red dot beside it = recording or armed.'],
  ['Number', 'Tempo (BPM).'],
  ['OCT ±n', 'How many octaves the keys are shifted (OCT−, OCT+); hidden at 0.'],
  ['Number in a coloured box', 'The selected track (1–5). Change track: turn ALGORITHM.'],
  ['Battery', 'Battery level (fixed at 85% on the web).'],
  ['Text across the top line', 'A short message, e.g. saved or pattern changed; red text is a warning.']
 ],
 FOOT: [
  ['Row of thin lines near the bottom', 'The 16 steps of this track\'s pattern: a coloured line = a note on that step; the white dot under it is the step playing.'],
  ['Bottom line', 'Left, white: the sound engine (e.g. ANALOG)\nMiddle, yellow: the sound name\nRight, grey: this page\'s name and number (e.g. LFO 1/3).\n\nHow to change:\n(1) The engine comes with the sound; there is no separate engine knob, so pick a sound made with another engine and the engine changes with it.\n(2) Change sound: turn PRESETS (SOUNDS pops up), or tap EDIT up to its last page, SOUNDS, and pick with the white keys; SELECT changes category / page.\n(3) Change page: turn SELECT for previous / next, or tap the same function button again (on an LFO page, tap LFO).\n(4) Start from a plain sound: SAVE > TOOLS, INIT (turn twice to confirm).']
 ],
 GRAPH: {
  5: ['Envelope curve', 'ATK, DEC, SUS and REL drawn as volume over time: up (attack), down to the sustain level, then to 0 after release.'],
  10: ['LFO wave', 'The LFO\'s shape (sine, triangle, saw, square, random): how it wobbles what it controls.'],
  7: ['Four bars', 'The four knob values drawn as bars; higher sends more.'],
  15: ['Arp preview', 'Which notes the held chord turns into with the current settings: one cell per step, higher blocks are higher notes.'],
  24: ['16 slicer cells', 'One bar in 16 cells: solid = sound passes, empty = cut, hatched = STUT repeat; the white line under is the cell playing.'],
  big: ['Big text in the middle', 'The four fields above shown again, larger: top left KNOB 1, top right KNOB 2, bottom left KNOB 3, bottom right KNOB 4. Same meaning as above. Centred when there is only one field.']
 } ,
 LAYER: [
  ['Big title and small text', 'The name of this layer (or page), e.g. STEPS, MIX; the small text is a hint or the current state. LOCK at top right = this layer is locked (press HOME while holding to lock / unlock).'],
  ['16 tiles', 'One per white key: top left is white key 1, counting right and down to white key 16 at bottom right. Each tile says what that key does; lit = selected or on, white frame = playing.\n\nHover a tile (or a key on the keyboard) to see what that key does in this layer.']
 ],
 PUNCH: [
  ['Big title and small text', 'The PUNCH performance-effect layer, with a hint.'],
  ['Keyboard picture', 'The keyboard in four rows: long bars are white keys, small boxes above are black keys, each labelled with its effect. The key you hold turns white; the effect only works while held.']
 ],
 GRID: [
  ['DRUMS and the name on the right', 'Left: the page\nRight: the selected drum sound (pick with a black key or KNOB 1).'],
  ['16×16 grid', 'Each row is a drum sound (16 of them), each column a step (16 steps). A lit cell = that step plays. The selected row is in the track colour, its shade is the velocity, small notches are ratchets; the white frame is the selected step, the white line on top is the playhead.']
 ],
 NOTES: [
  ['Page name and number, top right', 'The page name (NOTES); the coloured box at top right is the current track.'],
  ['Note names on the left', 'Marks each C (e.g. C4, C5); the white one is the selected note.'],
  ['Piano roll', 'Left to right is time (steps), bottom to top is pitch. Blocks are notes; longer sounds longer. Outline = GHOST, faint = SOFT, white top edge = accent, small line on the right = slide, white frame = selected note. The green line is the playhead; the brighter column is the step being written.']
 ],
 SONG: [
  ['Title and status', 'The SONG page. The small text beside it:\n2/3 = page 2 of the SAVE pages (tap SAVE again for PROJECT)\nLOOP / SONG / SONG REC = the play mode (SONG REC = recording the song)\nALL / THIS TRACK = whether switching pattern switches every track or only this one (hold SAVE + white key 15).'],
  ['Line number', 'Each row is one line of the song; up to 5 are shown at once. The number is the line; the brighter row with a white bar on the left is the selected line (KNOB 1).'],
  ['Pattern box', 'The number is the pattern this track plays in this line (KNOB 2). A grey box means that pattern is still empty.'],
  ['BARS', 'How many bars this line plays (KNOB 3).'],
  ['MIX and OFF', 'MIX = other tracks play a different pattern from this track in this line\nRed OFF = this track is muted in this line.\n\nThe line playing now has a white line under it.'],
  ['EMPTY: SAVE + 14, PLAY', 'The song is empty. To record one: hold SAVE + white key 14 (SONG REC), press PLAY, then switch patterns with SAVE + white keys 1–8 as it plays; each switch becomes a line. SAVE + 14 again to finish.']
 ],
 REC: [
  ['Instructions in the middle', 'Do what it says:\nPLAY A NOTE = recording starts on your first note\nPRESS PLAY = PLAY counts four beats first\nPLAY FREELY = play freely.\n\nDuring COUNT-IN the big number counts down.\nFREE TAKE shows the seconds recorded and the bars and BPM it will become.'],
  ['Track list', 'The five tracks; the one in the red frame is the track being recorded.']
 ],
 MENU: [
  ['MENU and the text on the right', 'The settings menu; on the right, the current section and its number (e.g. SCREEN 1/5).'],
  ['Section tabs', 'Five sections: SCREEN, LIGHTS, AUDIO, SEQ (sequencer), SYSTEM. The lit one is current; turn SELECT to switch, press HOME to close.']
 ],
 KITP: [
  ['Kit name and GRID / KIT / SOUND', 'Left: the kit name\nRight: the drum track\'s three EDIT pages, the one with a colour mark is current (press EDIT again to change).'],
  ['16 pads', 'The kit\'s 16 sounds, lit when hit; white frame = selected sound (SOUND page), red dot = that sound is muted.']
 ],
 VIS: [
  ['Whole screen', 'The visualizer, moving with the music. Turn SELECT to change style; press HOME or any page button to go back.']
 ]

};
return { PAGE, F, E, G, PARTS };
})();
