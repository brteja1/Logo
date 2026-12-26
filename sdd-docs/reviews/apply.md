# Apply review

Result: restored Apply passes its Linux checks. Same agent wrote and reviewed the change. LOGO-APPLY-001 passed before design and runtime edits. APL explicitly replaces only the Close-only overlay header restriction.

Forward trace: APL-001 maps to #apply and Session.apply, status/completion refresh and diagnostics; browser cases show success without movement or closure and invalid draft isolation. APL-002 maps to controls and the handler guard; execution and Save lock/unlock checks pass. Reverse trace: all changed runtime statements serve these obligations. Main Run/Stop, Close, file protection and interpreter behavior are unchanged. No new state model or dependency is introduced. All nine generated assets match source bytes.

66 automated tests, build and nine focused Chrome checks pass. The old EDX Close-only checks are superseded, not current acceptance evidence. Current requirements and summaries describe the restored control. Windows, real mobile, broad accessibility, native file-picker operation and full historical coverage remain open. No independent review, compiled proof or full STE dictionary audit is claimed. No commit or push requested.
