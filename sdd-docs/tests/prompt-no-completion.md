# Prompt completion removal tests

66 automated tests pass; build passes. Seventeen Linux Chrome checks pass. New checks observe no suggestions or completion ARIA after typing, no Ctrl+Space completion/hints, Enter execution, exact history recall, composing Enter suppression, native Shift+Enter newline and retained editor completion. Ten retained Apply/icon checks also pass. The browser uses actual native key dispatch for Shift+Enter and application events for the other input cases. No test is removed. Native mobile IME and Windows remain unchecked.

Evidence: ../formal-reasoning/logo/prompt-no-completion/README.md. Windows and full acceptance remain open. No commit or push requested.
