---
tags:
- distributed_system
- fault_tolerance
- consistency
lang: cs
title: "vztah spolehlivosti a stavu distribuovaného systému"
---
Velmi důležitý vztah:

**Čím více stavovosti, tím složitější spolehlivost.**
Protože:
- stav musí přežít pády
- repliky se musí sjednotit
- operace musí být idempotentní