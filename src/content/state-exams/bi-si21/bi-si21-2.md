---
lang: cs
okruh: BI-SI.21
predmet: BI-DBS.21
autor:
- Matěj Schrodl
reviewer:
priorita: 3
naucenost: 60
title: "BI-SI.21-2"
---
# BI-SI.21-2

> Transformace konceptuálního schématu (v ER nebo jiné notaci) na relační.

## Transformace konceptuálního schématu na relační

### Cíl

Převést entitně-relační model (ER model), který popisuje reálný svět pomocí entit, atributů a vztahů, do podoby relační databáze (tj. tabulek s klíči a cizími klíči).

### Základní kroky transformace

- **1. Silná Entita → Relační tabulka**
    - Každá silná entita se převede na tabulku.
    - Atributy entity se stanou sloupci tabulky.

    **Primární klíč entity = primární klíč tabulky.**

    **Příklad**
    
    Entita
    
    ```
    Zákazník(ID, Jméno, Email)
    ```
    
    Relační schéma
    
    ```
    ZAKAZNIK(ID PRIMARY KEY, Jméno, Email)
    ```
    
- **2. Slabá entita → Relační tabulka + cizí klíč**
    - Slabá entita nemá svůj vlastní primární klíč → závisí na klíčí silné entity + svůj diskriminátor (částečný klíč).

    **Příklad**

    
    Slabá entita
    
    ```
    FAKTURA (CisloFaktury, Datum)
    POLOZKA (CisloPolozky, Popis, Cena)
    
    Slabá entita: POLOZKA
    - Diskriminátor: CisloPolozky
    - Identifikující vztah: FAKTURA
    ```
    
    Relační schéma
    
    ```sql
    FAKTURA(
      CisloFaktury PRIMARY KEY,
      Datum DATE
    );
     
    POLOZKA(
      CisloFaktury INT,
      CisloPolozky INT,
      Cena NUMERIC,
      PRIMARY KEY (CisloFaktury, CisloPolozky),
      FOREIGN KEY (CisloFaktury) REFERENCES FAKTURA(CisloFaktury)
    );
    ```
    
- **1:N vztah → Cizí klíč na straně N**

    **Příklad**

    
    Vztah
    
    ```sql
    Zákazník (1) — (N) Objednávka
    ```
    
    Relační model
    
    ```sql
    ZAKAZNIK(ID PRIMARY KEY, Jméno)
    OBJEDNAVKA(ID PRIMARY KEY, Datum, ZakaznikID,
               FOREIGN KEY(ZakaznikID) REFERENCES ZAKAZNIK(ID))
    ```
    
- **M:N vztah → Nová spojovací tabulka**

    **Příklad**

    
    ```sql
    Student (M:N) Kurz
    ```
    
    Relační model
    
    ```sql
    STUDENT(ID PRIMARY KEY, Jméno)
    KURZ(ID PRIMARY KEY, Název)
    ZAPSANI(StudentID, KurzID,
            PRIMARY KEY(StudentID, KurzID),
            FOREIGN KEY(StudentID) REFERENCES STUDENT(ID),
            FOREIGN KEY(KurzID) REFERENCES KURZ(ID))
    ```
    
- **1:1 vztah → Cizí klíč v jedné z tabulek**

    **Příklad**

    
    ```sql
    Osoba (1) - (1) CestovníPas 
    ```
    
    Relační model
    
    ```sql
    OSOBA(
      ID PRIMARY KEY,
      Jmeno TEXT,
      Prijmeni TEXT
    );
    
    CESTOVNIPAS(
      CisloPasu PRIMARY KEY,
      DatumVydani DATE,
      OsobaID INT UNIQUE,
      FOREIGN KEY (OsobaID) REFERENCES OSOBA(ID)
    );
    
    ```
    

### Shrnutí

| ER komponenta | Relační transformace |
| --- | --- |
| Entita | Tabulka s primárním klíčem |
| Slabá entita | Tabulka + složený klíč s cizím klíčem |
| 1:N vztah | Cizí klíč na straně N |
| M:N vztah | Spojovací tabulka se dvěma cizími klíči |
| Atributy | Sloupce tabulky |
| Generalizace | Více možností: dědičnost, jedna tabulka... |
