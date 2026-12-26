# Trace design

Store separate trace and step flags in procedure records. Report input
and output at the call boundary. Use the source row of each direct
procedure instruction to detect the first instruction on a line.
Reuse the browser prompt to release a stepped line.
