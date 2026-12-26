# Trace implementation

Procedure records store trace and step selections. The interpreter
reports inputs and outputs at procedure calls. Step uses the existing
input suspension before each direct procedure source line. GO clears
the last stepped line so a repeated target can wait again.
