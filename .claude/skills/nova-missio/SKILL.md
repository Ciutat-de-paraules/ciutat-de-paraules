---
name: nova-missio
description: Afegeix una missió nova amb els seus estats, diàlegs i prova automàtica.
---

1. Demana (si no ho ha dit) qui la dóna, què ha de fer el jugador, com es completa i la recompensa.
2. Afegeix la missió a contingut/<capitol>/missions.yaml i els diàlegs condicionats als PNJ implicats.
3. Si la missió demana escriure (glosa, rondalla, carta...), defineix els criteris de valoració al gènere corresponent i com reacciona el PNJ si el text no passa.
4. Afegeix la seqüència d'ordres que la completa a la partida automàtica del capítol.
5. Executa validar, test i partida. Fes servir `provador-joc`.
6. Resumeix-ho, amb els textos nous marcats com a proposta.
