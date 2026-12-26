# Environment implementation

The interpreter reports local date, local time, monotonic ticks and
call depth. The browser schedules WAIT with a timer. Stop and Reset
clear that timer. Workspace restart shares the SETASIZE transition.
