---
tags:
- distributed_system
lang: cs
title: "idempotence"
---
#### Definice

Operace je **idempotentní**, pokud její vícenásobné provedení má stejný efekt jako provedení jediné.  

Formálně:

$$f(f(x))=f(x)$$