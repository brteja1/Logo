# Restore Apply design

APL-001 maps #apply to Session.apply, sourceStatus and promptAssistance.hide. Keep the overlay open and report success or failure through message/failure. Session.apply compiles before committing active state. No new state model or mathematical claim is introduced. APL-002 maps the button disabled state to runner or busy in controls. Guard its handler as well. Retain all existing file/control handlers.
