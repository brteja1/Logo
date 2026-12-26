# Error pause checks

The Linux suite passed 96 tests and the build passed. Chromium imported
examples/debug-pause.logo, reported the missing value, printed 42 from
the paused call, and resumed at the next line. A second call confirmed
that the example turned DEBUG off.
