# Command focus appearance checks

The automated suite passes 52 tests. The static build passes. Linux Chrome passes 152 checks. Three new checks cover the focused command outline, border and shadow; enabled caret styling; and retained outlines on other controls. The earlier 149 pane checks remain, including actual command editing, Enter execution and keyboard actions. No new unit test mirrors the CSS rule.

Read ../formal-reasoning/logo/prompt-focus/evidence/browser-results.json for exact checks. The browser style check confirms an enabled caret color and editable focus. It does not measure the caret blink timing. Windows, real mobile and broad accessibility acceptance remain open.

The first browser run passed 150 checks and failed two focus-state checks. The headless page did not expose the required active focus state. The final run enables page focus emulation and uses keyboard navigation before the control-outline check. It passes all 152 checks. The failed results are retained.
