# AIM-313 command coverage inventory

Source: the user-supplied docs/AIM-313.pdf, visually inspected index tables on PDF pages 81–84.
This is a manual inventory, not OCR. Dots in primitive names are retained.
Page locators below refer to the supplied PDF index rows, not the command definition pages.
Subcommands occupy separate rows. Aliases share a row with their command.
The index gives HOME an output flag that conflicts with its command definition in section 13.4. The implementation follows the definition.
Other input counts, output flags, and numeric/operator rules require main-text verification before implementation.
Restricted movement/procedure support does not imply complete historical grammar or numeric compatibility.
REPEAT and BACKWARD are user-profile extensions, not additional manual coverage rows.

The index contains 195 recorded command and subcommand rows. Of these, 127 have a restricted implementation.
Pending rows include device and system operations outside the approved scope.

| ID | Command | Abbreviation | Source row | Status |
| --- | --- | --- | --- | --- |
| CMD-001 | ALSO | — | PDF 81 | Pending |
| CMD-002 | ASIZE | — | PDF 81 | Implemented in restricted profile |
| CMD-003 | BACK | BK | PDF 81 | Implemented in restricted profile |
| CMD-004 | BELL | — | PDF 81 | Pending |
| CMD-005 | BOTH | — | PDF 81 | Implemented in restricted profile |
| CMD-006 | BTOUCH | — | PDF 81 | Pending |
| CMD-007 | BURY | — | PDF 81 | Implemented in restricted profile |
| CMD-008 | BURY ALL | — | PDF 81 | Implemented in restricted profile |
| CMD-009 | BUTFIRST | BF | PDF 81 | Implemented in restricted profile |
| CMD-010 | BUTLAST | BL | PDF 81 | Implemented in restricted profile |
| CMD-011 | .CASESW | — | PDF 81 | Pending |
| CMD-012 | CLEARSCREEN | CS | PDF 81 | Implemented in restricted profile |
| CMD-013 | CLOCK | — | PDF 81 | Implemented in restricted profile |
| CMD-014 | CLOSE | — | PDF 81 | Pending |
| CMD-015 | .CLOSEF | — | PDF 81 | Pending |
| CMD-016 | CNTRL | — | PDF 81 | Pending |
| CMD-017 | CONTENTS | — | PDF 81 | Implemented in restricted profile |
| CMD-018 | CONTINUE | CO | PDF 81 | Implemented in restricted profile |
| CMD-019 | COS | — | PDF 81 | Implemented in restricted profile |
| CMD-020 | COUNT | — | PDF 81 | Implemented in restricted profile |
| CMD-021 | CRINDEX | — | PDF 81 | Pending |
| CMD-022 | .CTYI | — | PDF 81 | Pending |
| CMD-023 | .CTYO | — | PDF 81 | Pending |
| CMD-024 | CTYOWAIT | — | PDF 81 | Pending |
| CMD-025 | .DATE | — | PDF 81 | Pending |
| CMD-026 | DEBUG | — | PDF 81 | Implemented in restricted profile |
| CMD-027 | DEFINEARRAY | DEFAR | PDF 81 | Implemented in restricted profile |
| CMD-028 | DIFFERENCE | — | PDF 81 | Implemented in restricted profile |
| CMD-029 | DISPLAY | — | PDF 81 | Implemented in restricted profile |
| CMD-030 | .ECHOSW | — | PDF 81 | Pending |
| CMD-031 | EDIT | ED | PDF 81 | Implemented in restricted profile |
| CMD-032 | EDIT LINE | EDL | PDF 81 | Pending |
| CMD-033 | EDIT TITLE | EDT | PDF 81 | Pending |
| CMD-034 | EITHER | — | PDF 81 | Implemented in restricted profile |
| CMD-035 | ELSE | — | PDF 81 | Implemented in restricted profile |
| CMD-036 | EMPTYP | — | PDF 81 | Implemented in restricted profile |
| CMD-037 | END | — | PDF 81 | Implemented in restricted profile |
| CMD-038 | EQUAL | — | PDF 81 | Implemented in restricted profile |
| CMD-039 | ERASE | ER | PDF 81 | Implemented in restricted profile |
| CMD-040 | ERASE ALL | — | PDF 81 | Implemented in restricted profile |
| CMD-041 | ERASE ARRAY | — | PDF 81 | Implemented in restricted profile |
| CMD-042 | ERASE ARRAYS | — | PDF 81 | Implemented in restricted profile |
| CMD-043 | ERASE BURY | — | PDF 81 | Implemented in restricted profile |
| CMD-044 | ERASE BURY ALL | — | PDF 81 | Implemented in restricted profile |
| CMD-045 | ERASE FILE | — | PDF 81 | Pending |
| CMD-046 | ERASE LINE | ERL | PDF 81 | Implemented in restricted profile |
| CMD-047 | ERASE NAME | — | PDF 81 | Implemented in restricted profile |
| CMD-048 | ERASE NAMES | — | PDF 82 | Implemented in restricted profile |
| CMD-049 | ERASE PROCEDURES | — | PDF 82 | Implemented in restricted profile |
| CMD-050 | ERASE STEP | — | PDF 82 | Implemented in restricted profile |
| CMD-051 | ERASE STEP ALL | — | PDF 82 | Implemented in restricted profile |
| CMD-052 | ERASE TRACE | — | PDF 82 | Implemented in restricted profile |
| CMD-053 | ERASE TRACE ALL | — | PDF 82 | Implemented in restricted profile |
| CMD-054 | ERBRK | — | PDF 82 | Pending |
| CMD-055 | ERCLR | — | PDF 82 | Implemented in restricted profile |
| CMD-056 | ERLIN | — | PDF 82 | Implemented in restricted profile |
| CMD-057 | ERLOC | — | PDF 82 | Pending |
| CMD-058 | ERNAM | — | PDF 82 | Pending |
| CMD-059 | ERNUM | — | PDF 82 | Pending |
| CMD-060 | ERPRO | — | PDF 82 | Implemented in restricted profile |
| CMD-061 | ERRET | — | PDF 82 | Implemented in restricted profile |
| CMD-062 | ERSET | — | PDF 82 | Implemented in restricted profile |
| CMD-063 | ERTOK | — | PDF 82 | Pending |
| CMD-064 | .FILEP | — | PDF 82 | Pending |
| CMD-065 | .FILER | — | PDF 82 | Pending |
| CMD-066 | FIRST | F | PDF 82 | Implemented in restricted profile |
| CMD-067 | FORWARD | FD | PDF 82 | Implemented in restricted profile |
| CMD-068 | FPRINT | — | PDF 82 | Implemented in restricted profile |
| CMD-069 | FPUT | — | PDF 82 | Implemented in restricted profile |
| CMD-070 | FTOUCH | — | PDF 82 | Pending |
| CMD-071 | GET | — | PDF 82 | Implemented in restricted profile |
| CMD-072 | GO | — | PDF 82 | Implemented in restricted profile |
| CMD-073 | GOODBYE | — | PDF 82 | Implemented in restricted profile |
| CMD-074 | GREATER | — | PDF 82 | Implemented in restricted profile |
| CMD-075 | .GUN | — | PDF 82 | Pending |
| CMD-076 | HEADING | — | PDF 82 | Implemented in restricted profile |
| CMD-077 | HELLO | — | PDF 82 | Implemented in restricted profile |
| CMD-078 | HERE | — | PDF 82 | Implemented in restricted profile |
| CMD-079 | HIDETURTLE | HT | PDF 82 | Implemented in restricted profile |
| CMD-080 | HOME | — | PDF 82 | Implemented in restricted profile |
| CMD-081 | IF | — | PDF 82 | Implemented in restricted profile |
| CMD-082 | IFFALSE | IFF | PDF 82 | Implemented in restricted profile |
| CMD-083 | IFTRUE | IFT | PDF 82 | Implemented in restricted profile |
| CMD-084 | ILINE | — | PDF 82 | Pending |
| CMD-085 | INTEGER | — | PDF 82 | Implemented in restricted profile |
| CMD-086 | LAMPOFF | — | PDF 82 | Pending |
| CMD-087 | LAMPON | — | PDF 82 | Pending |
| CMD-088 | LAST | L | PDF 82 | Implemented in restricted profile |
| CMD-089 | LEFT | LT | PDF 82 | Implemented in restricted profile |
| CMD-090 | LESS | — | PDF 82 | Implemented in restricted profile |
| CMD-091 | LEVEL | — | PDF 82 | Implemented in restricted profile |
| CMD-092 | LIGHT | — | PDF 82 | Pending |
| CMD-093 | LIST | — | PDF 82 | Implemented in restricted profile |
| CMD-094 | LISTP | — | PDF 82 | Implemented in restricted profile |
| CMD-095 | LOCAL | — | PDF 82 | Implemented in restricted profile |
| CMD-096 | LOGIN | — | PDF 82 | Pending |
| CMD-097 | LPUT | — | PDF 82 | Implemented in restricted profile |
| CMD-098 | LTOUCH | — | PDF 83 | Pending |
| CMD-099 | MAIL | — | PDF 83 | Pending |
| CMD-100 | MAKE | — | PDF 83 | Implemented in restricted profile |
| CMD-101 | MCLEAR | — | PDF 83 | Pending |
| CMD-102 | MLEN | — | PDF 83 | Pending |
| CMD-103 | MUCTRL | — | PDF 83 | Pending |
| CMD-104 | MUTYO | — | PDF 83 | Pending |
| CMD-105 | NEWSNAP | — | PDF 83 | Implemented in restricted profile |
| CMD-106 | NODISPLAY | — | PDF 83 | Pending |
| CMD-107 | NOMUSIC | — | PDF 83 | Pending |
| CMD-108 | NOPLOTTER | — | PDF 83 | Pending |
| CMD-109 | NOT | — | PDF 83 | Implemented in restricted profile |
| CMD-110 | NOTE | — | PDF 83 | Pending |
| CMD-111 | NOTURTLE | — | PDF 83 | Pending |
| CMD-112 | NOWRAP | — | PDF 83 | Implemented in restricted profile |
| CMD-113 | NUMBERP | — | PDF 83 | Implemented in restricted profile |
| CMD-114 | NVOICES | — | PDF 83 | Pending |
| CMD-115 | .OPENA | — | PDF 83 | Pending |
| CMD-116 | .OPENR | — | PDF 83 | Pending |
| CMD-117 | .OPENW | — | PDF 83 | Pending |
| CMD-118 | OUTPUT | — | PDF 83 | Implemented in restricted profile |
| CMD-119 | PAUSE | — | PDF 83 | Implemented in restricted profile |
| CMD-120 | PEEK | — | PDF 83 | Pending |
| CMD-121 | PENDOWN | PD | PDF 83 | Implemented in restricted profile |
| CMD-122 | PENP | — | PDF 83 | Implemented in restricted profile |
| CMD-123 | PENUP | PU | PDF 83 | Implemented in restricted profile |
| CMD-124 | PLOTTER | — | PDF 83 | Pending |
| CMD-125 | PM | — | PDF 83 | Pending |
| CMD-126 | PRINT | PR | PDF 83 | Implemented in restricted profile |
| CMD-127 | PRINTOUT | PO | PDF 83 | Implemented in restricted profile |
| CMD-128 | PRINTOUT ALL | — | PDF 83 | Implemented in restricted profile |
| CMD-129 | PRINTOUT ARRAY | — | PDF 83 | Implemented in restricted profile |
| CMD-130 | PRINTOUT ARRAYS | — | PDF 83 | Implemented in restricted profile |
| CMD-131 | PRINTOUT FILE | — | PDF 83 | Pending |
| CMD-132 | PRINTOUT INDEX | POI | PDF 83 | Pending |
| CMD-133 | PRINTOUT LINE | POL | PDF 83 | Implemented in restricted profile |
| CMD-134 | PRINTOUT NAMES | — | PDF 83 | Implemented in restricted profile |
| CMD-135 | PRINTOUT PROCEDURES | — | PDF 83 | Implemented in restricted profile |
| CMD-136 | PRINTOUT TITLE | POT | PDF 83 | Implemented in restricted profile |
| CMD-137 | PRINTOUT TITLES | POTS | PDF 83 | Implemented in restricted profile |
| CMD-138 | PRINTOUT TREE | — | PDF 83 | Pending |
| CMD-139 | PRODUCT | — | PDF 83 | Implemented in restricted profile |
| CMD-140 | QUOTIENT | — | PDF 83 | Implemented in restricted profile |
| CMD-141 | RANDOM | — | PDF 83 | Implemented in restricted profile |
| CMD-142 | READ | — | PDF 83 | Pending |
| CMD-143 | READPTR | — | PDF 83 | Pending |
| CMD-144 | REMAINDER | — | PDF 83 | Implemented in restricted profile |
| CMD-145 | REQUEST | — | PDF 83 | Implemented in restricted profile |
| CMD-146 | RIGHT | RT | PDF 83 | Implemented in restricted profile |
| CMD-147 | RTOUCH | — | PDF 83 | Pending |
| CMD-148 | RUN | — | PDF 84 | Implemented in restricted profile |
| CMD-149 | SEND | — | PDF 84 | Pending |
| CMD-150 | SENTENCE | SE | PDF 84 | Implemented in restricted profile |
| CMD-151 | SETASIZE | — | PDF 84 | Implemented in restricted profile |
| CMD-152 | SETHEADING | — | PDF 84 | Implemented in restricted profile |
| CMD-153 | SETINDEX | SETI | PDF 84 | Pending |
| CMD-154 | SETTURTLE | SETT | PDF 84 | Implemented in restricted profile |
| CMD-155 | SETX | — | PDF 84 | Implemented in restricted profile |
| CMD-156 | SETXY | — | PDF 84 | Implemented in restricted profile |
| CMD-157 | SETY | — | PDF 84 | Implemented in restricted profile |
| CMD-158 | SHOWTURTLE | ST | PDF 84 | Implemented in restricted profile |
| CMD-159 | SIN | — | PDF 84 | Implemented in restricted profile |
| CMD-160 | SNAP | — | PDF 84 | Implemented in restricted profile |
| CMD-161 | STARTDISPLAY | — | PDF 84 | Pending |
| CMD-162 | STEP | — | PDF 84 | Implemented in restricted profile |
| CMD-163 | STEP ALL | — | PDF 84 | Implemented in restricted profile |
| CMD-164 | STOP | — | PDF 84 | Implemented in restricted profile |
| CMD-165 | STORE | — | PDF 84 | Implemented in restricted profile |
| CMD-166 | SUM | — | PDF 84 | Implemented in restricted profile |
| CMD-167 | SYSPR | — | PDF 84 | Pending |
| CMD-168 | TEST | — | PDF 84 | Implemented in restricted profile |
| CMD-169 | TEXT | — | PDF 84 | Implemented in restricted profile |
| CMD-170 | THING | — | PDF 84 | Implemented in restricted profile |
| CMD-171 | TIME | — | PDF 84 | Implemented in restricted profile |
| CMD-172 | TO | — | PDF 84 | Implemented in restricted profile |
| CMD-173 | TOOT | — | PDF 84 | Pending |
| CMD-174 | TOPLEVEL | — | PDF 84 | Implemented in restricted profile |
| CMD-175 | TRACE | — | PDF 84 | Implemented in restricted profile |
| CMD-176 | TRACE ALL | — | PDF 84 | Implemented in restricted profile |
| CMD-177 | TURTLE | — | PDF 84 | Pending |
| CMD-178 | .TYI | — | PDF 84 | Pending |
| CMD-179 | .TYO | — | PDF 84 | Pending |
| CMD-180 | TYOWAIT | — | PDF 84 | Pending |
| CMD-181 | TYPE | — | PDF 84 | Implemented in restricted profile |
| CMD-182 | TYPEIN | — | PDF 84 | Implemented in restricted profile |
| CMD-183 | USE | — | PDF 84 | Pending |
| CMD-184 | VLEN | — | PDF 84 | Pending |
| CMD-185 | VOICE | — | PDF 84 | Pending |
| CMD-186 | WAIT | — | PDF 84 | Implemented in restricted profile |
| CMD-187 | WIPE | — | PDF 84 | Implemented in restricted profile |
| CMD-188 | WIPECLEAN | WC | PDF 84 | Implemented in restricted profile |
| CMD-189 | WORD | — | PDF 84 | Implemented in restricted profile |
| CMD-190 | WORDP | — | PDF 84 | Implemented in restricted profile |
| CMD-191 | WRAP | — | PDF 84 | Implemented in restricted profile |
| CMD-192 | WRITE | — | PDF 84 | Pending |
| CMD-193 | WRITEPTR | — | PDF 84 | Pending |
| CMD-194 | XCOR | — | PDF 84 | Implemented in restricted profile |
| CMD-195 | YCOR | — | PDF 84 | Implemented in restricted profile |

Arithmetic operator spellings and special input syntax also require verification. This index inventory alone does not cover every grammar rule or special key in the manual.

Confirmed scope: keep physical devices and PDP-11 file operations excluded. Remaining language and graphics commands are required. Device and file rows stay in this historical inventory so exclusions do not erase source coverage. Exact per-row classification requires main-text review.
