---
lang: cs
okruh: BI-SPOL.21
predmet: BI-DML.21
autor:
- Štěpán Beran
- Matěj Schrodl
reviewer:
- Štěpán Beran
priorita: 1
title: "BI-SPOL.21-7"
---
# BI-SPOL.21-7

> Výroková logika: splnitelnost formulí, logická ekvivalence a důsledek, universální systém logických spojek, disjuntivní a konjunktivní normální tvary, úplné normální tvary.

## Výroková logika a spojky

Výroková logika (propositional logic) je formální **systém pro práci s výroky** (tj. tvrzeními, která mohou být pravdivá nebo nepravdivá) a logickými spojkami jako $\lnot$ (negace), $\land$ (konjunkce), $\lor$ (disjunkce). Má přesná pravidla syntaxe a sémantiky.

### Prvotní výrok (prvotní formule)

![Image](/assets/img/statnice-bi-spol-21-7-1.png)

### Pravdivostní ohodnocení

![Image](/assets/img/statnice-bi-spol-21-7-2.png)

### Logické spojky

#### Negace $\neg$

**Negace** $\neg A$  výroku $A$  je pravdivá pro všechna ohodnocení, při kterých je $A$ nepravdivý.
 Pro ostatní ohodnocení je nepravdivá.

$$
\begin{equation*}
\begin{array}{c||c}
    A & \neg A \\
    \hline
    1 & 0\\
    0 & 1
    \end{array}
\end{equation*}
$$

#### Konjunkce $\wedge$

**Konjunkce** $A \wedge B$ výroků $A$ a $B$ je pravdivá pro všechna ohodnocení, při kterých jsou  i  současně pravdivé. Pro ostatní ohodnocení je nepravdivá.

$$
\begin{equation*}
\begin{array}{c|c||c}
    A & B & A \wedge B \\
    \hline
    1 & 1 & 1\\
    1 & 0 & 0\\
    0 & 1 & 0\\
    0 & 0 & 0
    \end{array}
\end{equation*}
$$

#### Disjunkce $\vee$

**Disjunkce** $A \vee B$ výroků $A$ a $B$ je pravdivá pro všechna ohodnocení, při kterých je alespoň jeden z výroků pravdivý. Pro ostatní ohodnocení je nepravdivá.

$$

\begin{array}{c|c||c}
    A & B & A \vee B \\
    \hline
    1 & 1 & 1\\
    1 & 0 & 1\\
    0 & 1 & 1\\
    0 & 0 & 0
    \end{array}
$$

#### Implikace $\Rightarrow$

Implikace $A \Rightarrow B$ mezi výroky $A$ a $B$ je nepravdivá pro všechna ohodnocení, při kterých je **předpoklad** $A$  pravdivý a **závěr** $B$ nepravdivý. Pro ostatní ohodnocení je pravdivá.

$$
\begin{array}{c|c||c}
    A & B & A \Rightarrow B \\
    \hline
    1 & 1 & 1\\
    1 & 0 & 0\\
    0 & 1 & 1\\
    0 & 0 & 1
    \end{array}

$$

#### Ekvivalence $\Leftrightarrow$

**Ekvivalence $A \Leftrightarrow B$** mezi výroky $A$ a $B$ je pravdivá pro všechna ohodnocení, při kterých mají výroky stejnou pravdivostní hodnotu. Pro ostatní ohodnocení je nepravdivá.

$$
\begin{equation*}
\begin{array}{c|c||c}
    A & B & A \Leftrightarrow B \\
    \hline
    1 & 1 & 1\\
    1 & 0 & 0\\
    0 & 1 & 0\\
    0 & 0 & 1
    \end{array}
\end{equation*}
$$

#### Pravdivostní tabulka všech spojek a negace

$$

\begin{array}{c|c||c|c|c|c|c}
    A & B & \neg A & A \wedge B & A \vee B & A \Rightarrow B & A \Leftrightarrow B \\
    \hline
    1 & 1 & 0 & 1 & 1 & 1 & 1 \\
    1 & 0 & 0 & 0 & 1 & 0 & 0 \\
    0 & 1 & 1 & 0 & 1 & 1 & 0 \\
    0 & 0 & 1 & 0 & 0 & 1 & 1
    \end{array}
$$

### Formule výrokové logiky

**Formule výrokové logiky** (nebo krátce **výroková formule**) je každá posloupnost symbolů z jazyka výrokové logiky, která vznikne aplikací následujících pravidel:

1. Každá prvotní formule tvořená logickými spojkami, symboly a/nebo závorkami je výroková formule.
2. Jsou-li $E$ a $F$ výrokové formule, pak jsou i $\neg E,(E \wedge F),(E \vee F),(E \Rightarrow F),(E \Leftrightarrow F)$ výrokové formule.
- Každý řetězec symbolů sestavený podle pravidel 1. a 2. v konečně mnoha krocích je formule výrokové logiky.

## Splnitelnost formulí

Buď $F$ výroková formule a ohodnocení $v$, řekneme, že je:

