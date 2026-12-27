# Completion coverage review

The overlay reads primitive names and aliases from the compiler registry.
It also offers workspace selectors and syntax hints. The prompt uses the
parser to select candidates for the current syntax position. It tries to
extend the common prefix before it recalls history.

See the [contract](../formal-reasoning/logo/completion-coverage/contract.md)
and [design](../formal-reasoning/logo/completion-coverage/design.md).

| Linux check | Result |
| --- | --- |
| Editor tests | All 8 passed. They check overlay vocabulary, syntax hints and prompt positions. |
| Full suite | All 114 passed with Node v22.22.1. |
| Static build | Passed. The published assistant and compiler match their source files. |
| Chrome 159.0.8154.112 | Tab completed names and selectors on both surfaces. The prompt kept focus. Tab recalled history for literal list text, and Shift+Tab restored the draft. |

An earlier browser attempt selected TITLES first in the overlay for the
prefix TITL. The final check verifies that the overlay selects TITLE first.
The [task navigator](../parser-consolidation-navigation.html) contains
all 10 completion check attempts, with context revision `v1` and the
checked requirements, design and mapping.

Windows acceptance remains open because this environment has no Windows
runtime. The language review checked the new prose and technical terms.
No full ASD-STE100 audit ran.
