# Source comment review

COM-001–003 cover exclamation comments at supported token boundaries.
The automated tests cover ignored brackets, original diagnostic lines,
RUN, generated definitions, PAUSE and named EDIT. Tests also check an
exclamation point within an existing quoted word and retention of exact
draft and saved text.

The 109 automated tests and static build passed on Linux with Node
v22.22.1. The first browser run could not bind to loopback in the
sandbox. Chrome 159.0.8154.112 passed the built-site check with loopback
access. It checked comments in prompt commands, named EDIT and draft
retention, together with the fractional motion checks. Windows was
unavailable. See [the logs](../formal-reasoning/logo/comments/).

AIM-313 section 3.9 establishes the delimiter and line-end rules. Delimiters
within words and numbered comment-only rows remain outside this coverage.
The language review checked terminology and sentences in the new prose.
A full ASD-STE100 audit remains open.
