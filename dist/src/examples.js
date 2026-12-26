export const examples = [
  {
    "name": "Square",
    "description": "Movement and a four-step REPEAT loop.",
    "source": "CS\nREPEAT 4 [FD 80 RT 90]\n"
  },
  {
    "name": "Procedure inputs",
    "description": "A procedure uses an input to draw three different squares.",
    "source": "TO SQUARE :SIZE\nREPEAT 4 [FD :SIZE RT 90]\nEND\nCS\nSQUARE 40\nSQUARE 80\nSQUARE 120\n"
  },
  {
    "name": "Nested loops",
    "description": "Nested REPEAT loops draw six rotated squares.",
    "source": "CS\nREPEAT 6 [REPEAT 4 [FD 70 RT 90] RT 60]\n"
  },
  {
    "name": "Pen and HOME",
    "description": "Pen-up moves leave gaps. HOME returns to the center.",
    "source": "CS\nPU SETXY -120 0 SETHEADING 90 PD\nREPEAT 6 [FD 20 PU FD 20 PD]\nPU HOME PD\nFD 60 RT 90 FD 60\nPU HOME\n"
  },
  {
    "name": "Position and visibility",
    "description": "Absolute positions, heading, and a hidden turtle that still draws.",
    "source": "CS HT\nPU SETXY -60 -60 PD\nSETXY 60 -60 SETXY 60 60 SETXY -60 60 SETXY -60 -60\nPU HOME SETHEADING 45 ST\n"
  },
  {
    "name": "Christmas tree",
    "description": "Procedures, inputs, loops, ornaments, a star, and gifts.",
    "source": "TO TIER :LEFT :RIGHT :TOP :BASE\nPU SETXY 0 :TOP PD\nSETXY :LEFT :BASE\nSETXY :RIGHT :BASE\nSETXY 0 :TOP\nPU\nEND\n\nTO ORNAMENT :X :Y\nPU SETXY :X :Y SETHEADING 45 PD\nREPEAT 4 [FD 9 RT 90]\nPU\nEND\n\nTO PRESENT :X :Y :SIZE\nPU SETXY :X :Y SETHEADING 0 PD\nREPEAT 4 [FD :SIZE RT 90]\nPU\nEND\n\nCS PU\nTIER -55 55 140 50\nTIER -85 85 95 -20\nTIER -120 120 40 -100\n\nSETXY -15 -100 PD\nSETXY -15 -150 SETXY 15 -150\nSETXY 15 -100 PU\n\nSETXY -14 162 SETHEADING 90 PD\nREPEAT 5 [FD 28 RT 144]\nPU\n\nORNAMENT -18 78\nORNAMENT 20 58\nORNAMENT -36 0\nORNAMENT 30 -6\nORNAMENT -64 -70\nORNAMENT 2 -58\nORNAMENT 64 -74\n\nPRESENT -96 -150 30\nPRESENT 65 -150 26\nSETXY -81 -150 PD SETXY -81 -120 PU\nSETXY -96 -135 PD SETXY -66 -135 PU\nSETXY 78 -150 PD SETXY 78 -124 PU\nSETXY 65 -137 PD SETXY 91 -137 PU\nHT\n"
  }
];
