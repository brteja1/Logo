# Help design

HLP-001 maps to `help.html` and `help.css`. The page gives syntax,
graphics commands and complete examples. The page has no runtime script.

HLP-002 and HLP-003 share one relative link in `index.html`. The link
uses a separate tab. The prompt activates the link after the normal
response and idle checks. The dispatch uses the existing comment mask.
It does not send HELP to the interpreter.

HLP-004 adds both files to the existing static asset list. The local and
hosted browser checks use the same project path and test the same links.
