---
lang: cs
okruh: BI-SPOL.21
predmet: BI-AAG.21
autor:
- Matěj Schrodl
reviewer:
- Štěpán Beran
priorita: 1
title: "BI-SPOL.21-1"
---
# BI-SPOL.21-1

> Regulární jazyky: Deterministické a nedeterministické konečné automaty. Determinizace konečného automatu. Minimalizace deterministického konečného automatu. Operace s konečnými automaty. Regulární gramatiky, regulární výrazy, regulární rovnice.

## Kontext

### **Jazyk**

Jazyk nad abecedou $\Sigma$ (značíme $L)$ je libovolná podmnožina množiny všech možných řetězců nad danou abecedou

$$
L \subseteq \Sigma^*
$$

Jazyk můžeme zapsat výčtem všech prvků nebo charakteristickou vlastností.

#### **Příklad**

Nechť $\Sigma = \{0,1\}$. 

1. Jazyky výčtem: $L_1 = \{\varepsilon\}$, $L_2 = \{1\}$, $L_3 = \{0, 00, 001, 10\}$
2. Jazyky charakteristickou vlastností: $L_4 = \{ w: w \in \{0,1\}^* \land |w |\space \text{mod} \space 2 = 0\}$

### Klasifikace formálních jazyků

![Image](/assets/img/statnice-bi-spol-21-1-diagram.png)

### Formální gramatika

Gramatika je prostředek pro popis jazyků, definována uspořádanou čtveřicí $G=(N,\Sigma, P,S)$, kde

- $N$ je konečná neprázdná množina neterminálních symbolů (zkr. neterminály).
    - Jedná se o pomocné proměnné reprezentující určité syntaktické celky jazyka
- $\Sigma$ je abeceda symbolů, které nazýváme terminální symboly (zkr. terminály)
    - Jedná se o abecedu jazyka generovaného gramatikou. Platí, že $N \cap \Sigma=\varnothing$.

**$P$ je konečná množina přepisovacích pravidel ve tvaru**

$$
\alpha A \beta \rightarrow \gamma
 \quad (\alpha, \beta,\gamma\in(N\cup\Sigma)^*, A \in N)
$$

- $S\in N$ je počáteční (výchozí, startovací) neterminální symbol gramatiky

<u>**Nezkracující**</u>

To znamená, že **regulární gramatika neobsahuje pravidla, která zkracují délku řetězce**. Například neobsahuje pravidla typu:

$A \rightarrow \varepsilon$

## Regulární jazyk

[Formální jazyk](/notes/formalni-jazyk/) je **regulární, jestliže ho lze** 

- generovat **regulární gramatikou**
- přijmout (ne)deterministickým konečným automatem
- popsat regulárním výrazem

Všechny výpočetní modely jsou vzájemně ekvivalentní a převoditelné. 

Tato třída jazyků je **uzavřená** pro všechny definované operace (sjednocení, průnik, rozdíl, doplněk, zřetězení, iterace).

### Příklad

$L_1 = \{ w : w \in \{0,1\}^* \land w$ obsahuje podřetězec $011 \}$

$L_2 = \{\text{a}, \text{aa}, \text{aaa}\}$

## Deterministické a nedeterministické konečné automaty

### Konečný automat

Konečný automat je jednoduchý **[výpočetní model](/notes/vypocetni-model/)**. 

- Skládá se z řídící jednotky (**stavy** a **přechodová funkce**), **read-only vstupní pásky** rozdělené do buněk a **čtecí hlavy.**

#### **Proces**

Automat se při startu nachází v počátečním stavu a čtecí hlava ukazuje na první symbol na pásce. V každém kroku automat přečte příslušný symbol a na základě jej se přesune do dalšího stavu. Čtecí hlava se posune na další symbol a celý proces se opakuje.

#### **Formální definice**

Automat je uspořádaná pětice $M = (Q, \Sigma, \delta, q_0, F)$, kde:

- $Q$  - konečná neprázdná množina stavů
- $\Sigma$ - konečná vstupní abeceda
- $\delta$  - přechodová funkce
- $q_0 \in Q$ - počáteční stav
- $F \subseteq Q$  - množina koncových stavů

**Dosažitelný stav**

Takový stav, pro který v automatu **existuje** posloupnost přechodů vedoucí z počátečního stavu právě do tohoto stavu

**Nedosažitelný stav**

Takový stav, pro který v automatu **neexistuje** posloupnost přechodů vedoucí z počátečního stavu právě do tohoto stavu. Lze je z automatu odstranit, aniž by byl změněn jazyk přijímaný daným automatem.

**Užitečný stav**

Je takový stav, pro který v automatu **existuje** posloupost přechodů vedoucí z tohoto stavu do některého z koncových stavů.

**Zbytečný stav**

Je takový stav, pro který v automatu **neexistuje** posloupost přechodů vedoucí z tohoto stavu do některého z koncových stavů. Zbytčné stavy lze z automatu odstranit aniž by byl jazyk příjmaný automatem změněn. 

