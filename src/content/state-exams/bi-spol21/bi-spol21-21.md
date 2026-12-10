---
lang: cs
okruh: BI-SPOL.21
predmet:
- BI-PA1.21
- BI-AG1.21
autor:
- Štěpán Beran
- Matěj Schrodl
reviewer:
- Matěj Schrodl
priorita: 4
title: "BI-SPOL.21-21"
---
# BI-SPOL.21-21

> Rekurzivní rozklad problému na podproblémy metodou Rozděl-a-panuj. Rekurze vs iterace. Dynamické programování.

## Rekurze

> [!info]
>
> Rekurze představuje jednu ze dvou základních technik pro řízení výpočetního postupu, druhá technika je iterace. Obě metody umožňují postupné vykonávání kroků a jsou výpočetně ekvivalentní.

Rekurze je programovací technika a matematický koncept, kde je funkce nebo proces definován pomocí sebe sama.

Rekurze využívá zásobník volání funkcí (call stack).

### Base case

base case je taková podmínka na vstupu, která zastaví další rekurzivní volání.

### **Optimalizace koncovou rekurzí (Tail Call Optimization - TCO)**

Koncová rekurze je taková, kdy je rekurzivní volání poslední operací ve funkci. Při TCO kompilátor převede toto volání na smyčku, čímž šetří paměť a eliminuje riziko přetečení zásobníku.

```cpp
int factorial_tail(int n, int acc) {
  if (n <= 1) return acc;
  return factorial_tail(n - 1, n * acc);
}
```

## Rozděl a panuj (D&C)

- Technika rozděl a panuj pracuje na identifikování rekurzivních podproblémů a jejich následném řešení rekurzivním algoritmem zakládajícím na identifikaci nejmenšího podproblému.
- Obvykle rozdělíme vstupní problém na jeden a více podproblému a rekurzivně voláme algortimus na podproblémy. Zároveň známe řešení triviálního podproblému a díky tomu můžeme sestavit řešení celého problému z řešení menších podproblémů.

### **Definice a princip D&C (a jak využívá rekurzi)**

Rekurzivní funkce se skládá ze dvou klíčových částí:

1. **Základní případ (Base Case):** Toto je podmínka, která ukončuje rekurzivní volání. Definuje nejjednodušší případ problému, který lze vyřešit přímo, bez další rekurze.
    - příklad: faktoriál pro číslo $1$, kde $\text{fact}(1)=1$
2. **Rekurzivní krok (Recursive Step):** Tato část funkce redukuje aktuální problém na jednodušší nebo menší instanci téhož problému a poté volá sama sebe s tímto zjednodušeným vstupem.
    - příklad: pro faktoriál je rekurzivní krok definován jako $\text{fact}(n)=n\cdot \text{fact}(n−1); \ \text{pro}\  n > 1$

### Fáze D&C

**Fáze: Rozděl (Divide), Panuj (Conquer), Spoj (Combine)**

Algoritmy typu Rozděl a panuj typicky procházejí třemi fázemi 2:

1. **Rozděl (Divide):** Původní problém je rozdělen na $n$ menších podproblémů. Tyto podproblémy by měly být, pokud možno, nezávislé a menšími instancemi původního problému.
2. **Panuj (Conquer):** Podproblémy jsou řešeny. Pokud jsou podproblémy stále příliš komplexní, řeší se rekurzivně aplikací téže metody Rozděl a panuj. Pokud jsou podproblémy dostatečně malé (tzv. základní případy), řeší se přímo, obvykle triviálním způsobem.
3. **Spoj (Combine):** Řešení jednotlivých podproblémů jsou zkombinována tak, aby vytvořila řešení původního problému.

### Merge sort

- **Princip**
    1. **Rozděl:** Vstupní pole (nebo seznam) n prvků je rozděleno na dvě poloviny
    2. **Panuj:** Každá z těchto polovin je rekurzivně seřazena pomocí algoritmu Merge Sort. Rekurze končí, když je podseznam prázdný nebo obsahuje pouze jeden prvek.
    3. **Spoj:** Dvě nyní seřazené poloviny jsou spojeny (sloučeny) do jednoho výsledného seřazeného pole.

**Časová složitost**

Merge Sort má časovou složitost $\mathcal{O}(n \cdot \log{n})$ ve všech případech (nejlepší, průměrný i nejhorší). To je dáno tím, že rozdělování trvá $\mathcal{O}(n \cdot \log{n})$ úrovní a každá úroveň vyžaduje $\mathcal{O}(n)$ operací pro sloučení.

### Binární vyhledávání

**Princip**

Binární vyhledávání je algoritmus pro nalezení indexu prvku v seřazeném poli. Funguje na principu opakovaného dělení intervalu vyhledávání na polovinu.

**Časová složitost**

$\mathcal{O}(\log{n})$, protože v každém kroku se velikost prohledávaného prostoru zmenší na polovinu.

