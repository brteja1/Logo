# Console input implementation

REQUEST and TYPEIN yield a tagged input request. The browser enables
the input prompt and resumes the same generator with the entered text.
The interpreter parses that text as data. Stop closes the continuation.
Reset clears the pending mode with the other session state.
