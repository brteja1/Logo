# Toolbar design and implementation order

1. TBM-001 and TBM-004. Place the Edit, execution and More actions
   buttons in the header. Edit calls the existing editor entry.
   The existing execution handler selects Run or Stop.
2. TBM-002 and TBM-003. Put the four actions in a list with a hidden
   state. The trigger reports the same state through aria-expanded.
   Use native buttons and a checkbox for keyboard access. Keep the
   same action IDs and close the list before a file or Reset action.
3. TBM-004. Build the site and run the automated and browser checks.
   Check title and control bounds at each HDR-003 size. Exercise the
   menu and the retained handlers through the displayed controls.

Step 2 uses the controls from step 1. Step 3 uses the built result
from both steps. CSS limits the list height and permits scroll when
necessary. The checkbox and bottom status use the existing render
function. No new runtime state is necessary for Logo commands.
