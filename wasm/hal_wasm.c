/* SPDX-License-Identifier: GPL-3.0-only
 * SLOOP 3 in the browser: host/hal.c (the PC twin's FM-1) adapted to WebAssembly. The firmware (fw/main.c, unchanged)
 * runs in simulated time; adv() hands control back to the page (js_yield, made resumable by Asyncify) whenever the
 * page's time budget is used up. Derived from isod89/sloop3-fm1 host/hal.c (GPL-3.0). */
#include <stdint.h>
#include <stddef.h>
#include <string.h>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include "../sloop3-fm1/host/twin.h"
#include "../sloop3-fm1/hal/fm1/board.h"
#include "../sloop3-fm1/hal/fm1/audio.h"
#include "../sloop3-fm1/hal/fm1/cpu1.h"
#include "../sloop3-fm1/hal/fm1/adc.h"
#include "../sloop3-fm1/hal/fm1/panel.h"
#include "../sloop3-fm1/hal/fm1/flash.h"
#include "../sloop3-fm1/hal/fm1/usb.h"
#include "../sloop3-fm1/hal/fm1/uart.h"
#include "../sloop3-fm1/hal/fm1/irq.h"
#include "../sloop3-fm1/hal/fm1/sys.h"

#define WX(n) __attribute__((export_name(#n)))
__attribute__((import_module("env"), import_name("js_yield"))) void js_yield(void);
__attribute__((import_module("env"), import_name("js_log"))) void js_log(const char *s, int n);
__attribute__((import_module("env"), import_name("js_end"))) void js_end(int code);

/* ---- time */
uint64_t tw_ns;
static uint64_t yield_at;
WX(w_budget) void w_budget(uint32_t us) { yield_at = tw_ns + (uint64_t)us * 1000u; }
WX(w_time_us) double w_time_us(void) { return (double)tw_ns / 1000.0; }
static uint32_t lsb_mhz = 60;
static void adv(uint32_t ns) { tw_ns += ns; if (tw_ns >= yield_at) js_yield(); }
void tw_draw_cost(void) { }
void time_init(uint32_t m) { lsb_mhz = m; }
uint32_t time_ticks(void) { adv(50); return (uint32_t)(tw_ns * lsb_mhz / 1000u); }
uint32_t time_mhz(void) { return lsb_mhz; }
void time_wait_us(uint32_t us) { adv(us * 1000u); }
void tw_denormals(void) { }
void twin_tick(void) { }
void twin_end(int code) { js_end(code); for (;;) js_yield(); }
void twin_fail_hook(void) { }

/* ---- the flash: 1 MB; the window is the flash itself (no cipher here) */
uint8_t tw_flash[TW_FLASH] __attribute__((aligned(16)));
uint8_t *host_win;
static int busy_kind; static uint64_t busy_until;
uint32_t w_flash_dirty;
WX(w_flash) uint8_t *w_flash(void) { return tw_flash; }
WX(w_flash_dirty) uint32_t w_flash_dirty_get(void) { uint32_t d = w_flash_dirty; w_flash_dirty = 0; return d; }
void tw_flash_init(void) { host_win = tw_flash + 0x4000; }
int tw_flash_busy_now(void) { return busy_kind && tw_ns < busy_until; }
void tw_flash_cut(void) { }
int flash_open(void) { return 0; }
uint32_t flash_jedec(void) { return 0x00EF4014u; }
int flash_busy(void)
{
    adv(2000);
    if (!busy_kind) return 0;
    if (tw_ns < busy_until) return 1;
    busy_kind = 0; return 0;
}
int flash_read(uint32_t a, void *dst, uint32_t n)
{
    if (a > TW_FLASH || n > TW_FLASH - a) return -1;
    while (flash_busy()) { }
    adv(n * 400u);
    memcpy(dst, tw_flash + a, n);
    return 0;
}
void flash_wait_idle(void) { while (flash_busy()) { } }
int flash_erase_start(uint32_t a)
{
    if ((a & 4095u) || a >= TW_FLASH || a < 0x4000u || flash_busy()) return -1;
    memset(tw_flash + a, 0xFF, 4096);
    busy_kind = 1; busy_until = tw_ns + 45000000ull; w_flash_dirty = 1;
    return 0;
}
int flash_program_start(uint32_t a, const void *src, uint32_t n)
{
    if (!n || (a & 255u) + n > 256u || a + n > TW_FLASH || a < 0x4000u || flash_busy()) return -1;
    const uint8_t *p = src;
    for (uint32_t i = 0; i < n; i++) tw_flash[a + i] &= p[i];
    busy_kind = 2; busy_until = tw_ns + 700000ull + n * 3000ull; w_flash_dirty = 1;
    return 0;
}
int flash_xip_on(void) { return !busy_kind; }
void flash_plain_from(uint32_t from) { (void)from; }
void flash_xip_forget(uint32_t off, uint32_t len) { (void)off; (void)len; }

