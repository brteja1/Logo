# Source comment consistency review

AIM-313 section 3.9, PDF page 9, specifies comments enclosed by
exclamation points or ending at the end of the line. The source register
in logo.md identifies the December 1974 manual. See the source page hash.

Reviewed the new requirement file against the complete current project
requirements. COM-001 restricts the opening delimiter to a token boundary
with whitespace or the start of a line. This leaves interactions with
word punctuation and numbered comment-only rows open. The browser can
ignore a whole physical line without changing the next diagnostic line.
For example, an ignored opening bracket cannot keep a later END inside a
list. A paired comment allows the rest of the line to continue.

COM-002 keeps source parsing separate from stored source and data.
A prompt history entry and a saved draft can keep all characters while a
procedure runs only the instruction tokens. A compiled procedure can
still supply its numbered instructions for PRINTOUT and EDIT. The
current READ exclusion applies. REQUEST and TYPEIN still read Logo data
under INP-001, so this change does not define a new data parser.

COM-003 has finite checks through the compiler, runtime and browser.
The existing Linux and Windows acceptance obligations also apply.

This is a source and clause review. It establishes no exhaustive proof
or platform acceptance.
