#pragma once
#include <stddef.h>
char *getenv(const char *); int atoi(const char *); unsigned long strtoul(const char *, char **, int);
int rand(void); void srand(unsigned); void exit(int) __attribute__((noreturn)); void abort(void) __attribute__((noreturn)); int abs(int);
