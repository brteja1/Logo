# Small shapes in Logo Help

The user asked for short examples of a rectangle, circle, star, and ellipse.
HLP-001 covers their source and explanations. HLP-004 covers build and
publication checks. Requirement gate LOGO-HELP-001 applies. Use the
existing prompt examples and run every example in a fresh browser session.

The rectangle uses pairs of perpendicular sides. The circle uses
120 short steps and turns through 360 degrees. The star connects alternate
points with a 144-degree turn. The ellipse uses SETXY with fractional
coordinates, SIN and COS in degrees, and the Berkeley Logo alias #.
See FXY-001, MTH-002 and BER-001.

The browser test uses the existing Transition System mapping for the Help
examples. The command
`python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py get TransitionSystem --view full`
returned `urn:csabs:concept/TransitionSystem`. The fresh session is the
initial state. The test observes the final status and canvas pixels after
each run.
