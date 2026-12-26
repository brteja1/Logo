# Names and scope

Keep globals on session state. Each call owns its input/local map. Use an unassigned sentinel for LOCAL. Search maps from newest call to oldest, then globals. THING and colon share lookup. Reset replaces session state.
