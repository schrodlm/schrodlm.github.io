---
lang: cs
okruh: BI-SPOL.21
predmet: BI-AAG.21
autor:
- Matěj Schrodl
reviewer:
- Štěpán Beran
priorita: 1
title: "BI-SPOL.21-2"
---
# BI-SPOL.21-2

> Bezkontextové jazyky: Bezkontextové gramatiky, zásobníkové automaty a jejich varianty. Modely syntaktické analýzy bezkontextových jazyků.

## Bezkontextové jazyky

- Jazyky, kde je třeba **pamatovat určité struktury** (např. závorky, symetrie).

[Formální jazyk](/notes/formalni-jazyk/) je bezkontextový, právě když:

- jej lze generovat bezkontextovou gramatikou.
- je přijímán nedeterministickým zásobníkovým automatem

### Uzavřené pro operace

- sjednocení
- zřetězení
- iterace

### Neuzavřené pro operace

- průnik
- doplněk
- rozdíl

→ pokud tedy provedeme např. průnik nad dvěma bezkontextovými jazyky, výsledný jazyk nemusí být bezkontextový

### Praxe

- **Syntaxe programovacích jazyků**: parsování, kompilace (např. jazyk C je popsán bezkontextovou gramatikou).
- **Jazykové analyzátory (parsery)**: LL, LR, LALR – využívají CFG

### Příklad neuzavřené operace

Představme si dva bezkontextové jazyky:

- $L_1 = \{ a^n b^n c^m \mid n \geq 0, m \geq 0 \}$
- $L_2 = \{ a^m b^n c^n \mid m \geq 0, n \geq 0 \}$

Oba jsou bezkontextové (dají se popsat BKG), protože:

- V $L_1$ se sleduje rovnost počtu $a$  a $b$, ale $c$ je volné
- V $L_2$ se sleduje rovnost počtu $b$  a $c$ ale $a$ je volné

Jejich průnik je pak:

$L = L_1 \cap L_2 = \{ a^n b^n c^n \mid n \geq 0 \}$

Tento jazyk ale **není bezkontextový** (je známý příklad z důkazu pomocí Pumping lemmatu pro CFL), protože vyžaduje, aby **tři části byly stejně dlouhé**, což si zásobníkový automat nedokáže pamatovat najednou.

## Bezkontextové gramatiky

Bezkontextová gramatika je uspořádaná čtveřice $G = (N, \Sigma, P, S)$, kde pravidla $P$ jsou tvaru:

$$
A \rightarrow a
; \space \space \space \space a \in (N \cup \Sigma)^* \land A \in N
$$

Bezkontextová gramatika je vždy zároveň neomezená.

> [!warning]
>
> Nemusí být vždy kontextová, protože **bezkontextová gramatika může být zkracující**, zatímco kontextová nikoliv.

### Příklad

Následující jazyk obsahuje stejně mnoho $a$ jako $b$, následovaný libovolným počtem $c$.

$L_1 = \{ a^n b^n c^m \mid n \geq 0, m \geq 0 \}$

<u>**Gramatika**</u>

$G_1 = (N, \Sigma, P, S)$

- $N = \{S,A,C\}$
- $T= \{a,b,c\}$
- Počáteční symbol: $S$
- Pravidla:
    - $S \rightarrow A C$
    - $S \rightarrow a Ab \space |\space \varepsilon$
    - $C \rightarrow c C \space | \space \varepsilon$

### Víceznačnost

- Gramatika je víceznačná, pokud existuje aspoň jeden řetězec, který má **více než jeden derivační strom**.
- Některé jazyky, které jsou **víceznačné,** lze přepsat na jednoznačnou gramatiku.

## Zásobníkové automaty

Zásobníkový automat si můžeme intuitivně představit jako konečný automat se zásobníkem.

- konečný automat nemá paměť, je si vědom jen stavu, ve kterém se momentálně nachází, zatímco zásobníkový automat může k ukládání informací využít zásobník.

#### Formální definice

Formálně definujeme zásobníkový automat jako uspořádanou sedmici:

$$
R = (Q, \Sigma, G, \delta, q_0, Z_0, F)
$$

- $Q$ - konečná neprázdná množina stavů
- $\Sigma$  - konečná vstupní abeceda
- $G$  - konečná neprázdná abeceda zásobníku
- $\delta$ - přechodová funkce, definována jako $Q \times (\Sigma \cup \{\varepsilon\}) \times G^* \rightarrow Q \times G^*$
- $q_0 \in Q$ - počáteční stav
- $Z_0 \in G$ - počáteční symbol zásobníku
- $F \subseteq Q$  - množina koncových stavů

