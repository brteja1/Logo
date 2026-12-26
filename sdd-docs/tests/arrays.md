# Array checks

The two array cases in tests/logo.test.js check all ranks, cell types,
bounds, failed writes, allocation limits, and separate state instances.
The full suite passed 86 tests on Linux with Node.js 22.22.1.
The build passed. A loopback Chromium check confirmed prompt persistence
and Reset. See the logs under formal-reasoning/logo/arrays.
