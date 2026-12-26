# Console input checks

The full suite passed 90 tests on Linux with Node.js 22.22.1. Build passed.
The Chromium test checked the prompt marker, nested data, TYPEIN,
a blank REQUEST, Stop, and a new command after Stop. The first test run
expected termination one generator step early. The corrected test passed.
