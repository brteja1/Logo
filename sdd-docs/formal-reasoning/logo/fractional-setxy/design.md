# Fractional SETXY design and plan

Validate FXY-001–003 before design and implementation. Use the
AIM-313 section 13.4 input rule for SETXY.

- FXY-001. Use the existing Logo number parser for literal checks
  and for the two evaluated inputs. Remove SETXY from the integer
  command set. Check both values before movement. Use the existing
  inclusive setter range.
- FXY-002. Pass the parsed coordinates to the existing setter path.
  The movement function controls drawing and viewport behavior.
  TUR-003 retains its numerical tolerance for an edge endpoint.
  The setter path retains heading, pen state and visibility.
- FXY-003. Test direct and computed inputs, range and type errors,
  integer behavior, and fractional movement in each viewport mode.
  Run the test suite, build and prompt smoke test. Record Linux and
  Windows results separately.

The mapping uses the finite host coordinate domain and the state
successor model described in the contract review. These catalog
mappings support review of the input and state changes.
