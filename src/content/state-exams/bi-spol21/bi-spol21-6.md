---
lang: cs
okruh: BI-SPOL.21
predmet: BI-DBS.21
autor:
- Matěj Schrodl
reviewer:
- Matěj Schrodl
- Štěpán Beran
priorita: 3
title: "BI-SPOL.21-6"
---
# BI-SPOL.21-6

> Transakce a jejich vlastnosti - ACID.

## Transakce

- posloupnost jedné nebo více databázových operací (např. čtení, zápis, aktualizace, mazání), která je vykonávána jako jedna nedělitelná logická jednotka práce.
- V průběhu vykonání může být v nekonzistentním stavu, ale na konci musí vždy být opět v konzistentním stavu

### Účel

zajistit, že databáze zůstane po provedení transakce v konzistentním stavu, i v případě chyb nebo souběžného přístupu více uživatelů. Každý uživatel po celou dobu vidí konzistentní stav.

### Obnova z chyby v průběhu transakce

Využívá journal (write-ahead-log, WAL) obsahující změnové vektory tam i zpět.

Nedokončené transakce (ROLLBACK nebo chyba) se odvolávají a jejich efekt se podle WAL vrátí zpět do původního stavu.

Potvrzené (COMMIT) transakce, jejichž efekt nebyl propsán z bufferů na disk se zopakují.

### Rozvrhování transakcí

Transakce a dílčí operace jsou rozplánované aby byl možný souběžný přístup více uživatelů

Pro snazší realizaci se používá specifický princip zamykání

- Transakce musí mít objekt zamknutý, aby s ním mohla pracovat
- Transakce nemůže zamykat již zamknuté objekty
- Dobře formovaná transakce
    - Transakce zamyká objekt, jestliže k němu chce přistupovat
    - Transakce nezamyká objekt, jestliže už ho zamkla
    - Transakce neodemyká objekt který nezamkla
    - Na konci nezůstane žádný objekt zamčený

Používá dvoufázový uzamykací protokol

1. Pouze se uzamyká co je potřeba (klidně postupně s dílčími operacemi, ale nesmí se nic odemykat)
2. Pouze se odemyká. Po prvním odemčení nelze nic zamykat.

Pokud jsou všechny transakce dobře formované a dvoufázové, lze pro ně vytvořit uspořádatelný rozvrh.

V případě deadlocku se u jedné z operací provede rollback a je provedena později znovu.

## ACID

ACID je akronym pro čtyři klíčové vlastnosti, které zaručují spolehlivost databázových transakcí.

### Atomicita (Atomicity)

Zajišťuje, že transakce je provedena buď **celá úspěšně, nebo se neprovede vůbec**. Pokud jakákoliv část transakce selže, všechny dosud provedené změny v rámci této transakce jsou vráceny zpět (**rollback**) do stavu před zahájením transakce. Tím se zabrání částečnému provedení, které by mohlo zanechat databázi v nekonzistentním stavu.

- **Implementace**
    - **Write-ahead log (WAL)** – změny se nejdřív zapisují do logu, a teprve potom do databáze.
    - **Undo log** – databáze si pamatuje předchozí stav, aby mohla transakci při chybě vrátit.
    - **Transakční kontrola** – pomocí příkazů `BEGIN`, `COMMIT`, `ROLLBACK`

### Konzistence (Consistency)

Zaručuje, že každá úspěšně dokončená transakce převede databázi z jednoho **platného (konzistentního) stavu do jiného platného stavu**. 

Platný stav je dán definicí tvůrce databáze. Například pro bankovní databázi očekáváme, že “*zůstatek účtu nesmí být záporný*”)

Transakce musí dodržovat všechna definovaná pravidla a integritní omezení databáze (např. datové typy, klíče).

**Implementace**

Konzistence se zajišťuje poskytnutím integritních omezení v DDL.

- tedy primární klíče, cizí klíče, `NOT NULL` sloupce, `UNIQUE`, `CHECK`

### Izolace (Isolation)

Zajišťuje, že **souběžně probíhající transakce se navzájem neovlivňují negativním způsobem**. Z pohledu každé jednotlivé transakce se zdá, jako by ostatní transakce probíhaly buď před ní, nebo po ní, nikoliv současně. Tím se předchází problémům jako ztracené aktualizace nebo čtení neúplných dat.

- **Implementace**
    - **Zámky (locks)** – databáze uzamyká řádky, stránky nebo tabulky.
    - **MVCC (Multi-Version Concurrency Control)** – např. PostgreSQL uchovává více verzí řádků, takže čtení nezablokuje zápis a naopak.

### Trvanlivost (Durability)

Garantuje, že jakmile je transakce úspěšně potvrzena (COMMIT), její **výsledky jsou trvale uloženy v databázi** a musí přežít i případné následné selhání systému (např. výpadek napájení).

- **Implementace**
    - **Write-ahead-log** (WAL)– záznamy o změnách se zapisují na disk před potvrzením transakce a v případě chyby jsou podle `UNDO` vráceny zpět.
    - **Fyzický zápis na disk** – po `COMMIT` se databáze ujistí, že jsou data zapsaná na stabilním úložišti.
    - **Zotavení (recovery)** – při pádu serveru databáze použije WAL pro návrat do konzistentního stavu.
