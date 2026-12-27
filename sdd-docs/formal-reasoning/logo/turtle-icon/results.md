# Turtle icon checks and review

- ART-001. The generated pixel-art image shows an upward-facing turtle
  with a triangular shell. The final PNG has 24 by 24 pixels and a
  transparent background. The README displays it at 72 by 72 pixels.
- ART-002. The README image has alternative text and points to the
  same PNG as the webpage. The static build copies the PNG byte for byte.
  The Chrome test decodes it from a relative URL, checks the tab icon
  reference, and finds the text heading.
- ART-003. All 112 Node tests pass with `npm test`. The static build
  passes with `npm run build`. The [Chrome result](browser-results.json)
  shows the seven tested window sizes and the existing site checks.
  The source changes are limited to the heading, asset copy, and tests.

The checks ran on Linux 7.0.0-56-generic, x86_64, with Node 22.22.1,
npm 9.2.0, and Chrome 159.0.8154.112. The sandbox initially denied
loopback access. The test passed with local loopback access.

The implementing agent reviewed the image and the integration.
The review covers the source README and the locally built site.
Windows and the published GitHub pages were outside this test run.
The language review checked terminology and sentence structure.
It did not check the full ASD-STE100 dictionary.