### Volba **pivota** jako **skoromedián**

- Ideálním pivotem je medián, ale zjištění mediánu vyžaduje $\mathcal{O}(n \log n)$ operací kvůli seřazení pole, což bychom mohli udělat už na začátku a nemuseli bychom medián hledat.
    - Nejbližším prvkem s podobnou vlastností je skoromedián.

> **Skoromedián** je prvek, který leží kedkoliv v prostředních dvou čtvrtinách seřazené posloupnosti.
> 
> - Skoromedián tedy bude mít nalevo i napravo nejvýše $3/4 \cdot n$  prvků.
>     - Pro nalezení skoromediánu je potřeba projít celé pole a ověřit pravdivost tvrzení.
>     - Hledání skoromediánu tedy bude trvat $\mathcal{O}(n)$.
- Velikost vstupu bude také exponenciálne klesat, protože minimálně $3/4$ vstupu vždy zahodíme.
    - $\mathcal{O}(n) + \mathcal{O}(3/4\cdot n) + \mathcal{O}((3/4)^2\cdot n) + \dots + \mathcal{O}(1)$
    - což je opět geometrická řada se součtem $\mathcal{O}(n)$
- Pivota tedy volíme náhodně za $\mathcal{O}(1)$  a za $\mathcal{O}(n)$ ověříme že je skoromedián. Pokud prvek není skoromedián, volíme jiného dokud nenajdeme skoromedián.
    - Pravděpodobnost, že se strefíme do skoromediánu je minimálně $1/2$.
    - ve střední hodnotě budeme potřebovat 2 pokusy. (1/p - viz BI-PST a geometrické rozdělení)

### QuickSelect

Algoritmus pro výběr $k$-tého nejmenšího prvku v neseřazeném poli.

> **Idea algoritmu**
> 
> - vybereme tzv. pivota - prvek pomocí kterého budeme pole dělit
>     - jako pivota náhodně volíme prvek a ověřujeme, že jde o skoromedián.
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

### QuickSort

Idea algoritmu je podobná jako u QuickSelect, čili pole dělíme na $L,R,P$ vůči pivotovi.

> Algoritmus QuickSort dělí pole na tři části podle vztahu k pivotovi. Pivota volíme jako skoromedián.
> 
> - Basecase jednoho prvku je vyřešen sám o sobě a pouze ho vrátíme.
> - Prvky větší než pivot uložíme do $R$, prvky menší do $L$ a rovny do $P$.
> - Následně voláme QuickSort na podmnožiny $L$ a $R$. $S$ je seřazena triviálně.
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

## Rekurze vs iterace

Iterace a rekurze jsou dva fundamentální přístupy k opakování operací v programování. Zatímco rekurze dosahuje opakování prostřednictvím sebe-volání funkce, iterace využívá explicitní smyčkové konstrukty.

Teoreticky existuje úzký vztah mezi rekurzí a iterací; jakýkoli algoritmus napsaný rekurzivně lze přepsat iterativně a naopak.

| **Charakteristika** | **Rekurze** | **Iterace** |
| --- | --- | --- |
| **Základní princip** | Funkce volá sama sebe. | Opakování bloku kódu pomocí smyčkových konstruktů (např. for, while). |
| **Struktura kódu** | Základní případ (ukončovací podmínka) a rekurzivní krok. | Inicializace, podmínka cyklu, tělo cyklu, aktualizace řídící proměnné. |
| **Čitelnost** | Vyšší pro problémy s přirozeně rekurzivní strukturou (stromy, D&C). | Často přímočařejší pro lineární sekvence operací. |
| **Časová složitost (režie)** | Režie spojená s každým voláním funkce. | Minimální režie řízení cyklu. |
| **Paměťová náročnost** | Využívá zásobník volání; úměrná hloubce rekurze. | Obvykle konstantní paměť pro řídící proměnné cyklu. |
| **Typické případy použití** | Algoritmy Rozděl a panuj, práce se stromovými strukturami, faktoriál. | Procházení kolekcí, numerické výpočty, úlohy s jasně definovaným počtem kroků. |

## Dynamické programování

> Technika dynamického programování se podobá metodě Rozděl a panuj v rozdělení problému na podproblémy a jejich následné řešení.
> 
> 
> Hlavní myšlenkou DP je vyhnout se opakovanému řešení stejných podproblémů tím, že se jejich výsledky ukládají (memoizují)
> 

Podmínkou pro využití DP je opakovaný výskyt stejných podproblémů.

### Postup při memoizaci řešení

1. Formulace problému pomocí rekurzivního rozkladu na podproblémy.
2. Popis řešení pomocí rekurzivního algoritmu.
3. Identifikace opakujících se výpočtů podproblémů.
4. Vytvoření tabulky hodnot řešení podproblémů
5. Vyplnění tabulky řešeními ****triviálních instancí.
6. Před výpočtem podproblému se podíváme do tabulky.
7. Jinak problém vyřešíme rekurzivním volání na podproblém a řešení uložíme do pozice v tabulce.

