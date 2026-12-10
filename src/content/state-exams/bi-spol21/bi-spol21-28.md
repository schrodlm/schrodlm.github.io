---
lang: cs
okruh: BI-SPOL.21
predmet: BI-SAP.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 4
title: "BI-SPOL.21-28"
---
# BI-SPOL.21-28

> Kombinační a sekvenční logické obvody (Mealy, Moore), popis a možnosti implementace na úrovni hradel. Minimalizace vyjádření logické funkce s využitím map.

## Kombinační a sekvenční obvody

### Kombinační obvody

Výstup závisí pouze na aktuálních hodnotách vstupů - **nemají paměť**.

⇒ Pro danou kombinaci vstupních hodnot je výstup vždy stejný.

Stav výstupu je definován algebraickým výrazem booleovské funkce popisující vztah mezi vstupy a výstupem → výroková logika.

$f=(x_1\land\lnot x_2)\lor(\lnot x_1 \land x_2)=(x_1\lor x_2)\land(\lnot x_1 \lor \lnot x_2)$

Komplikovanou funkci lze “zminimalizovat” do DNF pomocí Karnaughovy mapy.

Obecně mluvíme o kombinačním obvodu o $p$ vstupních a $m$ výstupních signálech.

![Image](/assets/img/statnice-bi-spol-21-28-1.png)

### Sekvenční obvody

Výstup závisí na sekvenci hodnot na vstupu a na předchozích vstupech

- Dělí se na:
    - **Asynchronní** – změna stavu bez hodinového signálu (v této otázce s nimi nepracujeme)
    - **Synchronní** – řízené hodinovým signálem (používané častěji).
- Paměť je realizována zpětnou vazbou současného výstupu do klopného obvodu (FF) s hranou CLOCK signálu

Lze popsat konečným stavovým automatem kde přechodová funkce určuje příští stav na základě předchozího stavu a současného vstupu. 

Výstup je definován různě pro různé typy automatů:

**Automaty typu Moore**

Výstup závisí pouze na vnitřním stavu

**Formální definice**:

$M = (S, Σ, δ, s₀, Λ, λ)$

- $δ$: přechodová funkce $(S × Σ → S)$
- $λ$: výstupní funkce $(S × Σ → Λ)$

**Množina výstupních symbolů (Λ)** je v kontextu Mealy a Moore automatů množina všech možných **hodnot na výstupu**.

Může vyžadovat pro stejnou funkci více stavů než Mealy, protože výstup závisí pouze na vnitřním stavu. Například když je potřeba generovat různý výstup v závislosti na současném vstupu. Musí pro každý takový výstup přejít do nového stavu, který má požadovanou výstupní hodnotu. Mealy může zůstávat ve stejném stavu a pouze měnit výstup.

**Blokové schéma:** Vstupy → Kombinační logika (přechodová funkce) → Paměťové prvky (Stav) → Kombinační logika (výstupní funkce) → Výstupy.

**Automaty typu Mealy**

Výstup závisí na aktuálním stavu a vstupu

**Blokové schéma:** Vstupy -> Kombinační logika (přechodová a výstupní funkce) -> Paměťové prvky (Stav). Část vstupů může i přímo do výstupní kombinační logiky.

**Moore vs. Mealy**

| Vlastnost | **Moore automat** | **Mealy automat** |
| --- | --- | --- |
| Výpočetní síla | Regulární jazyky  | Regulární jazyky |
| **Výstup závisí na** | Pouze na **aktuálním stavu** | Na **aktuálním stavu a vstupu** |
| **Reakce na vstup** | Může být zpožděná (čeká na změnu stavu) | **Okamžitá** – výstup se může změnit bez změny stavu |
| **Výstupní funkce** | $\lambda: Q \to \Lambda$ | $\lambda: Q \times \Sigma \to \Lambda$ |
| **Umístění výstupu** | **Ve stavech** | **Na hranách** mezi stavy |
| **Stabilita výstupu** | Vyšší – mění se pouze při změně stavu | Nižší – může kolísat při každé změně vstupu |
| **Počet stavů (obvykle)** | Větší – každý unikátní výstup musí být ve vlastním stavu | Menší – může mít různé výstupy v rámci jednoho stavu |

**Příklad Moore vs. Mealy**

![Image](/assets/img/statnice-bi-spol-21-28-2.png)

Ukázka implementace čítače mod 3 pomocí Moore

![Image](/assets/img/statnice-bi-spol-21-28-3.png)

Ukázka implementace čítače mod 3 pomocí Mealy

## Implementace na úrovni hradel

### **Základní logické hradla**

- **AND, OR, NOT, NAND, NOR, XOR, XNOR**
- Implementace logických funkcí zapojením hradel dle Booleovy algebry.