/* ---- the screen */
uint16_t tw_lcd[240 * 240];
static uint64_t tile_until;
static uint32_t lcd_gen;
WX(w_lcd) uint16_t *w_lcd(void) { return tw_lcd; }
WX(w_lcd_gen) uint32_t w_lcd_gen(void) { return lcd_gen; }
void lcd_init(void) { memset(tw_lcd, 0, sizeof tw_lcd); lcd_gen++; }
void lcd_fill(int x, int y, int w, int h, uint16_t c)
{
    for (int j = y; j < y + h && j < 240; j++) for (int i = x; i < x + w && i < 240; i++) if (i >= 0 && j >= 0) tw_lcd[j * 240 + i] = c;
    lcd_gen++;
}
void lcd_text(int col, int row, const char *s, uint16_t fg, uint16_t bg) { (void)col; (void)row; (void)s; (void)fg; (void)bg; }
void lcd_char(int x, int y, char c, uint16_t fg, uint16_t bg, int scale) { (void)x; (void)y; (void)c; (void)fg; (void)bg; (void)scale; }
void lcd_tile_start(int x, int y, int w, int h, const void *px)
{
    const uint8_t *b = px;
    for (int j = 0; j < h; j++) for (int i = 0; i < w; i++) {
        int X = x + i, Y = y + j; const uint8_t *q = b + 2 * (j * w + i);
        if (X >= 0 && X < 240 && Y >= 0 && Y < 240) tw_lcd[Y * 240 + X] = (uint16_t)(q[0] << 8 | q[1]);
    }
    lcd_gen++;
    tile_until = tw_ns + (uint64_t)w * h * 16u * 1000u / 12u;
}
int lcd_tile_busy(void) { adv(3000); return tw_ns < tile_until; }
void keys_init(void) { }
static int boot_hold;                         /* PLAY / REC read at power-on through key_down */
int key_down(uint32_t c) { (void)c; return 0; }

/* ---- the panel */
uint32_t tw_btn, tw_keys; int tw_enc[7]; uint8_t tw_led[41];
static uint32_t btn_seen, keys_seen; static int steps;
WX(w_btn) void w_btn(uint32_t b) { tw_btn = b; }
WX(w_keys) void w_keys(uint32_t k) { tw_keys = k; }
WX(w_enc) void w_enc(int e, int d) { if (e >= 0 && e < 7) tw_enc[e] += d; }
void panel_init(void) { }
int panel_step(void) { adv(60000); return ++steps % 11 == 0; }
void panel_dark(void) { }
void panel_ticking(void) { }
void panel_tick(void) { }
void panel_glow_us(int us) { (void)us; }
uint32_t panel_keys(void) { return tw_keys; }
uint32_t panel_buttons(void) { return tw_btn; }
uint32_t panel_key_edges(uint32_t *rel) { uint32_t p = tw_keys & ~keys_seen; *rel = keys_seen & ~tw_keys; keys_seen = tw_keys; return p; }
uint32_t panel_button_edges(uint32_t *rel) { uint32_t p = tw_btn & ~btn_seen; *rel = btn_seen & ~tw_btn; btn_seen = tw_btn; return p; }
int panel_enc_take(int e) { int v = tw_enc[e]; tw_enc[e] = 0; return v; }
uint8_t tw_glow[41]; uint32_t tw_glow_offs; uint8_t tw_lvl[41];
WX(w_led) uint8_t *w_led(void) { return tw_led; }
WX(w_lvl) uint8_t *w_lvl(void) { return tw_lvl; }
WX(w_glow) uint8_t *w_glow(void) { return tw_glow; }
void panel_led(int id, int on) { if (id >= 0 && id < 41) tw_led[id] = (uint8_t)on; }
void panel_glow(int id) { if (id >= 0 && id < 41) tw_glow[id] = 1; }
void panel_glow_clear(void) { for (int i = 0; i < 41; i++) { tw_glow[i] = 0; tw_lvl[i] = 0; } }
void panel_level(int id, int lvl) { if (id < 0 || id >= 41) return; tw_lvl[id] = (uint8_t)lvl; tw_led[id] = (uint8_t)(lvl >= 4); tw_glow[id] = (uint8_t)(lvl == 1); }
void panel_glow_off(void) { tw_glow_offs++; }
int panel_map(const uint8_t btn[14], const uint8_t enc[7], const int8_t dir[7])
{
    for (int i = 0; i < 14; i++) if (btn[i] > 13) return -1;
    for (int i = 0; i < 7; i++) if (enc[i] > 6 || (dir[i] != 1 && dir[i] != -1)) return -1;
    return 0;
}
uint32_t panel_raw_buttons(void) { return tw_btn; }
int panel_raw_enc_take(int e) { return panel_enc_take(e); }