Jedinou vyjímkou je případ, kdy je zbytečný počátečný stav automatu. Tím pádem jsou zbytečné či nedosažitelné i všechny zbylé stavy. V automatu lze poté nechat pouze ten počáteční(nekoncový), který je z definice zbytečný. Jazyk přijímaný tímto automatem je prázdný.

**Ekvivalentní stav**

Jsou takové stavy konečného automatu, po jejichž sloučení se nezmění jazyk přijímaný konečným automatem

### Deterministický konečný automat

Přechodová funkce $\delta$ je definována jako:

jedna dvojice (stav, vstupní symbol) může definovat pouze jeden přechod.

Jinými slovy - v každém stavu je definován pouze jeden příští stav pro daný vstupní symbol.

#### **Parciální přechodová funkce**

Přechodová funkce není definována pro všechny dvojice $Q \times \Sigma$. Pokud se automat dostane do situace, že pro daný stav nemá definován přechod → končí s chybou.

#### **Úplně určený DKA**

Přechodová funkce $\delta$ má definovány přechody pro všechny dvojice stavů $Q  \times \Sigma$.

### Nedeterministický konečný automat

Přechodová funkce je definována jako:

$\delta: Q \times \Sigma \rightarrow \mathcal{P}(Q)$

- jedna dvojice (stav, vstupní symbol) může vést do více stavů

### Good to know

1. DKA je speciálním případem NKA
2. Nedeterministický a deterministický konečný automat jsou **ekvivalentní ve výpočetní síle**
    
    → Oba druhy přijímají regulární jazyky.
    
3. Každý NKA lze převést na ekvivalentní DKA.

## Determinizace konečného automatu

Determinizace je metoda sloužící k převodu NKA na DKA. Determinizace funguje na principu **podmnožinové konstrukce**.

### **Předpoklad**

Determinizace předpokládá na svém vstupu NKA:

1. bez $\varepsilon$-přechodů
2. s jedním počátečním stavem

> [!info]
>
> $\varepsilon$-přechody i více počátečních stavů se dá z NKA odstranit

### **Podmnožinová konstrukce**

Postupně vytváříme všechny možné podmnožiny stavů, ve kterých se NKA může nacházet a ty následně prohlásíme za stavy ekvivalentního DKA.

(Ekvivalentní DKA může mít až $2^n$  stavů původního NKA.)

### Ukázka

![Image](/assets/img/statnice-bi-spol-21-1-1.jpg)

## Minimalizace deterministického konečného automatu

<u>Minimální DKA pro jazyk $L$</u>  = DKA s nejmenším možným počtem stavů příjímající jazyk $L$.

- pro každý regulární jazyk **existuje unikátní** minimální DKA

Tento automat tedy neobsahuje:

1. **nedosažitelné stavy**
2. **zbytečné stavy** 
3. **ekvivalentní stavy**

> [!warning]
>
> Výjimka - minimální DKA přijímající prázdný jazyk má jeden stav jenž je z definice zbytečný viz Zbytečný stav .

### Převedení DKA na minimální DKA

1. Z automatu odstraníme všechny **nedosažitelné** stavy
2. Z automatu odstraníme všechny **zbytečné** stavy
3. V automatu sloučíme všechny **ekvivalentní** stavy

Je důležité zachovat tuto sekvenci, při jejím nedodržení mohou pak vznikat již odstraněné stavy znovu (zbytečné, nedosažitelné).

#### Algoritmy na odstranění

1. <u>**Nedosažitelné stavy**</u>
    - BFS algoritmus s kořenem v počátečním stavu
2. <u>**Zbytečné stavy**</u> 
    - BFS algoritmus s kořenem v koncovém stavu (s obrácenými hranami)
3. <u>**Ekvivalentní stavy**</u>
    - nejsložitější
    1. Stavy se rozdělí do dvou skupin - **koncové** a **nekoncové**
        
        → stavy přejmenuje podle toho do jaké skupiny patří
        
    2. Doplníme přechodovou tabulku a ohledem na nové pojmenování
    3. Zkontrolujeme zda všechny stavy v rámci jedné skupiny mají shodné přechody
        - ne → vytvoříme pro tento stav novou skupinu

        **ano → ponecháme stav ve stejné skupině**

    Krok iii. opakujeme do té doby, než se rozdělení stavů nezmění (zůstane stejné)
    
    **Ekvivalentní jsou po té stavy, které zůstaly ve stejné skupině.**
    
    <u>**Příklad**</u>
    
    ![Image](/assets/img/statnice-bi-spol-21-1-2.jpg)
    
    ![Image](/assets/img/statnice-bi-spol-21-1-3.jpg)
    

## Operace s konečnými automaty

- DKA i NKA jsou uzavřené vůči všem zmíněným operacím
- předpokladem je stejná $\Sigma$ pro oba automaty

![Image](/assets/img/statnice-bi-spol-21-1-4.jpg)

Uvažujme tyto dva plně určené DKA (A, B)

### Sjednocení

Pro dva KA $M_1$ a $M_2$ zkonstruujeme KA přijímající sjednocení jazyků $L(M_1)$ a $L(M_2)$, tedy $L(M_1) \cup L(M_2)$, následovně:

