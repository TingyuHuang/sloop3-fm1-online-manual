#include <stdint.h>
extern uint64_t tw_ns;
static uint64_t tw_ns_now(void);
#include "../sloop3-fm1/fw/main.c"
static uint64_t tw_ns_now(void) { return tw_ns; }
/* (online) what the screen shows now, for the page's help: "page\tpage_name\ttitle\ttrack\tengine\tsound\tlabel=value\t..." */
static char w_ui_buf[512];
static char *w_put(char *p, const char *s) { while (s && *s && p < w_ui_buf + sizeof w_ui_buf - 2) *p++ = *s++; return p; }
__attribute__((export_name("w_ui"))) const char *w_ui(void)
{
    const ui_view *v = &V; char *p = w_ui_buf; char n[8];
    *put_u(n, v->page) = 0; p = w_put(p, n); *p++ = '\t';
    p = w_put(p, v->page_name); *p++ = '\t'; p = w_put(p, v->title); *p++ = '\t';
    *put_u(n, v->trk) = 0; p = w_put(p, n); *p++ = '\t';
    p = w_put(p, v->trk < UI_NTRK ? v->kind[v->trk] : 0); *p++ = '\t';
    p = w_put(p, v->trk < UI_NTRK ? v->sound[v->trk] : 0);
    for (int i = 0; i < 4; i++) { *p++ = '\t'; p = w_put(p, v->knob[i].label); *p++ = '='; p = w_put(p, v->knob[i].value); }
    *p = 0; return w_ui_buf;
}
/* (online) the 16 tiles (the white keys) and the 11 black ones on a layer: "style:text\t..." x27, for the keys' help */
static char w_tl_buf[27 * 16 + 64];
__attribute__((export_name("w_tiles"))) const char *w_tiles(void)
{
    const ui_view *v = &V; char *p = w_tl_buf;
    for (int i = 0; i < 27; i++) {
        const ui_tile *t = i < 16 ? &v->tile[i] : &v->btile[i - 16];
        *p++ = (char)('0' + (t->style % 10)); *p++ = ':';
        for (int k = 0; k < 10 && t->text[k]; k++) *p++ = t->text[k];
        *p++ = '\t';
    }
    for (int k = 0; k < 39 && v->sub[k]; k++) *p++ = v->sub[k];
    *p++ = '\t'; *p++ = (char)('0' + is_drum(trk)); *p++ = (char)('0' + (Q.playing ? 1 : 0)); *p++ = (char)('0' + (sb_back < 0 ? 1 : 0));
    *p = 0; return w_tl_buf;
}
