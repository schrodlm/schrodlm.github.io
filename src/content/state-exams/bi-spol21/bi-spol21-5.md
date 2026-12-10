---
lang: cs
okruh: BI-SPOL.21
predmet: BI-DBS.21
autor:
- Matěj Schrodl
reviewer:
- Štěpán Beran
priorita: 3
title: "BI-SPOL.21-5"
---
# BI-SPOL.21-5

> Relační databáze, dotazování v relační algebře, základní koncepce jazyka SQL (SELECT, DDL, DML, DCL, TCL), vyjádření integritních omezení v DDL.

## Relační databáze

### Definice

Data jsou organizována do **tabulek** (relací), které se skládají z **řádků** (n-tic/záznamů) a **sloupců** (atributů). Každý řádek představuje jeden záznam a každý sloupec atribut tohoto záznamu.

### Klíče

- **Primární klíč (Primary Key):** Jeden nebo více sloupců, které jednoznačně identifikují každý řádek v tabulce. Nesmí obsahovat `NULL` hodnoty a musí být unikátní v rámci tabulky.
- **Cizí klíč (Foreign Key):** Sloupec (nebo sloupce) v jedné tabulce, který odkazuje na primární klíč v jiné tabulce. Slouží k propojování tabulek a zajištění **referenční integrity** (data v propojených tabulkách jsou konzistentní).

![Image](/assets/img/statnice-bi-spol-21-5-1.png)

### **Vlastnosti ACID**

Zajišťují spolehlivost databázových transakcí.

- **Atomicita (Atomicity):** Transakce se provede buď celá, nebo vůbec.
- **Konzistence (Consistency):** Transakce převádí databázi z jednoho platného stavu do druhého.
- **Izolace (Isolation):** Souběžné transakce se navzájem neovlivňují.
- **Trvanlivost (Durability):** Potvrzené změny jsou trvale uloženy.

## **Dotazování v relační algebře**

**Účel:** Teoretický základ pro dotazovací jazyky (jako SQL). Poskytuje sadu operací pro manipulaci s relacemi (tabulkami). Výstupem každé operace je opět relace.

### **Základní operátory**

- **Selekce (σ):** Vybírá řádky splňující podmínku (odpovídá `WHERE` v SQL).

**Projekce (π): Vybírá sloupce (odpovídá části `SELECT...` v SQL).**

> [!info]
>
> - **Selekce** = "Které řádky mě zajímají?"
> - **Projekce** = "Které sloupce mě zajímají?"

- **Sjednocení (∪):** Kombinuje řádky ze dvou kompatibilních tabulek (odpovídá `UNION` v SQL).

    **Kompatibilita tabulek**

    
    Obě tabulky musí mít stejný počet sloupců a sloupce musí být stejné datové typy
    
- **Rozdíl (-):** Vrací řádky, které jsou v první tabulce, ale ne ve druhé (odpovídá `EXCEPT` nebo `MINUS` v SQL).
- **Kartézský součin (×):** Vytváří všechny možné kombinace řádků ze dvou tabulek (odpovídá `CROSS JOIN` nebo `FROM tab1, tab2` bez podmínky spojení v SQL).
- **Přejmenování (ρ):** Mění název relace nebo atributů.

## Základní koncepce jazyka SQL

### SELECT

Základní příkaz pro výběr dat z databáze.

