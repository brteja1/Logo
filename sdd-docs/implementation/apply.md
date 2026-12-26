# Apply implementation

APL-001 maps the named #apply button to Session.apply, sourceStatus, promptAssistance.hide and message/failure in src/app.js. APL-002 maps controls and the handler guard to runner/busy. Close and main Run/Stop retain their handlers. Invalid Apply retains the draft and previous active definitions. The built HTML and app module are saved in dist. No language or file semantics change. Design and plan preceded implementation under LOGO-APPLY-001. Next: tests and review.
