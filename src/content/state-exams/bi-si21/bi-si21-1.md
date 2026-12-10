---
lang: cs
okruh: BI-SI.21
predmet: BI-DBS.21
autor:
- Matěj Schrodl
reviewer:
priorita: 3
naucenost: 80
title: "BI-SI.21-1"
---
# BI-SI.21-1

> 3 úrovně pohledu na data (konceptuální, implementační, fyzická). Struktury pro ukládání dat v relačních databázích s ohledem na rychlý přístup k nim (speciální způsoby uložení, indexy apod.)

## Tři úrovně pohledu na data

Cílem je **datová nezávislost** – možnost měnit jednu úroveň bez dopadu na ostatní.

Společně tyto úrovně tvoří  architekturu ANSI/SPARC. Ta popisuje jak je DBS navržen tak, aby oddělil různé vrstvy práce s daty.

### Konceptuální úroveň

Nezávislý model dat – **jak jsou data organizována v celé databázi**, bez ohledu na fyzické detaily nebo aplikace.

Obsahuje struktury jako **tabulky, relace, datové typy, integritní omezení**.

**Příklad**

„Máme tabulku `Zaměstnanec` s atributy `ID`, `Jméno`, `Oddělení`, `Plat`. Každý zaměstnanec má právě jedno oddělení.

- **Smysl**
    - Umožňuje návrh databáze tak, aby vyhovovala business logice
    - Je základ pro optimalizaci, nezávislou na konkrétním softwaru či hardwaru

### Implementační úroveň

Popisuje jakým způsobem je konceptuální model reprezentován uvnitř konkrétního DBMS (database management system) např. PostgreSQL

- obsahuje indexy, views, přístupová práva, uložené procedury, triggers, atd.

**Příklad**

„Tabulka `Zaměstnanec` má index na `ID`, pohled `VyššíPlaty` zobrazuje jen zaměstnance s platem > 50 000.“

### Fyzická úroveň

Nejnižší úroveň – jak jsou data skutečně fyzicky uložena na disku nebo v paměti.

- Řeší formát souborů, způsob ukládání bloků, strukturu indexů, kompresi, cache, paralelismus atd.

**Příklad**

„Data z tabulky `Zaměstnanec` jsou uložena ve stránkách po 8 kB v binárním formátu, s [B-stromovým](/notes/ab-tree/) indexem podle `ID`.“

### Shrnutí

| Úroveň | Co popisuje | Pro koho je určena |
| --- | --- | --- |
| **Konceptuální** | Co databáze obsahuje a jaká jsou pravidla | Návrháři databáze, analytici |
| **Implementační** | Jak je databáze implementována v DBMS | Vývojáři |
| **Fyzická** | Jak jsou data uložena fyzicky na médiu | Správci databází, DBMS |

## Základní struktury pro ukládání dat (fyzická úroveň)

### **Halda (Heap-Organized Table)**

- **Princip:** Data jsou uložena neuspořádaně, jak přicházejí.
- **Výhoda:** Velmi rychlý `INSERT`.
- **Nevýhoda:** Pomalý `SELECT` bez indexu (musí projít celou tabulku – *Full Table Scan*).

### Indexově organizovaná tabulka

- **Princip:** Data jsou fyzicky setříděna podle primárního klíče. Samotná data jsou uložena v listových uzlech B-stromu.
- **Výhoda:** Extrémně rychlý `SELECT` podle primárního klíče nebo rozsahu klíčů.
- **Nevýhoda:** Pomalejší `INSERT` (nutnost udržovat setřídění).

## Indexy

Index je datová struktura, kterou si databázový systém udržuje navíc ke skutečným datům. Jejím úkolem je zrychlit vyhledávání dat (např. při `SELECT`, `WHERE`, `JOIN`)

### Jak DB funguje s indexy

- **Bez indexu:**
    - DBMS musí projít celou tabulku (*full table scan*) a zkontrolovat každý řádek, jestli splňuje podmínku.
- **S indexem:**
    - Databáze rychle najde požadované řádky pomocí indexu (např. pomocí B-stromu nebo hash tabulky).

### Nevýhody indexů

- Zabírají místo na disku
- Zpomalují zápis (`INSERT`, `UPDATE`, `DELETE`) – protože se musí aktualizovat i index

### Příklady indexových struktur

**B-Strom (B-Tree)**

Vyvážený strom. Generalizace BVS. Nejuniverzálnější a nejčastější typ indexu.

**Využití**: Výchozí, pro běžné vyhledávání, řazení

**Bitmapový index**

Bitová mapa pro každou unikátní hodnotu.

**Využití**: Pro sloupce s málo různými hodnotami

**Hashovací index:**

Hash tabulka.

**Využití**: dotazy na přesnou ****rovnost ****(`=`). Nejrychlejší pro tento účel, ale nepoužitelný pro rozsahy.