- pomocí $\varepsilon$-přechodů
    - vstupní automaty: NKA, NKA s $\varepsilon$-přechody, DKA
- jako NKA s více počátečními stavy
    - vstupní automaty: NKA, NKA s $\varepsilon$-přechody, DKA
- pomocí paralelní činnosti
    - vstupní automaty: úplně určené DKA, úplně určené NKA

![Image](/assets/img/statnice-bi-spol-21-1-5.jpg)

$\varepsilon$-přechody

![Image](/assets/img/statnice-bi-spol-21-1-6.jpg)

NKA s více počátečními stavy

![Image](/assets/img/statnice-bi-spol-21-1-7.jpg)

Paralelní činnost

### Průnik

Pro dva KA $M_1$ a $M_2$ zkonstruujeme KA přijímající $L(M_1) \cap L(M_2)$, pomocí:

- paralelní činnosti
    - vstupní automaty: NKA, DKA

### Doplněk jazyka

Při KA $M_1$ zkonstruujeme KA přijímající $\overline{L(M_1)}$ pomocí:

- prohození koncových a nekoncových stavů
    - vstupní automaty: úplně určený DKA

### Rozdíl

Pro dva KA $M_1$ a $M_2$ zkonstruujeme KA přijímající $L(M_1)\backslash L(M_2)$, pomocí:

- využítí vztahu $L(M_1) \backslash L(M_2) = L(M_1) \cap \overline{L(M_2)}$

### Součin (zřetězení)

Pro dva KA $M_1$ a $M_2$ zkonstruujeme KA přijímající $L(M_1) \cdot L(M_2)$, pomocí:

- $\varepsilon$-přechodů
    - vstupní automaty: NKA, NKA s $\varepsilon$-přechody, DKA

### Iterace

Pro KA $M_1$ zkonstruujeme KA přijímající $L(M_1)^*$, pomocí:

- zavedení nového počátečního stavu a $\varepsilon$-přechodů
    - vstupní automaty: NKA, NKA s $\varepsilon$-přechody, DKA

## Regulární gramatiky

Regulární gramatika je uspořádaná čtveřice $G = (N, \Sigma, P, S)$, kde pravidla $P$ jsou tvaru:

$$
A \rightarrow a \lor A \rightarrow aB; (a \in \Sigma \land A,B \in N)
$$

> [!warning]
>
> Jedinou povolenou výjímkou z těchto pravidel je pravidlo $S \rightarrow \varepsilon$. Toto pravidlo se v regulární gramatice může vyskytnout za předpokladu, že ze se počáteční neterminál $S$ **nevyskytuje na pravé straně** žádného pravidla

Regulární gramatika je **nezkracující** a je vždy zároveň **bezkontextová**, **kontextová** i **neomezená**.

## Regulární výrazy

Jeden ze způsobů, jak popisovat třídu regulárních jazyků.

Regulární výraz (RV) definujeme rekurzivně nad abecedou $\Sigma$ takto:

- $\varnothing$ - výraz popisující prázdný jazyk (neobsahuje žádné řetězce)
- $\varepsilon$ - výraz popisující jazyk obsahující **prázdný řetězec**
- $a \in \Sigma$ - výraz popisující jazyk obsahující jeden řetězec s jedním symbolem $a$
- Jsou-li $x,y$ RV nad $\Sigma$, pak $(x+y),(x\cdot y),(x)^*$ jsou také RV

Regulární výrazy (regex) se používají hlavně **v `programování` resp. textovém zpracování**.

### Hodnota (jazyk) regulárního výrazu

Hodnota vyjadřuje regulární jazyk, který daný regulární výraz popisuje. 

Formálně se definuje hodnota RV takto:

- $h(\varnothing) = \varnothing$ (prázdný RV reprezentuje prázdný jazyk)
- $h(\varepsilon) = \{\varepsilon\}$ (jazyk obsahující prázdný symbol)
- $h(a) = \{a\}$ (jazyk obsahující prvek $a$)
- $h(x+y) = h(x) \cup h(y)$, kde $x,y$  jsou RV
- $h(x \cdot y) = h(x) \cdot h(y)$, kde $x,y$ jsou RV
- $h(x^*) = (h(x))^*$, kde $x$ je RV

### Příklady

$h(a) = \{a\}$

$h((a+b)bb) = h(a+b)h(b)h(b) = (h(a) \cup h(b))h(b)h(b) = \{abb, bbb\}$

$h((a^* + b)^* + \varepsilon) = \{w : w \in \{a,b\}^*\}$

## Regulární rovnice

Regulární rovnice dělíme na dva typy ($\alpha, \beta$ jsou známé RV, $x$ je neznámý RV):

1. **levá regulární rovnice**
    - tvar: $x = x\alpha + \beta$
    - rešení: $x = \beta \alpha^*$
2. **pravá regulární rovnice**
    - tvar: $x = \alpha x + \beta$
    - řešení: $x = \alpha^*\beta$
