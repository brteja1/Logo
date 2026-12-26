# Snapshot implementation plan

1. Add the drawing journal and a snapshot value for SNP-001 and SNP-004.
2. Connect placement and selective removal to the interpreter and browser for
   SNP-002 and SNP-003. Keep the existing text event interface.
3. Check snapshot references in lists and text commands for SNP-005.
4. Verify translation, independent compositions, clearing, and rejected
   inputs. Run the suite and build on Linux. Check the browser on loopback.
   Record Windows acceptance separately.
