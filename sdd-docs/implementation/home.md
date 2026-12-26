# HOME command

Contract: USR-020 and HOM-001–002. Gate LOGO-HOME-001 passed before implementation.
The manual was visually checked at AIM-313 PDF page 54, section 13.4.
Plan: verify source behavior, validate the contract, add the zero-input primitive, test state and drawing, and rebuild.
This is a retrospective work record. No new live telemetry is claimed.

HOME emits a return segment if the pen is down, then resets x, y, and heading to zero. It retains the pen and previous drawing.
The existing execution generator yields after HOME. The parser reserves the primitive name.
Three new tests check pen-down drawing without clearing, pen-up behavior, procedure/REPEAT execution, zero-input parsing, name reservation, and cancellation after HOME.
All 20 interpreter tests and the production asset test pass. The production build passes.
Browser and Windows HOME acceptance remain unrun. Full historical compatibility and full STE dictionary compliance are not claimed.
The broader request for all manual commands is separate and remains open.