### Fibonacciho posloupnost (efektivně)

Při rekurzivním výpočtu $\text{fib}(n)$ se ukládá každá vypočtená hodnota $\text{fib}(k)$ do pole nebo mapy. Při dalším požadavku na $\text{fib}(k)$ se hodnota rovnou vrátí. 

**Časová složitost**

 $\mathcal{O}(n)$, protože každé $\text{fib}(k)$ se počítá právě jednou. 

**Paměťová složitost**

$\mathcal{O}(n)$ pro memoizační tabulku a pro hloubku rekurzního zásobníku v nejhorším případě.

![Image](/assets/img/statnice-bi-spol-21-21-1.png)

### Nejdelší rostoucí podposloupnost

> Vstupem je posloupnost $n$ celých čísel $x_1,\dots,x_n$.
> 
> 
> Úkolem je vyškrtnout z ní nejméně prvků tak, že zbývající prvky tvoří neklesající posloupnost.
> 

**Rekurzivní řešení**

> Rekurzivní řešení zkouší všechny možné podposloupnosti začínající na každém indexu a vždy volí tu s největší vzdáleností.
> 

> [!note]
> 💡 Obecně většinou řešíme podobné problémy daným způsobem rozdělení na podproblémy a vybírání optimálního řešení z daných problémů.

- Postupujeme tedy od začátku vstupního textu a vždy rekurzivně voláme na všechny možné začátky podposloupnosti. (čili na všechny indexy $\ge$ než současný začátek)
- Výsledek každého volání porovnávám s dosavadním maximem a jestliže je větší, uložíme si nové maximum a index ze kterého daná podposloupnost začíná.
- Výsledkem prvního volání tedy bude výsledek a podposloupnost najdeme procházením asociativního pole přes následníky.

**Memoizace**

> Při memoizaci si pouze pro každý index ukládáme výsledek řešení a následně při opětovném řešení daného podproblému na indexu s řešením v tabulce pouze vrátíme hodnotu z tabulky.
> 

### Levenshteinova vzdálenost

> **Editační operací** na řetězci nazveme vložení znaku, smazání znaku anebo jeho záměnu za jiný znak.
> 

> **Editační vzdálenost řetězců** (EVŘ) $x=x_1\dots x_m$ a $y=y_1,\dots y_n$ značíme $L(x,y)$, je nejmenší počet editačních operací potřebných k tomu aby se z řetězce $x$ vytvořil $y$.
> 

> [!note]
> 💡 V **nejkratší** posloupnosti editačních operací se **každého znaku týká nejvýše jedna editační operace**, takže editační operace lze vždy uspořádat **zleva doprava.**

- Lze si tedy představit, že procházíme $x$ zleva doprava a postupně ho přetváříme na $y$ a hledáme nejmenší počet editačních operací, kterými to dokážeme.
    - Pokud se $x_1=y_1$ můžeme první znak ponechat a platí tedy, že $L(x,y)=L(x_2\dots x_m,y_2\dots y_n)$
    - Jestliže $x_1$ smažeme, pak $L(x,y)=L(x_2\dots x_m,y_1\dots y_n)$
    - Jestliže před řetězec $x$ vložíme $y_1$pak platí, že $L(x,y)=L(x_1\dots x_m,y_2\dots y_n)$
- Editační vzdálenost dvou řetězců tedy počítáme z editační vzdálenosti jejich suffixů.
- Rekurzivní algoritmus
    - Jestliže už došly znaky jednoho ze stringů je výsledná editace jasně daná a to buď smazání všech následných $x_i$ anebo vložení $y_i$. Z toho důvodu bude výsledná hodnota daného podproblému rozdíl délky daného podproblému a současného indexu + 1.
    - Jestliže $x_1=y_1$ rekurzivně voláme na suffix začínající na indexu 2.
    - Jinak vyzkoušíme všechny 3 možnosti.
        - Záměna $x_1$  za $y_1$
        - Smazání $x_1$
        - Vložení $y_1$ před $x_1$
    - Vybereme z nich tu, která po návratu z rekurze vrátila nejmenší editační vzdálenost.

    **Pro $x_1\ne y_1$ tedy platí**

    
    ![Image](/assets/img/statnice-bi-spol-21-21-2.png)
    
    **Při rekurzivním volání si stačí pamatovat indexy začátku suffixu.**

    > [!note]
    > 💡 Toto se bude hodit u memoizace řešení.
    
**Princip memoizace**

> Při řešení podproblému jsme často řešili stejný problém na určité dvojci počátečního indexu. $\Rarr$ Memoizace
> 
- Při memoizaci jednotlivých řešení si pouze zapamatujeme hodnoty navrácené z dvojce indexů a pokud opět řešíme stejné indexy pouze vrátíme hodnoty z tabulky na dané dvojci indexů.
