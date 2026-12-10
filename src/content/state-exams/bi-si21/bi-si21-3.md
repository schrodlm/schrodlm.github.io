---
lang: cs
okruh: BI-SI.21
predmet: BI-DBS.21
autor:
- Matěj Schrodl
reviewer:
priorita: 3
naucenost: 50
title: "BI-SI.21-3"
---
# BI-SI.21-3

> Normalizace relačního schématu a normální formy (první, druhá, třetí, BCNF).

## Normalizace

Systematický proces převádění relační databázové tabulky do normálních forem (1NF, 2NF, 3NF, BCNF atd.), abychom minimalizovali redundanci, odstranili anomálie (např. při aktualizaci, vkládání, mazání) a zachovali integritu dat.

Normalizace by měla vést ke vzniku tabulek, které lze snadno udržovat a efektivně se na ně dotazovat.

### Anomálie

Pracujme s takovouto jednoduchou tabulkou:

| Student | Kurz | Učitel | Email učitele |
| --- | --- | --- | --- |
| Jana | Matematika | Novák | novak@seznam.cz |
| David | Angličtina | Bohdal | r.bohdal@gmail.com |

**1. Vkládací anomálie (Insert Anomaly)**

**Problém:** Nemůžeme vložit data, protože jiná data (nesouvisející) zatím neexistují.

Chceme vložit **nový kurz**, který **ještě nikdo nestuduje** – ale nemůžeme, protože sloupec „Student“ nemůže být prázdný. Musíme tedy vložit fiktivního studenta, což je špatně.

**2. Mazací anomálie (Delete Anomaly)**

**Problém:** Smazáním jednoho údaje ztratíme i jiná důležitá data.

Smažeme z tabulky jediný řádek, kde byl zapsán kurz „Matematika“. Tím ztratíme informaci o kurzu samotném, i když existoval.

**3. Aktualizační anomálie (Update Anomaly)**

**Problém:** Musíme aktualizovat stejnou informaci na více místech, což vede k nekonzistenci.

Učitel „Novák“ učí více kurzů. Pokud změní e-mail, musíme ho přepsat ve všech řádcích. Pokud na jednom místě zapomeneme, data jsou nekonzistentní.

## Normální formy

V rámci tohoto procesu normalizace se relační schéma převádí do **normálních forem** (NF), přičemž každá vyšší normální forma řeší určité typy nedostatků z předchozí úrovně.

### 1. normální forma (1NF)

- **Podmínky**
    - Každý atribut obsahuje pouze atomické hodnoty
    - Žádné opakující se skupiny nebo vícenásobné hodnoty v jednom poli

**Příklad**

```sql
Student(ID, Jméno, Předměty)
# Předměty = {Matematika, Fyzika}
```

**Po normalizaci**

```sql
Student(ID, Jméno, Předmět)
```

### 2. normální forma (2NF)

- **Podmínky**
    - Musí být v 1NF

    **Žádný neklíčový atribut nesmí záviset pouze na části složeného primárního klíče (žádné parciální závislosti)**

    Platí pouze u složených klíčů
    
**Příklad**

```
Zápis(StudentID, PředmětID, StudentJméno)
```

`StudentJméno` závisí pouze na `StudentID`, ne na celém klíči `(StudentID, PredmětID)`

Po normalizaci do 2NF:

```
Student(StudentID, StudentJméno)
Zápis(StudentID, PředmětID)
```

### **3. normální forma (3NF)**

- **Podmínky**
    - Musí být v 2NF
    - Žádný neklíčový atribut nesmí záviset na jiném neklíčovém atributu (žádné tranzitivní závislosti)

**Příklad**

```
Zaměstnanec(ID, Jméno, Oddělení, VedoucíOddělení)
```

`VedoucíOddělení` závisí na `Oddělení`, ne na `ID`

Po normalizaci do 3NF:

```
Zaměstnanec(ID, Jméno, Oddělení)
Oddělení(Název, VedoucíOddělení)
```

### Boyce-Coddova normální forma (BCNF)

- **Podmínky**
    - Musí být ve 3NF
    - Pro každou závislost `A → B` (pokud známe `A`, jednoznačně určíme `B`) musí být `A` superklíč (libovolná množina atributů, která jednoznačně identifikuje každý řádek v tabulce), nemůže se stát, že nějaký atribut jednoznačně určuje jiný.

**Příklad**

Mějme tabulku a integritní omezení:

- Každý předmět má právě jednoho učitele
- Každý učitel učí vždy ve stejné místnosti

| Předmět | Učitel | Místnost |
| --- | --- | --- |
| Databáze | Novák | A1 |
| Algebra | Dvořák | B2 |
| Programování | Novák | A1 |

Učitel jednoznačně určuje místnost, když se učitel změní místnost tak musíme změnit místnost ve všech řádcích (hrozí update anomálie).

Převedeme na dvě tabulky:

| Učitel | Místnost |
| --- | --- |
| Novák | A1 |
| Dvořák | B2 |

| Předmět | Učitel |
| --- | --- |
| Databáze | Novák |
| Algebra | Dvořák |
| Programování | Novák |
