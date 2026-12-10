---
lang: cs
okruh: BI-SI.21
predmet: BI-DBS.21
autor:
- Matěj Schrodl
reviewer:
priorita: 3
naucenost: 60
title: "BI-SI.21-4"
---
# BI-SI.21-4

> Pokročilé principy dotazování v SQL: agregace, vnější spojení, vnořené dotazy, všeobecná kvantifikace.

## SQL

Standardní dotazovací jazyk SQL (Structured Query Language) je základním nástrojem pro práci s relačními databázemi. Zatímco základní operace jako výběr, vkládání, aktualizace a mazání dat jsou běžně známé, skutečná síla SQL spočívá v jeho pokročilých dotazovacích schopnostech. Tyto pokročilé principy umožňují transformovat surová data na smysluplné informace, provádět komplexní analýzy a řešit složité datové problémy.

## Agregace dat v SQL

Agregace dat je proces shrnování a sumarizace dat za účelem získání statistických nebo souhrnných informací. V SQL se pro tento účel používají agregační funkce, které operují na skupinách řádků a vracejí jednu hodnotu pro každou skupinu.

### Agregační funkce

**COUNT()**

Tato funkce se používá k počítání řádků nebo hodnot. Existuje několik variant jejího použití:

- COUNT(*): Spočítá všechny řádky ve výsledkové sadě nebo skupině, bez ohledu na hodnoty NULL.
- COUNT(sloupec): Spočítá počet řádků, kde zadaný sloupec obsahuje not-NULL hodnotu.
- COUNT(DISTINCT sloupec): Spočítá počet unikátních ne-NULL hodnot v zadaném sloupci.

**SUM()**

Sečte všechny numerické hodnoty v zadaném sloupci.

**AVG()**

Průměrná hodnota numerických dat v daném sloupci.

**MIN() a MAX()**

Funkce vracejí minimální (resp. maximální hodnotu) nalezenou v zadaném sloupci.

| COUNT(*) | Počítá všechny řádky, včetně těch s NULLy | 4 |
| --- | --- | --- |
| COUNT(sloupec) | Ignoruje NULL hodnoty | 3 |
| SUM(sloupec) | Ignoruje NULL hodnoty | 6 (tj. 1+2+3) |
| AVG(sloupec) | Ignoruje NULL hodnoty (v sumě i v počtu) | 2 (tj. 6/3) |
| MIN(sloupec) | Ignoruje NULL hodnoty | 1 |
| MAX(sloupec) | Ignoruje NULL hodnoty | 3 |

### Seskupování dat pomocí GROUP BY

Seskupuje řádky se stejnou hodnotou ve specifikovaném sloupci (nebo sloupcích) do souhrnných řádků. Agregační funkce se pak aplikují na každou skupinu zvlášť.

### Filtrování dat pomocí HAVING

`HAVING` filtruje výsledky **po** provedení agregace pomocí `GROUP BY`. Podmínka v `HAVING` se typicky vztahuje na výsledek agregační funkce.

- **Rozdíl `WHERE` vs. `HAVING`:** `WHERE` filtruje řádky **před** seskupením, `HAVING` filtruje skupiny **po** seskupení.

### **Příklad**

Najdi oddělení s více než 5 zaměstnanci.

```sql
SELECT
    oddeleni,
    COUNT(id_zamestnance) AS pocet
FROM
    Zamestnanci
GROUP BY
    oddeleni
HAVING
    COUNT(id_zamestnance) > 5
```

## Vnější spojení (outer joins)

Slouží ke kombinaci řádků ze dvou nebo více tabulek. Klíčové je, které řádky se zachovají, pokud neexistuje shoda ve spojovacím klíči.

Vysvětlení je jednodušší s příkladem

Mějme dvě tabulky:

| ID | Jméno | Oddělení |
| --- | --- | --- |
| 1 | Jana | 1 |
| 2 | Pavel | 2 |
| 3 | Tomáš | 3 |
| 4 | Petr | NULL |

Tabulka zaměstnanců `Zamestnanci`

| ID | Název |
| --- | --- |
| 1 | IT |
| 2 | Prodej |
| 4 | Marketing |

Tabulka oddělení `Oddeleni`

**INNER JOIN (Vnitřní) - průnik**

Vrátí **pouze průnik** – tedy jen ty záznamy, kde existuje shoda v obou tabulkách na základě spojovací podmínky (`ON`).

**Myšlenka**: "Ukaž mi jen zaměstnance, kteří mají existující oddělení.”

```sql
SELECT
    Z.jmeno,
    O.nazev_oddeleni
FROM
    Zamestnanci AS Z
INNER JOIN
    Oddeleni AS O ON Z.id_oddeleni = O.id;
```

**Výsledek**

| jmeno | nazev_oddeleni |
| --- | --- |
| Jana | IT |
| Pavel | Prodej |

**LEFT JOIN (Levé vnější)**

Vrátí **všechny záznamy z levé tabulky** (`Zamestnanci`) a k nim připojí shodné záznamy z pravé tabulky (`Oddeleni`). Pokud shoda neexistuje, doplní NULL

**Myšlenka:** "Ukaž mi všechny zaměstnance a jejich oddělení, pokud nějaké mají."

