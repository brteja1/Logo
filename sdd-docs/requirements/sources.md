# Source register

Access date: 2026-12-25. Web access does not establish a locally pinned source edition.

| ID | Source | Observed content and limit |
| --- | --- | --- |
| SRC-01 | https://el.media.mit.edu/logo-foundation/what_is_logo/history.html | Historical overview. useful for chronology, not a grammar or complete primitive inventory. |
| SRC-02 | https://github.com/PDP-10/its/blob/master/doc/logo.md | Historical restoration notes. distinguishes BBN, CLOGO, MIT Lisp Logo and MIT11LOGO. Later manual/version mismatch must be resolved. Secondary restoration evidence. |
| SRC-03 | Papert and Solomon, Twenty Things to Do with a Computer, AIM-248, June 1971. https://el.media.mit.edu/logo-foundation/docs/AIM-248.pdf | Original PDF access failed. No body text used for syntax claims. |
| SRC-04 | https://dspace.mit.edu/handle/1721.1/5836 | AIM-248 repository target. access failed. |
| SRC-05 | https://citejournal.org/wp-content/uploads/2022/03/v21iSeminal1.pdf | Reprint cover metadata visible. 42-page PDF reported. Body and screenshot access failed. Cover identifies authorized reprint. not a verified full-language source. |
| SRC-06 | https://github.com/PDP-10/bbn-logo | Repository listing read. links BBN reports 1889 and 2165. Report text not inspected. BBN is not automatically the selected MIT dialect. |
| SRC-07 | https://raw.githubusercontent.com/PDP-10/its/alexey/CLOGO/doc/_info_/clogo.manual | Access failed. branch/manual candidate only. |
| SRC-08 | https://raw.githubusercontent.com/PDP-10/its/master/doc/_info_/11logo.order | Access failed. candidate only. |
| SRC-09 | Goodman, LOGO Manual, 1974. https://dspace.mit.edu/entities/publication/b3a67090-ad15-42da-98f4-df0a568c559b | Search metadata only. Later edition. not substituted for the selected period. |

SRC-01 through SRC-09 do not confirm a complete language contract. At the time of this review, complete primary text was unavailable. The next required steps were source access, version identification, and locator extraction. Do not use memory of modern Logo to reconstruct missing manuals.

## External semantics reference

Existing checkout: /linuxdev/localgit/programming-language-semantics.
Origin inspected: https://github.com/brteja1/programming-language-semantics.git.
Revision inspected: 5b04c8c17fee3ec5a75de9f57575614e4de799cb. Worktree was clean at inspection.
README, AGENTS.md, installation and related project instructions were read. This project supports nine host languages, not Logo runtime semantics. Do not add Logo support or execute example programs there as part of this task.

Download attempt: curl -fL of the main-branch archive to /tmp/logo-programming-language-semantics.tar.gz failed with curl (7), connection to github.com through 127.0.0.1 refused. No new download or installation succeeded. The requested destination is outside permitted write roots. Reuse of the existing checkout is inspection only and does not satisfy the download request.

## Recalled workflow guidance

Read the mymem skill and recalled urn:mymem:node/08dc8022-9bd1-468d-a7a6-83cc0b8299f0, updated guidance on effective SDD use. It calls for project and task work plans, explicit transitions, stage outcomes, honest evidence and one project browser. Current local SDD skill and project-store instructions take precedence over historical commands. No knowledge-base write was made.

## SRC-10: user-supplied primary manual

Current distribution rule, LOGO-DEPLOY-002: the user requested removal of the
PDF from this repository and its published history. Use the
[MIT source page](https://dspace.mit.edu/entities/publication/b3a67090-ad15-42da-98f4-df0a568c559b)
or its persistent identifier https://hdl.handle.net/1721.1/6226.
Search metadata checked on 2026-12-26 identifies AIM-313 and December 1, 1974.
Direct source-page access failed in the browser tool. No new PDF was downloaded.
The historical inspection record below describes the earlier local file.

Path: docs/AIM-313.pdf. SHA-256: b65bb20ab41b943f720112dc0a27dc99f77c6c338f17f258879da390f3420135.
The PDF has 84 scanned pages and no text layer. Visual examination identified it as L. E. Goodman, LOGO Manual, AIM-313 / LOGO Memo 7, December 1974, for the MIT PDP-11/45 system. On 2026-12-25, the agent used pdftoppm to make images of PDF pages 1–84. The agent visually examined each image. The 2002 PDF creation timestamp is scan metadata, not publication date. OCR was unavailable. Page locators and paraphrased clauses are in requirements/logo.md revision 2. User explicitly approved this manual as the new baseline. Earlier failed accesses above are retained historical results. The 1974 source is no longer merely a later-edition comparison.
