# Viewport wrap mapping

Requirements: VWP-001–004. Catalog: urn:csabs:concept/TransitionSystem.
The CLI snapshot is in ../formal-reasoning/logo/viewport-wrap/catalog.json.
The command was `python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py get TransitionSystem --sections operations`.
The state carrier contains coordinates, heading, pen, visibility, wrap and line events.
Equality compares fields and ordered events. Commands define transitions.
No catalog theorem, floating-point proof or historical compatibility proof is claimed.
setWrap changes the mode and normalizes outside coordinates. moveTo splits crossings.
The off mode retains endpoints. The browser retains line events and clips presentation.