```sql
SELECT
    Z.jmeno,
    O.nazev_oddeleni
FROM
    Zamestnanci AS Z
LEFT JOIN
    Oddeleni AS O ON Z.id_oddeleni = O.id;
```

**Výsledek**

| jmeno | nazev_oddeleni |
| --- | --- |
| Jana | IT |
| Pavel | Prodej |
| Tomáš | NULL |
| Petr | NULL |

**RIGHT JOIN (Pravé vnější)**

Vrátí **všechny záznamy z pravé tabulky** (`Oddeleni`) a k nim připojí shodné záznamy z levé tabulky (`Zamestnanci`). Pokud shoda neexistuje, doplní NULL.

**Myšlenka:** "Ukaž mi všechna oddělení a zaměstnance v nich, pokud tam nějací jsou."

```sql
SELECT
    Z.jmeno,
    O.nazev_oddeleni
FROM
    Zamestnanci AS Z
RIGHT JOIN
    Oddeleni AS O ON Z.id_oddeleni = O.id;
```

**Výsledek**

| jmeno | nazev_oddeleni |
| --- | --- |
| Jana | IT |
| Pavel | Prodej |
| NULL | Marketing |

**FULL OUTER JOIN (Plné vnější)**

Vrátí **všechny záznamy z obou tabulek**. Spojí ty, kde najde shodu. Tam, kde shoda není na jedné či druhé straně, doplní `NULL`.

**Myšlenka**: "Ukaž mi všechny zaměstnance a všechna oddělení najednou, ať už spolu souvisí, nebo ne.”

```sql
SELECT
    Z.jmeno,
    O.nazev_oddeleni
FROM
    Zamestnanci AS Z
FULL OUTER JOIN
    Oddeleni AS O ON Z.id_oddeleni = O.id;
```

**Výsledek**

| jmeno | nazev_oddeleni |
| --- | --- |
| Jana | IT |
| Pavel | Prodej |
| Tomáš | NULL |
| Petr | NULL |
| NULL | Marketing |

### Shrnutí

| Typ spojení | Zahrnuje řádky z levé tabulky | Zahrnuje řádky z pravé tabulky |
| --- | --- | --- |
| INNER JOIN | Pouze shodné | Pouze shodné |
| LEFT JOIN | Všechny | Pouze shodné (jinak NULL) |
| RIGHT JOIN | Pouze shodné | Všechny |
| FULL OUTER JOIN | Všechny | Všechny |

## Vnořené dotazy (subqueries)

Dotaz uvnitř jiného dotazu. Lze je použít na několika místech:

- **V klauzuli `WHERE`:** Nejčastější použití. Vrací jednu hodnotu nebo seznam hodnot pro filtrování.
    - **Příklad:** `... WHERE id_produktu IN (SELECT id FROM nejprodavanejsi_produkty)`
- **V klauzuli `SELECT` (skalární vnořený dotaz):** Vrací **jedinou hodnotu** (jeden řádek, jeden sloupec) pro každý řádek vnějšího dotazu.
    - **Příklad:** `SELECT jmeno, (SELECT COUNT(*) FROM Objednavky WHERE id_zakaznika = Z.id) AS pocet_objednavek FROM Zakaznici Z`
- **Typy vnořených dotazů**
    - **Nekorelovaný:** Vnitřní dotaz se vykoná **jednou**. Jeho výsledek je poté použit vnějším dotazem. Je nezávislý.
    - **Korelovaný:** Vnitřní dotaz se vykoná **pro každý řádek** zpracovávaný vnějším dotazem. Vnitřní dotaz je závislý na hodnotách z vnějšího dotazu. Bývá pomalejší.

## Všeobecná kvantifikace (division)

Řeší dotazy typu "najdi X, kteří jsou ve vztahu se **všemi** Y". SQL nemá přímý operátor `FOR ALL`, proto se používají dvě hlavní techniky

- **Dvojitá negace s `NOT EXISTS`**
    - **Logika:** "Najdi dodavatele, pro kterého **neexistuje** součástka, kterou by **nedodával**."
    - **Struktura:** Dva vnořené `NOT EXISTS`.

    **Příklad**

    
    Najdi dodavatele, kteří dodávají všechny součástky.
    
    ```sql
    SELECT D.jmeno
    FROM Dodavatele D
    WHERE NOT EXISTS ( -- ...neexistuje součástka
        SELECT * FROM Soucastky S
        WHERE NOT EXISTS ( -- ...kterou by tento dodavatel nedodával
            SELECT * FROM Dodavky X
            WHERE X.id_dodavatele = D.id
              AND X.id_soucastky = S.id
        )
    );
    ```
    
- **Počítání s `GROUP BY` a `HAVING`**
    - **Logika:** "Najdi dodavatele, jejichž počet **unikátních** dodaných součástek se **rovná celkovému počtu** všech existujících součástek."
    - **Struktura:** Seskupení podle entity, kterou hledáme, a porovnání počtu v klauzuli `HAVING`.

    **Příklad**

    
    Najdi dodavatele, kteří dodávají všechny součástky. 
    
    ```sql
    SELECT
        D.jmeno
    FROM
        Dodavky D
    GROUP BY
        D.jmeno
    HAVING
        COUNT(DISTINCT D.id_soucastky) = (SELECT COUNT(*) FROM Soucastky);
    ```
