#!/usr/bin/env python3
# assets/samples.bin (the sample bank) as a C array for wasm/hal_wasm.c.   mkbank.py samples.bin out.h
import sys
b = open(sys.argv[1], 'rb').read()
with open(sys.argv[2], 'w') as f:
    f.write('static const unsigned char smp_bank_img[%d] = {' % len(b)); f.write(','.join(map(str, b))); f.write('};\n')
