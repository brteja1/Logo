# Snapshot contract review

Review the revised requirements against A74-018, VAL-001–005, BND-001–006,
VWP-001–004, TUR-001–004, and the retained session and file requirements.
The new reference can occur in a binding or a list. Text output rejects it.
Browser source files do not serialize bindings. Capture does not move the
turtle. Display placement can cross an edge in each mode by user decision.
Movement commands keep their existing rules at the start of the next motion.
Clear operations remove current marks. They keep captured pictures available.
CS restores the origin to the center. WC keeps it. Reset clears the session.

A witness draws A, captures it, starts a new capture, displays A, and captures
B. After display of B, WIPE A removes the original marks and the direct
placement of A. The placement of B remains. Each command has an available
input and can finish. This is a direct review by the implementation agent.
