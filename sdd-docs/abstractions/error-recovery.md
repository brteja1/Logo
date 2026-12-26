# Error recovery transition model

Reuse the debug TransitionSystem mapping. The error transition records
its source and holds the failing call. Handler termination, handler
failure and recovery lead to distinct states.