### Kombinační obvody

Kombinační obvody lze přímo implementovat pomocí logických hradel (AND, OR, NOT, atd.)

### Sekvenční obvody

**1) Kódování a ukládání stavů**

Přiřazení binárních hodnot jednotlivým stavům

**Pro každý bit stavu je nutný příslušný klopný obvod**

Výstupy klopných obvodů reprezentují aktuální stav automatu

Činnost synchronizována s přechodovou funkcí pomocí hodinového signálu CLK

**2) Definice přechodové funkce**

Výstupy určují příští stav na základě stavu externích vstupů automatu a výstupu klopných obvodů (současného stavu)

Implementováno pomocí kombinačního obvodu

**3) Definice výstupní funkce**

Definuje výstup na základě aktuálního stavu pro Mealyho automat i na základě současného vstupu.

## Minimalizace logické funkce pomocí Karnaughovy mapy

Karnaughova mapa je metoda používaná pro minimalizaci [logické funkce](https://www.wikiwand.com/cs/articles/Logick%C3%A1_funkce) při její analýze. Je to algoritmus pro vytvoření Disjunktivního normálního tvaru (DNF).

**Ukázka Karnaughovy mapy**

![Image](/assets/img/statnice-bi-spol-21-28-4.png)

- **1) Příprava mapy**
    - Urči počet vstupních proměnných funkce (např. A, B, C, D).
    - Nakresli mapu správné velikosti ($2^n$ buněk pro n proměnných, např. 2x2 pro 2 proměnné, 4x2 nebo 2x4 pro 3 proměnné, 4x4 pro 4 proměnné).
    - Označ osy mapy kombinacemi proměnných ve tvém preferovaném stylu (např. pro 4 proměnné A,B,C,D: řádky `A'B'`, `A'B`, `AB`, `AB'`; sloupce `C'D'`, `C'D`, `CD`, `CD'`). Toto pořadí zajišťuje, že sousední řádky/sloupce se liší jen v jedné proměnné.
- **2) Vyplnění mapy**
    - Pro každou kombinaci vstupních hodnot z pravdivostní tabulky (nebo ze zadání funkce) zapiš odpovídající výstupní hodnotu funkce ('1' nebo '0') do příslušné buňky mapy.
    - Pokud jsou v zadání neurčité stavy (don't care), označ je v mapě písmenem 'X'.
- **3) Identifikace a zakroužkování smyček (skupin jedniček)**
    - Hledej v mapě skupiny (smyčky) sousedních buněk obsahujících '1'. Neurčité stavy 'X' můžeš do smyček zahrnout, pokud to pomůže vytvořit větší smyčku, ale samy o sobě 'X' pokrývat nemusíš.
    - **Pravidla pro tvoření smyček:**
        - Smyčky musí být **pravoúhlé**.
        - Velikost smyčky (počet buněk v ní) musí být **mocninou čísla 2** (tj. 1 buňka, 2 buňky, 4, 8, ...).
        - Snaž se vytvořit **co největší možné smyčky**.
        - Využívej **sousednost přes okraje mapy** (mapa je "spojená" na protilehlých stranách – jako by byla na povrchu válce nebo toroidu).
        - Smyčky se mohou překrývat, pokud to vede k jednoduššímu celkovému řešení.
- **4) Pokrytí všech jedniček**
    - Ujisti se, že **každá buňka s '1' je pokryta alespoň jednou smyčkou**.
    - Snaž se použít **co nejmenší počet smyček** k pokrytí všech '1'.

**5) Odvození součinových termů pro každou smyčku**

Pro každou zakroužkovanou smyčku urči jeden term v konjunkci (AND):

- Podívej se, které vstupní proměnné mají **konstantní hodnotu pro všechny buňky** v dané smyčce.
- Pokud má proměnná v celém rozsahu smyčky hodnotu `1` (např. je vždy `A`), zahrň ji do termu v **přímém tvaru** (`A`).
- Pokud má proměnná v celém rozsahu smyčky hodnotu `0` (např. je vždy `A'`), zahrň ji do termu v **negovaném tvaru** (`A'`).
- Proměnné, které v rámci smyčky mění svou hodnotu (např. pro některé buňky ve smyčce je `B` a pro jiné `B'`), se **z termu eliminují** (nezahrnují se).

**6) Sestavení výsledné minimalizované funkce**

Výsledná minimalizovaná funkce v **disjunktivní normální formě (SOP – Sum of Products)** je tvořena **logickým součtem (OR)** všech součinových termů získaných v předchozím kroku.

![Image](/assets/img/statnice-bi-spol-21-28-5.png)
