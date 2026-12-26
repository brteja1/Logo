# Decisions and contract cases

Evidence kind: documentary review. Code was inspected before these cases were written.

DEC-001: Complete the pending USR-035 contract under its existing validated gate.
The former inline toolbar above 480 pixels violates TBC-001. Use the existing
expanded class and aria-expanded state at all widths. Keep all action handlers.
A hidden toggle at 1280 by 900 is a rejected result under TBC-001.
An initially expanded row is also rejected. A closed row that opens on a toggle,
then closes on another toggle, Escape or outside input meets these selected cases.
TBC-002 supplies the four required viewport sizes. Also check resize and short windows.

DEC-002: Repair MTH-004 without a requirement change. BOTH and EITHER require
both inputs to be Boolean words. Reject BOTH FALSE MAYBE and EITHER TRUE MAYBE
when the values are quoted. The former short-circuit conversion skips validation
of the second value. Compute both Boolean conversions before the result.
Check all four valid input pairs and invalid words, numbers and lists on either side.
Retain numeric and conditional semantics. Do not select new historical rules.

DEC-003: Update project summaries from approved MTH, CND, EDX and TBC clauses.
Preserve historical stage receipts. Do not promote stale evidence to current evidence.
The new maintenance records declare runtime, requirements, test and build inputs.
The existing store inventory is narrow. Keep this coverage limit explicit.

DEC-004: Use the existing Linux Chrome runner structure with one browser and
loopback listeners. Save before and after results. Mocked Save checks test API
integration; they do not establish actual disk writes or Windows file-picker behavior.
