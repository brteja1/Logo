# Execution frame consolidation review

Compare the [design](../architecture/execution-frames.md) with
`src/logo.js`. Procedure invocation still checks the current frame
count before procedure lookup. Both RUN paths check the sum of that
count and the active RUN reporter count before source conversion.
The reporter still restores its depth on exit. Definition rows use
their existing path.

REPEAT checks the count before it creates a frame. A positive count
keeps the repeat frame even for an empty body. IF and IFTRUE/IFFALSE
check the selected body before allocating a frame. Each new block
has a zero program counter and a new binding map. The frame kind and
repeat count select the same dispatch behavior as before. The call,
return, and numbered row targets use the same frames as before.

The prompt checks the saved stack depth after the continuation and
blank-input checks. Its command frame still runs with the saved base.
A Logo error restores that stack and leaves the prompt active.
The limit and diagnostic match at each changed entry.

Linux verification passed. The Node suite passed 112 tests before
and after the change. The static site build passed, and its
interpreter matches the source file byte for byte. The Chrome check
ran nested IFTRUE, REPEAT, IF and command RUN. It then checked error
recovery during PAUSE, a local assignment, CO and value RUN.

The sandbox denied the first Chrome attempt's loopback bind. The
next attempt timed out because the test used bare TRUE as an input.
The corrected test uses numeric comparisons for both conditions.
The [attempt log](../formal-reasoning/logo/execution-frames/.assurance/observability/attempts.jsonl)
records each captured attempt. The last attempt for each check passed.

Windows acceptance under PLAT-001–006 remains open. These checks cover
the changed execution paths and do not establish AIM-313 conformance.
The language review covered the new prose and technical terms. It
does not establish full ASD-STE100 compliance.