- <u>**tautologie**</u> $\Leftrightarrow$  $\forall v: v(F) = 1$
    - např. $\lnot A \lor A$ (výrok je vždy pravdivý)
- <u>**splnitelná</u> $\Leftrightarrow$ $\exist{v}: v(F) = 1$**
    - např.  $A \land B$ (pro $A = 1 \land B = 1)$
- <u>**kontradikce**</u> $\Leftrightarrow$ $\forall{v(F)}: v(F) = 0$
    - např. $\lnot A \land A$ (výrok je vždy nepravdivý)

## Logická ekvivalence a důsledek

![Image](/assets/img/statnice-bi-spol-21-7-3.png)

![Image](/assets/img/statnice-bi-spol-21-7-4.png)

## Univerzální systém logických spojek (USLS)

### Definice

Množina logických spojek tvoří **univerzální systém**, právě když ke každé formuli existuje logicky ekvivalentní formule, která obsahuje pouze tyto spojky.

### Příklad triviálních USLS

![Image](/assets/img/statnice-bi-spol-21-7-5.png)

### Příklad dvouprvkových USLS

![Image](/assets/img/statnice-bi-spol-21-7-6.png)

#### Důkaz

![Image](/assets/img/statnice-bi-spol-21-7-7.png)

## Konjunktivní a disjunktivní normální tvar

### Kontext

#### Literál

Výroková formule je **literál**, je-li prvotní formulí nebo negací prvotní formule.

### **Disjunktivní normální tvar (DNT)**

Disjunkce ($\lor$ ) konjunkcí ($\land$) literálů

např. $(A ∧ ¬B) ∨ (C ∧ D)$

**<u>Formální definice</u>**

Výroková formule je

- **implikant**, je-li literálem nebo konjunkcí několika literálů.
- v **disjunktivním normálním tvaru (DNT)**, je-li implikantem nebo disjunkcí několika implikantů.
- <u>**Využití**</u>
    - Ukazuje **kdy** je formule **pravdivá** – každá konjunkce představuje jednu „úspěšnou kombinaci“.
    - Pomáhá při testování, zda je formule **tautologie** (všechny kombinace musí pokrýt celý pravdivostní prostor).

**<u>Příklad</u>**

![Image](/assets/img/statnice-bi-spol-21-7-8.png)

### Konjunktivní normální tvar (KNT)

Konjunkce ($\land$) disjunkcí ($\lor$) literálů

např. $(A ∨ ¬B) ∧ (C ∨ D ∨ ¬E)$

**<u>Formální definice</u>**

Výroková formule je

- **klausule**, je-li literálem nebo disjunkcí několika literálů.
- v **konjunktivním normálním tvaru** **(KNT)**, je-li klausulí nebo konjunkcí několika klausulí.
- <u>**Využití**</u>
    - Pomáhá zjišťovat, **za jakých podmínek je formule nepravdivá**
    - Používá se pro **řešení SAT problému.**
    - Vstupní formát pro **SAT solvery** a jiné algoritmy v logice a informatice.

**<u>Příklad</u>**

![Image](/assets/img/statnice-bi-spol-21-7-9.png)

### Proč říkáme implikantu implikant (DNT) a klausuli klausule (KNT)?

Formule v DNT je implikantem nebo jejich disjunkcí. Tedy, aby byla celá formule pravdivá, stačí, aby byl pravdivý alespoň jeden z implikantů. Každý implikant tedy svou pravdivostí **implikuje** pravdivost celé formule, proto **implikant**.

Na druhou stranu, aby formule v KNT byla pravdivá, musí být pravdivá každá **klausule**. Každá klausule je tak vlastně podmínkou nutnou. To je v souladu s tím, že slovo klausule (či klauzule) má i mimo matematiku význam obecně omezující podmínky, výhrady či doložky 
(například v právu).

## Úplný DNT a KNT

### Úplný DNT

Formule je ve **úplném disjunktivním normálním tvaru**, pokud je:

1. DNT
2. každá konjunkce obsahuje **všechny literály právě jednou**.

např. $(A \wedge \neg B \wedge C) \vee (\neg A \wedge B \wedge \neg C)$

#### Formální definice

**minterm formule $F$**

Implikant formule $F$, který obsahuje všechny prvotní formule vyskytující se v $F$ právě jednou

**Úplný disjunktivní normální tvar (ÚDNT)**

Formule $F$ je v ÚDNT, právě když je mintermem nebo disjunkcí logicky neekvivalentních mintermů

### Úplný KNT

Formule je ve **úplném konjunktivním normálním tvaru**, pokud je:

1. KNT
2. každá disjunkce obsahuje všechny literály právě jednou

např. $(A∨B)∧(A∨¬B)∧(¬A∨B)∧(¬A∨¬B)$

#### Formální definice

**maxterm formule $F$**

- klausule formule $F$, která obsahuje všechny prvotní formule vyskytující se v $F$ právě jednou.

**Úplný konjunktivní normální tvar (ÚKNT)**

Formule $F$  je v ÚKNT, právě když je maxtermem nebo konjunkcí logicky neekvivalentních maxtermů
