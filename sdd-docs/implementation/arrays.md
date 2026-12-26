# Array implementation

The parser accepts the default rank one forms and grouped forms.
Execution keeps the registry per interpreter state. GET reads one
validated offset and STORE updates it after value validation. ASIZE
copies dimensions. Numeric scientific output uses a valid Logo exponent
without a trailing period. Browser Reset replaces the interpreter state.
