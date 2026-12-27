# Source comment implementation

The parser replaces comment characters with spaces and keeps physical
line endings. Bracket counting and token recognition use the masked
source. Program compilation and runtime source, including PAUSE, use
the same rule. The browser uses masked source for TO and EDIT dispatch,
and uses its offsets to select the original title line.