- **`SELECT seznam_sloupců`**: Určuje, které sloupce zobrazit ( pro všechny).
- **`FROM název_tabulky`**: Určuje tabulku, ze které se data načítají.
- **`WHERE podmínka`**: Filtruje řádky na základě podmínky.
- **`GROUP BY sloupec`**: Seskupuje řádky se stejnými hodnotami ve specifikovaném sloupci pro použití agregačních funkcí (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`).
- **`HAVING podmínka_pro_skupiny`**: Filtruje skupiny vytvořené `GROUP BY` (podobné `WHERE`, ale pro skupiny).
- **`ORDER BY sloupec`**: Třídí výsledky.

### DDL (Data Definition Language)

Příkazy pro definici a správu struktury databázových objektů.

- **`CREATE TABLE`**: Vytváří novou tabulku, definuje sloupce, jejich datové typy a integritní omezení.
- **`ALTER TABLE`**: Modifikuje existující tabulku (přidání/odebrání/změna sloupců, přidání/odebrání omezení).
- **`DROP TABLE`**: Odstraňuje tabulku i s jejími daty.
- **`TRUNCATE TABLE`**: Rychle odstraňuje všechna data z tabulky, ale struktura tabulky zůstává (rychlejší než `DELETE` bez `WHERE`).

### DML (Data Manipulation Language)

Příkazy pro manipulaci s daty v tabulkách

- **`INSERT INTO`**: Vkládá nové řádky (záznamy) do tabulky.
- **`UPDATE`**: Modifikuje existující data v řádcích. **Pozor:** Bez klauzule `WHERE` změní všechny řádky!
- **`DELETE`**: Maže řádky z tabulky. **Pozor:** Bez klauzule `WHERE` smaže všechny řádky!

### DCL (Data Control Language)

Příkazy pro řízení přístupových práv k databázi a jejím objektům.

- **`GRANT`**: Uděluje oprávnění uživatelům nebo rolím (např. `SELECT`, `INSERT`, `UPDATE`, `DELETE` na tabulky).
- **`REVOKE`**: Odebírá dříve udělená oprávnění.

### TCL (Transaction Control Language)

Příkazy pro řízení databázových transakcí.

- **`COMMIT`**: Trvale ukládá změny provedené v rámci aktuální transakce.
- **`ROLLBACK`**: Ruší všechny změny provedené v rámci aktuální transakce od posledního `COMMIT` nebo `SAVEPOINT`
- **`SAVEPOINT název_bodu`**: Vytváří pojmenovaný bod v transakci, ke kterému se lze později vrátit pomocí `ROLLBACK TO SAVEPOINT`

## Vyjádření integritních omezení v DDL

Pravidla definovaná ve schématu databáze pro zajištění přesnosti, konzistence a spolehlivosti dat.

### Typy a jejich definice v DDL (při `CREATE TABLE` nebo `ALTER TABLE`)

1. **`PRIMARY KEY`**: Zajišťuje unikátnost a `NOT NULL` pro identifikaci řádků.

    **Příklady**

    
    ```sql
    CREATE TABLE Tab (ID INT PRIMARY KEY,...);
    ALTER TABLE Tab ADD CONSTRAINT PK_Tab PRIMARY KEY (ID);
    ```
    
2. **`FOREIGN KEY`**: Vynucuje referenční integritu mezi tabulkami.

    **Příklady**

    
    ```sql
    CREATE TABLE Objednavky (ZakaznikID INT, FOREIGN KEY (ZakaznikID) REFERENCES Zakaznici(ID));
    
    ALTER TABLE Objednavky ADD CONSTRAINT FK_Objednavky_Zakaznici FOREIGN KEY (ZakaznikID) REFERENCES Zakaznici(ID);
    ```
    
3. **`UNIQUE`**: Zajišťuje, že všechny hodnoty ve sloupci (nebo kombinaci sloupců) jsou jedinečné. Může povolit více `NULL` hodnot (záleží na DBMS).

    **Příklady**

    
    ```sql
    CREATE TABLE Uzivatele (Email VARCHAR(100) UNIQUE,...);
    ALTER TABLE Uzivatele ADD CONSTRAINT UQ_Email UNIQUE (Email);
    ```
    
4. **`NOT NULL`**: Zajišťuje, že sloupec nesmí obsahovat hodnotu `NULL`

    **Příklady**

    
    ```sql
    CREATE TABLE Produkty (Nazev VARCHAR(50) NOT NULL,...);
    ALTER TABLE Produkty MODIFY Nazev VARCHAR(50) NOT NULL; //syntaxe se může lišit u různých DBMS
    ```
    
5. **`CHECK`**: Definuje podmínku, kterou musí hodnoty ve sloupci nebo řádku splňovat. Kontrolováno při změně dat.

    **Příklady**

    
    ```sql
    CREATE TABLE Zamestnanci (Vek INT CHECK (Vek >= 18),...);
    ALTER TABLE Zamestnanci ADD CONSTRAINT CHK_Plat CHECK (Plat > 0);
    ```
