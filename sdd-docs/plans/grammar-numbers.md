# Grammar and number work plan

- GRN-001. Scan quoted words as units. Keep group depth and list depth
  while scanning so group closers and list data take the correct path.
  Keep the source line and offsets for diagnostics and sign spacing.
- GRN-002–003. Reuse the numeric spelling check for parser and runtime.
  Retain signed words that exceed the numeric input limits.
- GRN-004. Store calculated floats with a numeric value and a text
  representation. Use the numeric value in arithmetic and float
  arrays. Use the text in word operations and output.
- GRN-005. Check existing examples and add focused regression tests.
  Build and check the prompt through the Linux browser. Record
  the Windows result when a Windows environment is available.
