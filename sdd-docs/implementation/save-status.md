# Save status implementation

SAV-001 maps native write/close to confirmSaved and a source-associated notice in #save-status inside .identity. sourceStatus shows notices only for the current draft; Load/Reset clear them. SAV-002 removes #retained and its handler. Fallback keeps filename selection, initiates the exact-source blob download and returns false without saved-baseline mutation. protect therefore retains source instead of permitting destructive replacement. Existing Apply, interpreter and source transaction locks remain. Design and plan preceded code under the validated gate.

Evidence: ../formal-reasoning/logo/save-status/README.md. Windows, real mobile, native picker, broad accessibility and historical completeness remain open. No commit or push requested.
