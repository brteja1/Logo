# UI fit plan

1. Copy the existing focused browser harness into this increment. Add contract checks for prompt height/scroll, short and narrow viewports, long content, completion, editor width and state across resize. Run it on the old build and retain failures.
2. Update index.html, style.css and src/app.js according to architecture/ui-fit.md. Do not change language or session transitions.
3. Run npm test, npm run build and the focused browser harness on the new build. Inspect screenshots. Review source and generated assets, then record results and input hashes in the SDD database.

Input gate: LOGO-UI-FIT-001 validated. Contract cases and limits: formal-reasoning/logo/ui-fit/consistency.md. User requirements: USR-027 and UIF-001–004. Assumptions: none. Optional observability: off. No commit or push requested. Windows, real mobile input, broad accessibility and complete historical core remain open. Next: implementation after baseline reproduction.
