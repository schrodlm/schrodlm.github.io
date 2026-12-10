---
lang: cs
okruh: BI-SPOL.21
predmet:
- BI-PA1.21
- BI-AG1.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 4
title: "BI-SPOL.21-20"
---
# BI-SPOL.21-20

> Časová a paměťová složitost algoritmů. Algoritmy vyhledávání (sekvenční, půlením intervalu), slučování a řazení (BubbleSort, SelectSort, InsertSort, MergeSort, QuickSort). Dolní mez složitosti řazení v porovnávacím modelu. Řazení v lineárním čase.

## Časová a paměťová složitost algoritmů

Asymptotická složitost funkce nám umožňuje porovnávat jednotlivé algoritmy.

**Časová** složitost popisuje jak **doba zpracování** škáluje vzhledem k velikosti vstupů.

**Paměťová** složitost popisuje jak **využití paměti** škáluje ****vzhledem k velikosti vstupů.

Pro popis složitosti se využívají formální důkazy, například indukcí.

Velikost vstupu může být počet prvků, velikost čísla, počet vrcholů resp. hran grafu, atd.

### Časová složitost

Časová složitost je funkce $T(n)$ vyjadřující počet elementárních operací, které algoritmus provede v závislosti na velikosti vstupních dat $n$. Mezi elementární operace patří aritmetická operace, přiřazení hodnoty, porovnání dvou hodnot, skoky.

Cílem je pochopit řád růstu funkce $T(n)$, její asymptotickou (nebo [amortizovanou](/notes/amortized-complexity/)) složitost.

### Paměťová složitost

Funkce která pro danou velikost vstupu $n$ udává maximální množství elementárních paměťových buněk, které algoritmus použije. Elementární buňka může být proměnná typu `int`, `float` nebo pointer.

V modelu RAM se měří rozdíl mezi nejvyšší a nejnižší adresou paměti. Paměť zabraná vstupem se většinou nepočítá.

### Asymptotická složitost

**Asymptotická horní mez $\mathcal O$ (Big O Notation)**

> Definice:
> 
> 
> Funkce $f(n)$ je třídy $\mathcal O(g(n))$, jestliže existuje kladná reálná konstanta $c$ a přirozené $n_0$ takové, že pro všechna $n≥n_0$ platí $|f(n)|≤c⋅|g(n)|$. 
> 

Popisuje asymptotický horní odhad.

Udává, že funkce f(n) neroste rychleji než g(n). 

Obvykle se používá pro nejhorší případ.

**Asymptotická dolní mez $\Omega$**

> Definice:
> 
> 
> Funkce $f(n)$ je třídy $\Omega(g(n))$, jestliže existuje kladná reálná konstanta $c$ a přirozené $n_0$ takové, že pro všechna $n≥n_0$ platí $|f(n)|≥c⋅|g(n)|$. 
> 

Popisuje asymptotický dolní odhad.

Udává, že funkce f(n) neroste pomaleji než g(n). 

Obvykle se používá pro nejlepší případ.

**Asymptoticky těsná mez $\Theta$**

> Definice
> 
> 
> Funkce $f(n)$ je třídy $\Theta(g(n))$, jestliže platí současně $f(n)=\mathcal O(g(n))$ a $f(n)=\Omega(g(n))$.
> 

Popisuje přesný asymptotický růst. 

Používá se pro průměrný případ nebo když nejlepší i nejhorší případ mají stejný řád růstu.

**Asymptoticky striktní horní mez $\mathcal o$**

> Definice
> 
> 
> Funkce $f(n)$ je třídy  $\mathcal o(g(n))$, jestliže pro každou konstantu $c>0$ existuje přirozené $n_0$ takové, že pro všechna $n≥n_0$ platí, že $|f(n)|≤c\cdot |g(n)|$.  
> 

Znamená, že f(n) roste asymptoticky pomaleji než g(n).

### Výpočetní model RAM (Random Access Machine)

Teoretický stroj RAM.

