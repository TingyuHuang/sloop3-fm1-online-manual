#pragma once
#include <stddef.h>
#include <stdarg.h>
typedef struct FILE FILE; extern FILE *stderr, *stdout;
int printf(const char *, ...); int fprintf(FILE *, const char *, ...); int snprintf(char *, size_t, const char *, ...);
int vsnprintf(char *, size_t, const char *, va_list); int fflush(FILE *); int puts(const char *);
FILE *fopen(const char *, const char *); size_t fread(void *, size_t, size_t, FILE *); int fclose(FILE *);
