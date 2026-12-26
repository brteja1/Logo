# Runtime error handler implementation

ERSET and ERCLR update the session handler. The runtime invokes that
procedure at the failing call boundary. ERLIN and ERPRO read the
recorded source. ERRET transfers control to the first instruction of
the selected numbered row. Dynamic lookup remains available during
the handler call. The dispatch guard prevents recursive handler errors.
