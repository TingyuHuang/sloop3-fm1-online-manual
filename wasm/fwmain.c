#include <stdint.h>
extern uint64_t tw_ns;
static uint64_t tw_ns_now(void);
#include "../sloop3-fm1/fw/main.c"
static uint64_t tw_ns_now(void) { return tw_ns; }
