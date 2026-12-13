# Ciutat de Paraules — paquet d'inici per a Claude Code

Joc de text estil MUD en català, ambientat a la Ciutat de Mallorca el desembre de 1498.

## Què hi ha
- `CLAUDE.md`: instruccions permanents que Claude Code llegeix a cada sessió.
- `PROMPT-INICIAL.md`: el primer missatge que has d'enganxar a Claude Code (fites F0 i F1).
- `PROMPTS-FITES.md`: prompts per a les fites F2, F3 i F4.
- `docs/`: pla de desenvolupament, direcció d'art i document de disseny v0.1.
- `referencia/prototip/`: el prototip jugable (obre `index.html` en un navegador).
- `imatges/brut/` i `imatges/manifest.yaml`: les imatges rebudes, amb nom normalitzat i estat de revisió.
- `.claude/`: revisors (rigor històric, català, jugabilitat), receptes (`/importa-imatges`, `/nova-sala`, `/nova-missio`, `/revisa-capitol`) i una acció automàtica que valida el contingut després de cada edició.

## Com començar
1. Descomprimeix aquesta carpeta on vulguis tenir el projecte.
2. Instal·la Claude Code si encara no el tens: https://code.claude.com/docs/en/overview
3. Obre un terminal dins la carpeta i executa `git init` i després `claude`.
4. Enganxa el contingut de `PROMPT-INICIAL.md` (només el text entre les dues línies).
5. Revisa el pla que et proposi, aprova'l, i deixa'l treballar.

Quan afegeixis imatges noves, deixa-les a `imatges/brut/` amb el nom normalitzat (`escena-<lloc>.jpg`, `retrat-<personatge>-<expressio>.jpg`) i escriu `/importa-imatges`.