/* ---- the audio: each half into a ring the page reads (float, stereo interleaved) */
#define RING 16384u
static float ring[RING * 2]; static uint32_t ring_w;   /* frames written (the page keeps its own read count) */
WX(w_ring) float *w_ring(void) { return ring; }
WX(w_ring_w) uint32_t w_ring_w(void) { return ring_w; }
WX(w_ring_n) uint32_t w_ring_n(void) { return RING; }
static int32_t *abuf; static uint32_t ahalf; static int afill; static uint64_t next_half;
#define HALF_NS(n) ((uint64_t)(n) / 2u * 544u * 1000u / 24u)
int audio_start(int32_t *buf, uint32_t half_words) { abuf = buf; ahalf = half_words; afill = 0; next_half = tw_ns; return AUDIO_OK; }
int audio_half_free(void) { return abuf && tw_ns >= next_half; }
uint64_t tw_half_cpu_ns; uint32_t tw_half_us; int tw_quiet_half;
int32_t *audio_free_half(void) { if (tw_quiet_half) tw_quiet_half = 0; return abuf + (uint32_t)afill * ahalf; }
int audio_playing_half(void) { return afill ^ 1; }
uint32_t tw_underruns; uint64_t tw_underrun_at;
void tw_charge(uint32_t ns) { if (ns) adv(ns); }
volatile uint32_t tw_erase_at; volatile int tw_erase_r;
void tw_loop_top(void) { }
void audio_half_done(void)
{
    const int32_t *lr = abuf + (uint32_t)afill * ahalf;
    for (uint32_t i = 0; i < ahalf / 2u; i++) {
        uint32_t k = (ring_w % RING) * 2u;
        ring[k] = (float)lr[2 * i] * (1.0f / 8388608.0f); ring[k + 1] = (float)lr[2 * i + 1] * (1.0f / 8388608.0f);
        ring_w++;
    }
    afill ^= 1;
    next_half += HALF_NS(ahalf);
    if (next_half + HALF_NS(ahalf) * 4u < tw_ns) next_half = tw_ns;
}
void audio_stop(void) { abuf = 0; }
uint32_t audio_rate_milli(void) { return 44117647u; }

/* ---- the second core: its job run when waited for */
static cpu1_fn job; static uint32_t job_arg, jobs;
int cpu1_start(void) { return 0; }
int cpu1_running(void) { return 1; }
int cpu1_run(cpu1_fn fn, uint32_t arg) { job = fn; job_arg = arg; return 1; }
int cpu1_wait(uint32_t t) { (void)t; if (job) { cpu1_fn f = job; job = 0; f(job_arg); jobs++; } return 0; }
void cpu1_stop(void) { job = 0; }
void cpu0_traps_quiet(void) {}
uint32_t cpu1_jobs(void) { return jobs; }
uint32_t cpu1_misreads(void) { return 0; }
uint32_t cpu1_core_id(void) { return 1; }
void sys_download_mode(void) { twin_end(4); }
void sys_supplies_stock(void) { for (int i = 0; i < 8; i++) time_wait_us(100); }
uint32_t sys_reset_bits(void) { return 1u; }
void sys_wdt_arm(void) { }
void sys_wdt_feed(void) { }
void sys_wdt_stop(void) { }
uint32_t sys_p33_timeouts(void) { return 0; }
void irq_start(void (*fn)(void)) { (void)fn; }
uint32_t irq_ticks(void) { return (uint32_t)(tw_ns / 500000u); }
void irq_off(void) { }
void irq_on(void) { }

