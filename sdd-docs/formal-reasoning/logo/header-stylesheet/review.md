# Header stylesheet review

The supplied screenshots are 1830 by 1100 pixels. Their differing pixels
are in the top-left header. The preferred screenshot has a gap between
the turtle and LOGO. Its title sits higher than in the Pages screenshot.

A local Chrome 159 test served the HTML from 22030ea with the stylesheet
from 313ad61. This reproduced the flush gap and lower title. It shows
that stale CSS can cause the screenshot difference. The response that
the user's browser used was not available for inspection.

The updated HTML requests `./style.css?v=2`. The build copies the same
stylesheet. The [comparison](cache-result.json) checked an unversioned
URL that served the earlier CSS and a versioned URL that served the
current CSS. In the fixed case, the gap is six CSS pixels and the
title and icon have the same vertical center. The positions match the
local file at all eight test sizes.

On Linux, all 112 Node tests and the static build passed. The
[Chrome site check](smoke-result.json) passed under `/Logo/` at the
seven required sizes. It checks the gap and alignment. Windows and
publication of the fix remain open.

The implementing agent reviewed the source and the screenshots.
The language review checked the sentences and terminology.
It did not check the full ASD-STE100 dictionary.
