---
tags:
- distributed_system
- communication
lang: cs
title: "trans algorithm"
---
**Trans protokol** je elegantní algoritmus pro **spolehlivé kauzální doručování** zpráv ve skupině uzlů. Jeho hlavním cílem je zajistit, aby všichni dostali všechno a ve správném (kauzálním) pořadí, a to s mnohem menším počtem zpráv než u naivních metod.