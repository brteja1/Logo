# Small shapes in Help

HLP-001 and HLP-004 apply. Gate LOGO-HELP-001 passed. The four new
examples use the existing drawing section and run at the prompt.
The build copies the Help page to the Pages artifact.

The Linux suite and static build passed. Linux Chrome ran all 11 Help
examples and checked for changes to the canvas. The first browser attempt
could not bind to 127.0.0.1 in the sandbox. The approved loopback retry
passed. Windows acceptance remains open.

A direct interpreter check gave 4, 120, 5, and 60 line segments for the
rectangle, circle, star, and ellipse, respectively. Each path returned to
its start within 0.000001 units. The language review checked terms and
clarity. Full ASD-STE100 compliance is outside this review scope.

See the [scope](../formal-reasoning/logo/help-shapes/scope.md),
[input hashes](../formal-reasoning/logo/help-shapes/inputs.sha256),
and [task navigator](../help-shapes-navigation.html).
