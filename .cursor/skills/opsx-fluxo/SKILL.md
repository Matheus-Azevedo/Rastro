---
name: opsx-fluxo
description: >-
  Run a Rastro OpenSpec change from propose through archive, with a review
  table, a stop until the user says testar for Chrome DevTools, and a stop
  until the user says prosseguir. Use when the user runs /opsx-fluxo, says
  testar, or says prosseguir after a review.
---

Follow `.cursor/commands/opsx-fluxo.md` exactly.

`testar` is the only authorization to open Chrome DevTools. `prosseguir` is the only authorization to commit application code and archive. Documentation under `docs/` and `openspec/` is committed and pushed when it is written. Do not push `server/` or `web/`.
