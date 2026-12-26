# Visible window implementation

Supplied requirements: UIF-002 and UIF-004, with UIF-001 and UIF-003 retained. Assumed requirements: none. Gate LOGO-UI-FIT-001 is unchanged and validated.

In style.css, .surface is a viewport-sized flex column. The header and terminal now share the available height. The toolbar uses a separate first row at widths up to 620 pixels. Its buttons retain their 40-pixel targets. Identity text has a bounded region below that row. At larger widths, identity and toolbar use separate grid columns.

The terminal outer panel stays bounded. Its transcript and suggestions scroll separately. Nonempty suggestions retain an 18-pixel minimum region. Short-window rules reduce padding and bound diagnostic text. The prompt stays one line high. No runtime JavaScript, interpreter, session or file behavior changed in this repair. The matching dist/style.css is built.

The plan and reproduced failures are in ../changes/viewport-repair.md. Check outcomes are in ../tests/viewport-repair.md. Finite Linux evidence is available. Windows remains open. Next: user review. No commit or push is authorized.
