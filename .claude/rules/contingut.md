---
paths:
  - "contingut/**"
---

# Regles per al contingut

- Abans d'editar, llegeix `docs/canon.md` i `docs/estil-llengua.md`.
- Cada `id` és únic i en minúscules, amb guió baix (`santa_clara`). No reutilitzis ni renomenis `id` existents.
- Cada entrada declara `natura: historica | versemblant | fantastica`. Les `historica` porten `font`.
- Cada sortida nova ha de tenir la de tornada a la sala de destí.
- Text que s'adreça al jugador: sempre amb variants de gènere.
- Text nou proposat per tu: comentari `# PROPOSTA` a la línia anterior.
- Si canvies contingut, actualitza `docs/canon.md` en el mateix canvi.
- Després d'editar, `npm run validar` s'executa sol; si falla, arregla-ho abans de continuar.
