/* SPDX-License-Identifier: GPL-3.0-only
 * FM-1 影片配樂工作室：在背景執行緒裡跑一台 SLOOP 3 韌體（fw.wasm），把 MIDI 訊息依時間送進它的 USB MIDI 入口，
 * 收下它產生的聲音。韌體跑在模擬時間上，所以可以比即時快很多倍地算完一整首。
 * The scoring studio's renderer: one SLOOP 3 firmware (fw.wasm) in a worker, fed timed MIDI through its USB MIDI
 * input; the firmware runs in simulated time, so a whole piece renders many times faster than real time.
 *
 * in:  {id, bytes, flash?, ev: Float64Array [sec, status, d1, d2]* (sorted; sec < 0 = set-up before the start),
 *       len (sec), play (press PLAY at 0)}
 * out: {id, prog: 0..1} … then {id, L: Float32Array, R: Float32Array, rate} */
const RATE = 44117.647;            /* the FM-1's audio rate (hal: audio_rate_milli) */
const PLAY = 12;                   /* the PLAY button's bit (index.html BN) */
onmessage = async e => {
  const { id, bytes, flash, ev, len, play } = e.data;
  try {
    let ex, DATA, ay = 0, started = false, haveFlash = 0;
    const env = {
      js_yield() { if (ay === 2) { ex.asyncify_stop_rewind(); ay = 0; return } ex.asyncify_start_unwind(DATA); ay = 1 },
      js_log() {}, js_end() {}
    };
    const { instance } = await WebAssembly.instantiate(bytes, { env });
    ex = instance.exports; DATA = ex.w_ay();
    if (flash && flash.length === 1 << 20) { new Uint8Array(ex.memory.buffer, ex.w_flash(), 1 << 20).set(flash); haveFlash = 1 }
    ex.w_btn(0); ex.w_keys(0); ex.w_pot(700);
    const run = us => {
      ex.w_budget(us);
      if (!started) { started = true; ex.w_main(haveFlash) } else { ex.asyncify_start_rewind(DATA); ay = 2; ex.w_main(haveFlash) }
      if (ay === 1) { ex.asyncify_stop_unwind(); ay = 0 }
    };
    const now = () => ex.w_time_us() / 1e6;
    const N = ex.w_ring_n(), total = Math.ceil(len * RATE);
    const L = new Float32Array(total), R = new Float32Array(total);
    let rd = 0, cap = false, got = 0;
    const drain = () => {
      const w = ex.w_ring_w();
      if (!cap) { rd = w; return }
      const ring = new Float32Array(ex.memory.buffer, ex.w_ring(), N * 2);
      if (w - rd > N) rd = w - N;
      for (; rd < w && got < total; rd++, got++) { const p = (rd % N) * 2; L[got] = ring[p]; R[got] = ring[p + 1] }
      rd = w;
    };
    const until = t => { while (now() < t) { run(Math.max(200, Math.min(100000, (t - now()) * 1e6))); drain() } };
    const send = (st, a, b) => {
      const w = (st >> 4 & 15) | st << 8 | a << 16 | b << 24;
      for (let k = 0; k < 200 && !ex.w_midi_in(w); k++) { run(1000); drain() }   /* (its queue full: let it read some) */
    };
    until(4);                                       /* the start-up screen, the last project back */
    let i = 0;
    for (; i < ev.length && ev[i] < 0; i += 4) send(ev[i + 1], ev[i + 2], ev[i + 3]);
    until(now() + 0.4);                             /* (the sounds chosen: settled) */
    if (play) { ex.w_btn(1 << PLAY); run(1000); }
    const t0 = now(); drain(); cap = true;
    if (play) { until(t0 + 0.12); ex.w_btn(0) }
    let lastP = 0;
    while (got < total) {
      const te = i < ev.length ? ev[i] : Infinity;
      const t = Math.min(te, got / RATE + 0.1, len + 0.05);
      until(t0 + t);
      while (i < ev.length && ev[i] <= now() - t0 + 1e-5) {   /* (1e-5: the clock's rounding) */
        send(ev[i + 1], ev[i + 2], ev[i + 3]); i += 4 }
      if (now() - t0 > len + 1) break;
      const p = got / total; if (p - lastP > 0.02) { lastP = p; postMessage({ id, prog: p }) }
    }
    postMessage({ id, L, R, rate: RATE }, [L.buffer, R.buffer]);
  } catch (err) { postMessage({ id, err: String(err && err.message || err) }) }
};
