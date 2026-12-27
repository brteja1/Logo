# Motion input contract check

ID `LOGO-MOTION-CONSOLIDATION-001`. The active requirements define this
implementation-only increment. The fractional SETXY requirement gate passed.

- FXY-001 and FMO-001 use the same Logo number format and inclusive range.
  Each command keeps its own number of inputs. TUR-002 applies the same
  range to the three numeric values in one list.
- FXY-002 retains the integer input rules for SETX, SETY, SETHEADING and
  REPEAT. The motion range applies to the three setters. REPEAT keeps
  its own count rules.
- The input checks finish before motion. FMO-002, FXY-002 and TUR-002–003
  define the applicable pose, drawing and boundary effects.
- FXY-003, FMO-003 and PLAT-003 require Linux and Windows checks.

The cases include `SETXY 1.5 -2.25`, `RT 22.5`, `SETT [1.5 -2.25 22.5]`,
and `SETX 3`. Each has a valid input and a specified effect. An invalid
coordinate in either position prevents SETXY motion. A start near a
viewport edge can produce different outcomes in WRAP and NOWRAP. These
cases provide examples for each input form and boundary mode.