- Paměť - pole celočíselných buněk adresované celými čísly. Každá buňka pojme jedno celé číslo.
- Program - konečná posloupnost sekvenčně prováděných instrukcí
    - Aritmetické instrukce
    - Řídící instrukce - Skoky (`goto`) podmíněné skoky (`if <podminka> then <instrukce>`)
    - Operandy
        - Literál - konstanta v instrukci
        - Přímo a nepřímo adresovaná buňka

        **Registry**

    Časová složitost v RAM - počet provedených instrukcí
    
    Paměťová složitost v RAM - rozdíl mezi nejvyšší a nejnižší adresou paměti
    

## Algoritmy vyhledávání

### Sekvenční

Prochází prvky kolekce a porovnává je s hledanou hodnotou

- **Časová složitost:**
    - **Nejlepší případ: O(1)** (prvek na první pozici).
    - **Průměrný případ: O(n)** (průměrně n/2 porovnání).
    - **Nejhorší případ: O(n)** (prvek na konci nebo chybí).
- **Paměťová složitost: O(1)** (konstantní množství pomocné paměti).
- **Použití:** Malé nebo nesetříděné kolekce.

![Image](/assets/img/statnice-bi-spol-21-20-1.png)

### Půlením intervalu (Binary search)

Algoritmus rozděl a panuj

Opakovaně dělí interval hledání na polovinu a porovnává s prostředním prvkem a podle něho navštěvuje levou nebo pravou polovinu.

- **Předpoklad:** Data musí být setříděná.
- **Časová složitost: $O(\log n)$** (nejlepší, průměrný i nejhorší případ).

**Použití: Velké, setříděné, statické nebo málo se měnící kolekce.**

![Image](/assets/img/statnice-bi-spol-21-20-2.png)

### ➕ QuickSelect

Algoritmus pro výběr $k$-tého nejmenšího prvku v neseřazeném poli.

> **Idea algoritmu**
> 
> - vybereme tzv. **pivota** - prvek pomocí kterého budeme pole dělit
>     - jako **pivota** náhodně volíme prvek a ověřujeme, že jde o **skoromedián**.
> - Neseřazené pole můžeme rozdělit na prvky menší než pivot $L$, větší než pivot $R$ a ty jemu rovné $P$.
>     - Jeslitže je $k \le |L|$ hledaný prvek je $k$-tý nejmenší v $L$
>     - Jestliže je $k>|L| \land k\le |L| + |P|$, je $k$-tý prvek pivot.
>     - Jestliže je $k \gt |L|+|P|$ je hledaný prvek $k:=k-|L|-|P|$-tým  nejmenším prvkem v $R$.

**Časová složitost**