![Image](/assets/img/statnice-bi-spol-21-2-diagram.png)

Zásobníkové automaty opět dělíme na:

1. nedeterministické 
2. deterministické

> [!warning]
>
> Narozdíl od KA, kde byly NKA i DKA výpočetně ekvivalentní, u zásobníkového automatu toto neplatí. **NZA je výpočetně silnější než DZA.**

Nedeterministický zásobníkový automat **rozpoznává právě množinu bezkontextových jazyků** (každou bezkontextovou gramatiku lze převést na nedeterministický zásobníkový automat).

**Vrchol zásobníku**

Protože jsou položky na zásobníku symboly a ne řetězce, musíme při ukládání řetězců na zásobník rozhodnout, zda začneme budeme ukládat symboly **zleva** nebo **zprava**

- **vrchol vlevo** - v řetězci mapujeme na vrchol zásobníku symbol nejvíce nalevo
- **vrchol vpravo** - v řetězci mapujeme na vrchol zásobníku nejvíce vpravo

**Rozdělení podle příjímaní vstupu**

Zásobníkové automaty dále rozdělujeme na dva typy podle způsobu přijímání vstupu

1. ZA příjímající přechodem do koncového stavu
2. ZA příjímající s prázdným zásobníkem

## Modely syntaktické analýzy bezkontextových jazyků

### Kontext

#### Derivace

**Derivace** je proces, při kterém přepisujeme neterminály podle přepisovacích pravidel, abychom získali řetězec tvořený pouze terminály

#### Levá derivace

Taková derivace, která v každém kroku rozkladu nahrazuje vždy **nejlevější neterminál**

<u>**Příklad**</u>

$S \Rightarrow AB \Rightarrow aAB \Rightarrow aaB \Rightarrow aabBC \Rightarrow aabbC \Rightarrow aabbc$

#### Pravá derivace

Taková derivace, která v každém kroku rozkladu nahrazuje vždy **nejpravější neterminál**

<u>**Příklad**</u>

$S \Rightarrow AB \Rightarrow AbBC \Rightarrow AbBc \Rightarrow Abbc \Rightarrow aAbbc \Rightarrow aabbc$

#### Rozklad derivace

Zjištění, jakým způsobem byl řetězec odvozen (derivován) z počátečního symbolu.

#### Levý rozklad

Levý rozklad věty $w$ v $G$ je posloupnost indexů pravidel použitých v **levé derivaci**.

![Image](/assets/img/statnice-bi-spol-21-2-1.jpg)

#### Pravý rozklad

Pravý rozklad věty $w$ v $G$ je <u>**obrácená**</u> posloupnost indexů pravidel použitých v **pravé derivaci**

![Image](/assets/img/statnice-bi-spol-21-2-2.jpg)

### Syntaktická analýza

proces, který pro danou bezkontextovou gramatiku $G$ a řetězec $w$ určí, zda $w \in L(G)$

→ pokud ano, tak získáme syntaktickou strukturu řetězce v podobě levého či pravého rozkladu

### Metody syntaktické analýzy

Oba modely využívají zásobníkový automat jako **model syntaktického analyzátoru**

#### shora dolů (top-down)

- nalezne levý rozklad dané věty v gramatice

Zásobníkový automat bude mít:

1. jeden stav
2. vrchol zásobníku vlevo
3. jazyk $L(G)$ bude přijímat s prázdným zásobníkem
4. operace budou dvou typů:
    - **expanze**
    - **srovnání**

![Image](/assets/img/statnice-bi-spol-21-2-3.jpg)

**Příklad**

Pro gramatiku $G=(\{S,A,B\}, \{a,b,c,d\},P,S)$, kde

![Image](/assets/img/statnice-bi-spol-21-2-4.png)

![Image](/assets/img/statnice-bi-spol-21-2-5.png)

![Image](/assets/img/statnice-bi-spol-21-2-6.png)

#### zdola nahoru (bottom-up)

- nalezne pravý rozklad dané věty v gramatice

Zásobníkový automat bude mít:

1. dva stavy
2. vrchol zásobníku vpravo
3. jazyk $L(G)$  bude přijímat přechodem do koncového stavu
4. operace budou tří typů:
    - **redukce**
    - **přesun**
    - **přijetí**

![Image](/assets/img/statnice-bi-spol-21-2-7.jpg)

**Příklad**

![Image](/assets/img/statnice-bi-spol-21-2-8.png)
