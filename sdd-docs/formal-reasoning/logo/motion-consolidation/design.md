# Motion input design and mapping

| ID | Requirements | Implementation mapping | Check |
| --- | --- | --- | --- |
| MOT-1 | FXY-001–002, FMO-001 | Use one integer predicate for compile and execution. Use one path to parse and check scalar motion inputs. For integer setters, use the values from the integer check. | Compare literals, evaluated values, limits and diagnostics. |
| MOT-2 | TUR-002 | Keep the pose list check and its diagnostics. Apply the same range predicate to each value. | Compare valid and invalid lists and the order of checks. |
| MOT-3 | FXY-002–003, FMO-002–003, TUR-003, PLAT-002–003 | Keep the existing motion code after the input checks. | Compare state, yields and events. Run the test suite, build and browser checks. |

Check all scalar input types before the range. This preserves the existing
diagnostic when one SETXY input is outside the range and the other has an
invalid type. Use the first input in the relative-motion branch.

| Catalog ID | Local interpretation | Limit |
| --- | --- | --- |
| `urn:csabs:concept/Binary64` | Each parsed numeric value uses the JavaScript number carrier. The range check compares that value with the two inclusive integer limits. | No new arithmetic operation or rounding rule. |
| `urn:csabs:concept/TransitionSystem` | Compare the turtle state, ordered drawing events, yields and diagnostic at each selected command. For equality, keep signed zero distinct where it occurs. | The comparison uses a finite set of executions. |

The catalog check passed for 310 concepts and 3058 nodes. The retrieval
commands were `catalog.py get Binary64 --view full` and
`catalog.py get TransitionSystem --view full`. See the recorded hashes.