> Střední hodnota vykonaných operací algoritmem QuickSelect s náhodným výběrem pivota je $\mathcal{O}(n)$.
> 
> - Důkaz
>     - Rozdělíme běh algoritmu na jednotlivé fáze zanoření rekurze.
>     - V každé fázi náhodně volíme pivota a za lineární čas ověřujeme, že jde opravdu o pivota. Následně v lineárním čase rozdělujeme vstupní pole na části $L, R, P$ a jestliže neskončíme, přejdeme do další fáze s novým vstupem $L$ anebo $R$.
>     - Během každé fáze však nejméně $1/4$ prvků zahodíme.
>     - V $i$-té fázi tedy na vstupu bude nejvýše $(3/4)^{i-1}\cdot n$ prvků.
>     - Definujemee náhodnout veličinu $T_i:=$ počet výpočetních operací vykonaných na $i$-té fázi.
>         - $E(T_i)\le (3/4)^{i-1}\theta(n) \cdot E(\#$počet pokusů hledání skoromediánu$)$
>             - $E(T_i)\le (3/4)^{i-1}\theta(n) \cdot 2$
>     - Náhodná veličina celkového počtu operací $T$ je tedy $T = T_1+T_2+\dots,+T_l$, kde $l=\theta(\log n)$.
>     - Podle věty o linearitě středních hodnot je
>         - $E(T)=E(T_1)+\dots+E(T_l)\le\sum_{i=1}^l{E(T_i)} = \sum_{i=1}^l{(3/4)^{i-1}\theta(n)} \le \theta(n)$
>     - Takže i při nejhorším případě výběru skoromediánu je časová složitost ve střední hodnotě $\mathcal{O}(n)$. $\square$
- Volba **pivota** jako **skoromedián.**
    - Ideálním pivotem je medián, ale zjištění mediánu vyžaduje $\mathcal{O}(n \log n)$ operací kvůli seřazení pole, což bychom mohli udělat už na začátku a nemuseli bychom medián hledat.

        **Nejbližším prvkem s podobnou vlastností je skoromedián.**

    > **Skoromedián** je prvek, který leží kdekoliv v prostředních dvou čtvrtinách seřazené posloupnosti.
    > 
    > - Skoromedián tedy bude mít nalevo i napravo nejvýše $3/4 \cdot n$  prvků.
    >     - Pro nalezení skoromediánu je potřeba projít celé pole a ověřit pravdivost tvrzení.
    >     - Hledání skoromediánu tedy bude trvat $\mathcal{O}(n)$.
    - Velikost vstupu bude také exponenciálně klesat, protože minimálně $3/4$ vstupu vždy zahodíme.
        - $\mathcal{O}(n) + \mathcal{O}(3/4\cdot n) + \mathcal{O}((3/4)^2\cdot n) + \dots + \mathcal{O}(1)$
        - což je opět geometrická řada se součtem $\mathcal{O}(n)$
    - Pivota tedy volíme náhodně za $\mathcal{O}(1)$  a za $\mathcal{O}(n)$ ověříme že je skoromedián. Pokud prvek není skoromedián, volíme jiného dokud nenajdeme skoromedián.
        - Pravděpodobnost, že se strefíme do skoromediánu je minimálně $1/2$.
        - ve střední hodnotě budeme potřebovat 2 pokusy. (1/p - viz BI-PST a geometrické rozdělení)

## Slučování a řazení

**Charakteristiky řadících algoritmů**

**In-place -** Algoritmus řadí data uvnitř původního pole bez vytváření kopie

**Stabilita** - Zachovává pořadí prvků se stejnou hodnotou podle jejich původního pořadí ve vstupu

**Datová citlivost** - Algoritmus reaguje na (částečně) seřazená data a řadí je rychleji

### SelectSort

> Pole rozdělíme na levou seřazenou a pravou neseřazenou část. Procházíme neseřazenou část a vybíráme prvek s nejnižší hodnotou a prohodíme ho s prvním prvkem neseřazené části.
> 
- Řadí pole v časové složitosti $\mathcal{O}(n^2)$ a je **in-place, nestabilní a datově necitlivý**.

### InsertSort

> Rozdělujeme pole na levou seřazenou a pravou neseřazenou. Vybíráme vždy první prvek neseřazené části a vkládáme ho na správnou pozici do seřazené části.
> 
- Řadí pole v časové složitosti $\mathcal{O}(n^2)$ a je **in-place, stabilní a datově citlivý**.

### BubbleSort

> Řazení probubláváním větších prvků doprava.
> 
> - Postupně zleva doprava se porovnávají dvojice sousedních prvků
> - Pokud jsou prvky dvojice v nesprávném pořadí, prohodí se.
> - Po prvním průchodu bubliny se největší prvek dostane na poslední místo.
> - Celý postup se opakuje nejvýše (n − 1)-krát: pokaždé se seřazená podposloupnost vpravo prodlouží o jednu pozici doleva.
> - Pokud se během jednoho průchodu neprohodila žádná dvojice sousedů, už se nikdy žádná neprohodí a řazení skončilo
- Řadí pole v časové složitosti $\mathcal{O}(n^2)$ a je **in-place, stabilní a datově citlivý**.
    - (Datově citlivý protože končí jakmile už je pole seřazeno.)

### Merge sort

Základní řadící algoritmus pracující metodou rozděl a panuj.

> Vždy rozdělujeme neseřazenou posloupnost na dvě podposloupnosti (o velikosti $\lfloor n/2\rfloor$ a $\lceil n/2\rceil$), na které rekurzivně zavoláme mergesort. Výsledky těchto volání poté slejeme pomocí klasického algoritmu slití seřazených posloupností. Basecase algoritmu je jeden prvek, který je seřazen triviálně.
> 

**Časová složitost**

> Časová složitost algoritmu Merge sort je $\mathcal{O}(n\log n)$
> 
- Důkaz
    - Rozdělení posloupnosti a následné slití trvá $c\cdot n$
    - Algoritmus se dvakrát volá na poloviční velikost vstupu
        - $T(1)=1$
        - $T(n)=2\cdot T(n/2)+c\cdot n$, kde c je konstanta
        - …
        - následně pro k rozbalení platí, že
        - $T(n)=2^k\cdot T(n/2^k) + k\cdot c\cdot n$
        - Víme, že rekurze se zastaví až když $n/2^k=1$, čili $k=\log n$
            - $T(n) = 2^{\log n}\cdot T(1) + \log n \cdot c \cdot n$ a platí, že $2^{\log n} = n^{\log 2}$
            - takže platí, že $T(n) = \mathcal{O}(n)+\mathcal{O}(n\log n) = \mathcal{O}(n\log n)$

### QuickSort

Idea algoritmu je podobná jako u QuickSelect, čili pole dělíme na $L,R,P$ vůči pivotovi.

> Algoritmus QuickSort dělí pole na tři části podle vztahu k pivotovi. Pivota volíme jako skoromedián.
> 
> - Basecase jednoho prvku je vyřešen sám o sobě a pouze ho vrátíme.
> - Prvky větší než pivot uložíme do $R$, prvky menší do $L$ a rovny do $P$.
> - Následně voláme QuickSort na podmnožiny $L$ a $R$. $S$ je seřazena sama od sebe.
> - Následně zapojíme pole L, P a R za sebe v tomto pořadí, což nám vydá výslednou posloupnost.
- Časová složitost
    - Analýza stromu rekurzivních volání
        - V koření SRV bude všech n prvků na první hladině dva vrcholy s levou a pravou částí, na druhé hladině levá a pravá část těchto částí, atd, až do listů, kde je triviální posloupnost jednoho prvku.
        - Součet všech prvků v každé hladině je n.
            - Velikost podproblémů klesá exponenciálně: na $i$-té hladině bude velikost většího z $L,R$ nejvýše $(3/4)^{i}\cdot n$.
        - Rozkládání a spojování částí je za lineární čas.

        **Na jedné hladině tedy alogirtmus stráví $\mathcal{O}(n)$ času.**

    - Analýza časové složitosti algoritmu
        - Z analýzy SRV víme, že počet prvků podproblému na $i$-té hladině SRV klesá exponenciálně.
        - Z toho plyne, že SRV bude mít nejvýše $\mathcal{O}(\log_{4/3}n)$ hladin. $\mathcal{O}(\log n)$
        - Na každé hladině provedeme celkem $\mathcal{O}(n)$ operací, takže celková časová složitost bude $\mathcal{O}(n \log n)$
    - Důkaz časové složitosti
        - Uvažujme vstupní posloupnost $X = x_1,\dots,x_n$ a výstupní posloupnost $Y=y_1,\dots,y_n$
        - Jelikož jako pivota volíme náhodný prvek posloupnosti, je porovnání $y_i$  a $y_j$náhodný jev.
        - Pro $1 \le i \lt j \le n$ zavedeme náhodnou veličinu $C_{ij}$ tak, že:

            **$C_{i,j} := \begin{cases}1\ - pokud\ během \ řazení\ došlo\ k\ porovnání \ y_i\ s \ y_j\\ 0 \ - jinak \end{cases}$**

            > Pro $1 \le i \lt j \le n$ platí, že $E(C_{ij})=P(C_{ij}=1)=2/(j-i-1)$
            > 
            > - Důkaz
            >     - K porovnání prvků $y_i$ a $y_j$ může dojít pouze pokud jeden z nich je vybrán jako pivot.
            >         - Zároveň ale musí platit, že žádný z prvků $y_{i+1},\dots,y_{j-1}$ nebyl vybrán jako pivot, protože jinak by byly $y_i$ a $y_j$ v různých podposloupnostech.
            >         - Jestliže je jeden z nich vybrán jako pivot, už nikdy nedojde k jejich porovnání, protože budou v rozdílných podposloupnostech.
            >     - $C_{ij}=1$ právě tehdy, když se z prvků $y_i,y_{i+1},\dots,y_j$ stane pivotem první **buď** $y_i$ **nebo** $y_j$
            >     - Protože pivota vybíráme náhodně, může být každý z prvků $y_i,\dots,y_j$ vybrán se stejnou pravděpodobností $1/(j-i+1)$
            >         - Proto $P(C_{ij}=1) = 2/(j-i+1)$
        - Náhodná veličina $C$ reprezentuje celkový počet všech porovnání provedených během QuickSortu. $C = \sum_{1\le i\lt j\le n} C_{ij}$
        - Pro střední hodnotu $C$ platí, že $E(C) = \sum_{1\le i\lt j\le n} \frac{2}{j-i-1}$
            - Substitucí a přeindexováním dostaneme, že $2\sum_{d=1}^{n-1} \sum_{i=1}^{n-d}\frac{1}{j-i-1}$
            - Pomocí odhadu zjišťujeme, že
                - $E(C)\lt2\sum_{d=1}^{n-1} \sum_{i=1}^{n-1}\frac{1}{j-i+1} =2(n-1)\cdot\sum_{d=1}^{n-1}\frac{1}{d+1}\lt2n\sum_{d'=2}^{n}\frac{1}{d'}$
                - což je harmonická řada, která konverguje k $2n\cdot\mathcal{O}(\log n)$, čili  $E(C) \lt \mathcal{O}(n\log n)$.

                    **Důkaz součtu harmonické řady vynechávám, viz MA2.**

| **Algoritmus** | **Čas. slož. (Průměr)** | **Čas. slož. (Nejhorší)** | **Pam. slož. (Pomocná)** | **Stabilita** | **In place** | **Dat. citlivost** |
| --- | --- | --- | --- | --- | --- | --- |
| Selectsort | $Θ(n^2)$ | $Θ(n^2)$ | $Θ(1)$ | Ne | Ano | Ne |
| Bubblesort | $Θ(n^2)$ | $Θ(n^ 2)$ | $Θ(1)$ | Ano | Ano | Ano |
| Insertsort | $Θ(n^2)$ | $Θ(n^2)$ | $Θ(1)$ | Ano | Ano | Ano |
| Mergesort | $Θ(n\log n)$ | $Θ(n\log n)$ | $Θ(n)$ | Ano | Ne | Ne |
| Quicksort | $Θ(n\log n)$ | $Θ(n^2)$ | $Θ(\log n)$ | Ne | Ano | Ano |

## Dolní meze složitosti problémů řazení

> Předpoklady modelu stanovení dolní meze problému.
> 
> - Algoritmy pracují v modelu RAM, takže mohou pouze porovnávat dva prvky a případně přesouvat.
> - Porovnání $cmp(a_i,a_j)$ je binární operace, která v konstantním čase odpoví zda $a_i<a_j$, $a_i>a_j$ anebo $a_i=a_j$
> - Uvažujeme pouze deterministické algoritmy.

### Dolní mez složitosti problému řazení

> Problém řazení posloupnosti.
> 
> - Jako vstup dostaneme posloupnost $A$ n čísel $a_1,\dots,a_n$.
> - Výstupem je permutace $A'=a'_1,\dots,a_n$ této posloupnosti $A$, pro kterou platí, že $A'=a'_1\lt\dots\lt a'_n$.

> Každý deterministický algoritmus $S$ na seřazení posloupnosti $A$ pracující v modelu RAM má časovou složitost $\Omega(n\log n)$.
> 
> - Důkaz
>     - Ukážeme, že pro každý algoritmus $S$ existuje vstup $A$, který donutí $S$ provést $\Omega(n\log n)$ porovnání,
>         - tedy že v rozhodovacím stromu $T_{S,A}$ vždy existuje cesta dlouhá $\Omega(n\log n)$
>     - Pro to je potřeba algoritmus $S$ upravit tak, že nejprve provede všechny porovnání a až na konci provede všechna přesunutí.
>     - Vnitřní prvky stromu odpovídají všem možným porovnáním $cmp(a_i,a_j)$ a jejich synové odpovídají rozhodnutí $<,>$.
>     - Listy stromu představují různé permutace vstupní množiny $A$.
>     - Těchto listů je právě $n!$ tedy i listů je $n!$, to znamená, že hloubka rozhodovacího stromu musí být $\log(n!)$, a platí, že $\log(n!)\geq\log(e\cdot\frac{n^n}{e^n})=\log e+n\cdot (\log n − \log e) = \Omega(n \log n)$. (viz DML Stirlingova formule)
>     - Proto musí existovat vstupní permutace $A$, pro kterou platí, že algoritmus $S$ musí provést $\Omega(n \log n)$ porovnání. $\square$

## Řazení v lineárním čase

### CountingSort

> CountingSort je algoritmus pro řazení čísel z množiny $\{1,\dots,r\}$. Pro řazení využívá četnost výskytu. (Histogram)
> 
- Idea algoritmu
    - Nejprve vypočteme histogram prvků vstupní posloupnosti.
    - Následně vypočteme prefixovým součtem počátky zápisu prvků vstupní množiny.
        - Postupujeme klasickým prefixovým součtem hodnot předchůdce + četnost současného prvku.
    - Poté podruhé prochází vstupní pole a pro každý prvek určí pozici na kterou bude na výstupu zapsané.
        - Při průchodu pro každý prvek s jeho výskytem zvyšujeme hodnotu v poli začátků, což udržuje konzistenci.
    - Řadí v čase $\theta(n+r)$ s paměťovou složitostí $\theta(n+r)$ a díky poli začátků je stabilní.
    - Není inplace ani datově citlivý.

**Specialita LexCountingSort**

> Umožňuje seřazení uspořádaných $k$-tic $X_1,\dots,X_n$ složených z prvků množiny $\{1,\dots,r\}$ slovníkově, neboli lexikograficky.
> 

Platí tedy, že $X\in\{1,\dots,r\}^k$ a $X_i=(x_{i,1},x_{i,2},\dots,x_{i,k})$

Funguje tak, že pro $i\in k,\dots,1$ řadíme pomocí CountingSort podle $i$

![Image](/assets/img/statnice-bi-spol-21-20-3.png)

### RadixSort

Třídí čísla (nebo řetězce) postupně podle jednotlivých "číslic" (pozic), obvykle od nejméně významných (LSD). V každém průchodu použije stabilní řadicí algoritmus  pro třídění podle aktuální číslice.

- **Předpoklad:** Prvky lze interpretovat jako sekvence "číslic".
- **Časová složitost: $Θ(\log_z(r)\cdot(n+z))$**, kde $r$ je rozsah klíčů a $z$ základ číselné reprezentace. Pokud $z\in\Theta(n)$ a klíče jsou polynomiálně velké $(r\le n\alpha)$, pak je složitost lineární $\Theta(n)$.
- **Paměťová složitost: $\Theta(n+z)$** (závisí na pomocném algoritmu).
- **Stabilita:** Ano (pokud je vnitřní algoritmus stabilní).
- **Použití:** Efektivní pro třídění velkého množství celých čísel nebo řetězců.

| **Algoritmus** | **Čas. slož. (Typická)** | **Předpoklady vstupu** | **Pam. slož. (Pomocná)** | **Stabilita** |
| --- | --- | --- | --- | --- |
| Counting Sort | $Θ(n+r)$ | Celá čísla v rozsahu $1..r$ | $Θ(r)$ | Ano |
| Radix Sort | $Θ(log_{zr}(n+z))$ | Čísla/řetězce, $z≈n⇒Θ(n)\ \text{pro}\ r≈nα$ | $Θ(n+z)$ | Ano |
