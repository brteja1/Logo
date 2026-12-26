# Prompt without completion

NPC-001 maps to removal of the prompt installAssistance call and its suggestion/hint markup and references. Keep editor installAssistance unchanged. Add a direct keydown handler for Enter, guarded by defaultPrevented, isComposing/keyCode 229 and readOnly; prevent default and call submit only without Shift. Keep history key handling with the same guards. Native textarea handles Shift+Enter and Tab focus. Existing submit guards busy/runner and retains all session dispatch. No new state model, dependency or mathematical claim is introduced.
