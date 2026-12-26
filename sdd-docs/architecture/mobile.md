# Responsive interface design

Gate LOGO-MOBILE-001 is validated. Requirements: MOB-001–004 and NAV-001–002.

Keep the interpreter and file transactions. Place global Run/Stop and Program controls above three view buttons. Use CSS to show one panel below 960x600, or Code and Draw together above it. Output remains a separate panel. Keep panels in the DOM to retain source, selection and scroll state. Use a shared source synchronization function for the main and modal editors. Install assistance once for each editor, with unique suggestion IDs.

Use Pointer Events and pointer capture for canvas dragging. Store translation as fractions of the canvas dimensions and scale between 0.5 and 8. Render the backing drawing and turtle with the same translated center and axis scale. Do not write to the interpreter state in navigation handlers. Use arrow keys and visible zoom/reset buttons as drag alternatives. No mathematical catalog claim is required; this is a direct browser presentation mapping.

Use the visual viewport size to constrain the main panel when a software keyboard changes the visible area. Keep source scrolling native. Use an internally scrolling touch toolbar on narrow screens. Phone keyboard and TalkBack acceptance require a real device. Theme and editor text size are session settings. They do not change program text.

Use the existing overlay for the six examples. Program > Examples opens the overlay and focuses its selection control. Retain Expand/Minimize, file protection and output limits.
