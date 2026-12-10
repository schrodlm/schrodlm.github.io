---
tags:
- distributed_system
- fault_tolerance
lang: cs
title: "detekce selhání (failure detection)"
---
- Bez detekce selhání nemůže fungovat _Volba koordinátora_ (nevíme, že starý spadl) ani _Konsenzus_.

_"V asynchronních systémech je detekce vždy jen odhad (podezření), nikdy jistota."_