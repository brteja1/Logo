# Fractional relative motion implementation

The compiler checks numeric literals for FORWARD, BACK, RIGHT and LEFT.
Execution converts evaluated inputs with the existing numeric parser and
checks the retained range before it applies motion. Relative turns reduce
the resulting heading modulo 360. Relative walks use the existing
viewport, pen and drawing functions.
