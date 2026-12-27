# AIM-313 source comments

COM-001: In the supported source form, an exclamation point at the start
of a line or after whitespace opens a comment. Ignore text through the
next exclamation point or the end of that physical line. Resume the
instruction after a closing exclamation point. Comment text supplies no
tokens and has no effect on bracket balance or line numbers. AIM-313
section 3.9 gives the delimiter and end-of-line rules. This increment
leaves delimiters within words and numbered rows that contain only a
comment outside the claimed historical coverage.

COM-002: Apply COM-001 to program and prompt source, source evaluated by
RUN and PAUSE, and generated procedure instructions. Keep the original
browser draft, saved file and prompt history. Active procedure output and
runtime editing use the compiled instruction text. Keep the existing
program, input and result rules for READ and other sources of Logo data.

COM-003: Check comments on their own line, paired and trailing comments,
comments that contain brackets and invalid text, and retained diagnostics
and procedure behavior. Check the browser prompt and platform acceptance
under the existing requirements.

This increment adds a supported part of LNG-001 and retains VAL-005,
SES-001–006, GEN-001–003 and PED-001–003. Existing SCOPE and platform
requirements apply.
