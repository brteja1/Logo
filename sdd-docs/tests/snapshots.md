# Snapshot tests

The tests in tests/logo.test.js cover independent composition, origin
retention, clipping, movement modes, list values, and input errors.
The loopback browser test also checks pixels at the removed originals,
the removed copy, and the retained copy.

Linux Node 22.22.1 passed 84 tests and the production build. Linux
Chromium 159.0.8154.112 passed the loopback check. See the logs in
formal-reasoning/logo/snapshots. Windows acceptance remains open.
