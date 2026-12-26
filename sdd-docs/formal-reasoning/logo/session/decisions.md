# Decisions and evidence routes

DEC-001–004 are recorded before code in ../../../architecture/session.md. ARG-001–002 and LQ-001 are in consistency.md and catalog-lookup-log.md. All twelve SES requirements map to the design table. Tests will report finite implementation evidence separately.

The first gate validation attempt rejected catalog evidence files omitted from the receipt: `only consistency evidence may change before validation`. The receipt was corrected to list those evidence files. No design or runtime file had changed. Validation and check then passed. The evidence files are frozen gate inputs; later evidence is separate.
