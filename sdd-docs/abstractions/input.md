# Input transition model

INP-001–003 use the TransitionSystem structure. A running execution can
yield an input request. A waiting execution can accept one response or
terminate. The state includes the suspended evaluation and the prompt mode.

Reused lookup: `scripts/catalog.py get TransitionSystem --sections operations`.
See ../formal-reasoning/logo/input/catalog.json for the retrieved model.
This mapping gives a transition structure. It does not prove the runtime.
