---
name: Craft Library - Working Together
$craft:
  referenceId: 01a1fb5a-a066-750f-a5b5-5af77f78011b
  settings:
    contextVisibility: hidden
---

- Every change: exact proposal, the other assistant reviews (at most 3 rounds), the owner sees the dry-run, then push (AGENTS.md).
- Codex's write access varies by session. Append directly when allowed; if only its clone is writable, prepare an append file for Claude; in a read-only session, return the exact text in chat.
- scoreboard/score.py records whoever runs it as the reviewer: each assistant runs its own ratings.
- Before a push, pull: other sessions publish in parallel.
