# Console input design

Keep the generator continuation at the reporter. Yield an input request
with the reporter name. The browser stops scheduling work and enables
the prompt for response data. On Enter, pass the response to the next
generator step. On Stop, close the generator. Reset uses the existing
Stop path. The interpreter parses the response as a list.
