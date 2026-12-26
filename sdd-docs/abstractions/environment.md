# Environment transition model

The catalog lookup used scripts/catalog.py get TransitionSystem --sections operations.
The result is in ../formal-reasoning/logo/environment/catalog.json.
ENV-001 observes the clocks and call stack. ENV-002 transitions from
running to waiting, then to running or stopped. ENV-003 transitions to
the console with an empty workspace. The mapping supplies a structure
for review.