/* ---- USB MIDI: queues (the page may play notes in) */
#define QN 1024
static uint8_t qin[QN][4]; static uint32_t qin_r, qin_w;
WX(w_midi_in) int w_midi_in(uint32_t w) { if (qin_w - qin_r >= QN) return 0; uint8_t *p = qin[qin_w++ % QN]; p[0] = w; p[1] = w >> 8; p[2] = w >> 16; p[3] = w >> 24; return 1; }
int tw_usb_put_in(const uint8_t pk[4]) { (void)pk; return 0; }
int tw_usb_in_empty(void) { return qin_r == qin_w; }
uint32_t tw_usb_take_out(uint8_t (*out)[4], uint32_t cap) { (void)out; (void)cap; return 0; }
void usb_midi_open(void) { }
void usb_midi_poll(void) { adv(1000); }
int tw_usb_on = 0;
int usb_midi_ready(void) { return 1; }
int usb_host_live(void) { return tw_usb_on; }
void usb_midi_close(void) { }
int usb_midi_take(uint8_t pk[4]) { if (qin_r == qin_w) return 0; memcpy(pk, qin[qin_r++ % QN], 4); return 1; }
int usb_midi_put(const uint8_t pk[4]) { (void)pk; return 1; }
uint32_t usb_midi_lost(void) { return 0; }
void usb_tick(void) { }
void usb_by_tick(void) { }
void usb_audio_put(const int32_t *lr24, uint32_t frames) { (void)lr24; (void)frames; }
void usb_audio_rate(int mode) { (void)mode; }
void trs_midi_open(void) { }
int trs_midi_byte(void) { return -1; }
uint32_t trs_midi_count(void) { return 0; }
int tw_pot = 700;
WX(w_pot) void w_pot(int v) { tw_pot = v < 0 ? 0 : v > 1023 ? 1023 : v; }
void adc_init(void) { }
int32_t tw_batt = 600;
int32_t adc_read(uint32_t ch) { adv(200000); return ch == 3u ? tw_batt : tw_pot; }

/* ---- the C library's few calls on the twin's side */
FILE *stderr, *stdout;
int printf(const char *f, ...) { (void)f; return 0; }
int fprintf(FILE *o, const char *f, ...) { (void)o; js_log(f, (int)strlen(f)); return 0; }
int snprintf(char *b, size_t n, const char *f, ...) { if (n) b[0] = 0; (void)f; return 0; }
int vsnprintf(char *b, size_t n, const char *f, va_list a) { (void)a; if (n) b[0] = 0; (void)f; return 0; }
int fflush(FILE *o) { (void)o; return 0; }
int puts(const char *s) { (void)s; return 0; }
FILE *fopen(const char *p, const char *m) { (void)p; (void)m; return 0; }
size_t fread(void *p, size_t a, size_t b, FILE *f) { (void)p; (void)a; (void)b; (void)f; return 0; }
int fclose(FILE *f) { (void)f; return 0; }
char *getenv(const char *s) { (void)s; return 0; }
int atoi(const char *s) { int v = 0, g = 1; if (*s == '-') g = -1, s++; while (*s >= '0' && *s <= '9') v = v * 10 + *s++ - '0'; return v * g; }
unsigned long strtoul(const char *s, char **e, int b) { (void)b; unsigned long v = 0; while (*s >= '0' && *s <= '9') v = v * 10 + (unsigned long)(*s++ - '0'); if (e) *e = (char *)s; return v; }
static uint32_t rs = 1;
int rand(void) { rs = rs * 1103515245u + 12345u; return (int)((rs >> 16) & 0x7FFF); }
void srand(unsigned s) { rs = s; }
void exit(int c) { twin_end(c); for (;;) { } }
void abort(void) { twin_end(99); for (;;) { } }
void _exit(int c) { twin_end(c); for (;;) { } }
int abs(int v) { return v < 0 ? -v : v; }
int strcmp(const char *a, const char *b) { while (*a && *a == *b) a++, b++; return (unsigned char)*a - (unsigned char)*b; }
int clock_gettime(int c, struct timespec *t) { (void)c; t->tv_sec = (long long)(tw_ns / 1000000000u); t->tv_nsec = (long)(tw_ns % 1000000000u); return 0; }
long write(int fd, const void *b, unsigned long n) { (void)fd; js_log(b, (int)n); return (long)n; }
int backtrace(void **a, int n) { (void)a; (void)n; return 0; }
void backtrace_symbols_fd(void *const *a, int n, int fd) { (void)a; (void)n; (void)fd; }

/* ---- the start: the flash as installed (the sample bank at 0x49400), or the page's saved copy */
int app_main(uint32_t arg);
#include "bank.h"
WX(w_main) void w_main(int have_flash)
{
    if (!have_flash) { memset(tw_flash, 0xFF, TW_FLASH); memset(tw_flash, 0x00, 0x4000); }
    memcpy(tw_flash + 0x49400u, smp_bank_img, sizeof smp_bank_img);
    tw_flash_init();
    app_main(60);
}
/* Asyncify's own data: where the stack of a paused firmware is kept */
static uint8_t ay_stack[1 << 20] __attribute__((aligned(16)));
static uint32_t ay_data[2];
WX(w_ay) uint32_t *w_ay(void) { ay_data[0] = (uint32_t)(uintptr_t)ay_stack; ay_data[1] = (uint32_t)(uintptr_t)(ay_stack + sizeof ay_stack); return ay_data; }
