---
lang: cs
okruh: BI-SPOL.21
predmet: BI-LA1.21
autor:
- Jan Šamberger
- Štěpán Beran
reviewer:
- Matěj Schrodl
- Štěpán Beran
priorita: 2
title: "BI-SPOL.21-11"
---
# BI-SPOL.21-11

> Soustavy lineárních rovnic: Frobeniova věta a související pojmy, vlastnosti a popis množiny řešení, Gaussova eliminační metoda.

## Soustavy lineárních rovnic (SLR)

**Lineární rovnice**

algebraická rovnice, kde každá proměnná (např. $x, y, z$) je vždy v první mocnině a proměnné se mezi sebou nenásobí.

> Soustava $m$ lineárních rovnic sdílejících $n$ proměnných v tělese $T$.
> 

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-1.png)

### Maticový zápis

> Pro $m,n\in\N,\ \text{\pmb A}\in T^{m,n}, \ \text{\pmb b}\in T^m$ platí, že rovnice $\text{\pmb A}\text{\pmb x}
=\text{\pmb b}$ je soustavou lineárních rovnic pro $n$ neznámých $x_1,x_2,\cdots,x_n.$
> 
> - **Vektor neznámých** - $\text{\pmb x}
> = (x_1,x_2,\cdots,x_n)^T$
> - **Vektor pravých stran** - $\text{\pmb b}
> = (b_1,b_2,\cdots,b_m)^T$
> - **Rozšířená matice soustavy** -  $\text{\pmb {(A|b)}}=\left( \begin{array}{cccc|c}
>     a_{11} & a_{12} & \cdots & a_{1n} & b_1 \\
>     a_{21} & a_{22} & \cdots & a_{2n} & b_2 \\
>     \vdots & \vdots & \ddots & \vdots & \vdots \\
>     a_{m1} & a_{m2} & \cdots & a_{mn} & b_m
>     
> \end{array}\right)$
> 
> Pokud $\text{\pmb b}=\emptyset$, mluvíme o homogenní soustavě.
> 
> Soustavu $\text{\pmb A}\text{\pmb x}
> =\empty$ nazýváme **přidruženou homogenní SLR** k soustavě $\text{\pmb A}\text{\pmb x}
> =\text{\pmb b}$.
> 
> Množina všech řešení $\text{\pmb A}\text{\pmb x}
> =\text{\pmb b}$ je označována $S$ a množina řešení přidružené homogenní soustavy $S_0$.
> 

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-2.png)

### Řešení SLR

Řekněme, že $\tilde{\text{\pmb x}}$ je nějaké řešení $\text{\pmb A}\text{\pmb x}
=\text{\pmb b}$, potom pro SLR platí, že

![Image](/assets/img/statnice-bi-spol-21-11-3.png)

- **Počet řešení soustavy**
    - jedno řešení (jednoznačné) - soustava je řešitelná a určená

        **geometricky: dvě různé přímky na rovině, protínají se v jednom bodě**

    $$
    \begin{align*}
    x + y = 3 \\
    x - y = 1
    \end{align*}
    $$
    
    - žádné řešení - soustava je neřešitelná

        **geometricky: přímky se nikdy neprotnou**

    $$
    \begin{align*}
    x + y = 3 \\
    x + y = 5
    \end{align*}
    $$
    
    - nekonečně mnoho řešení - rovnice jsou redundantní

        **geometricky: jedná se o tu samou přímku**

    $$
    \begin{align*}
    x + y = 3 \\
    2x + 2y = 6
    \end{align*}
    $$
    

### Vlastnosti řešení SLR

> $m,n\in \N,\ \text{\pmb A}\in T^{m,n},\  \text{\pmb b}\in T^{m,1}$. Uvažujme $\text{\pmb A}\text{\pmb x}
=\text{\pmb b}$
> 
> - Jestliže $\empty\in T^n$, potom $\empty \in S_0$
> - Škálování a součet vektorů z $S_0$ je stále uvnitř $S_0$
> - Každý vektor z $S$ lze vyjádřit součtem nějakého vektoru z $S$ a $S_0$.
>     - Jestli $\text{\pmb x}\in S$, potom pro pro každý $\text{\pmb y}\in S$ existuje nějaký vektor $\text{\pmb z}\in S_0$ tak, že $\text{\pmb y} = \text{\pmb x}
>      + \text{\pmb z}$.
> - Vektory z $S$ lze sčítat s vektory z $S_0$ a zůstat v $S$. (jiný zápis předchozího bodu)
>     - Pokud $\text{\pmb x}\in S$, potom pro každý vektor $\text{\pmb z}\in S_0$ platí, že $\text{\pmb x+z}\in S$.

**Ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-4.png)

### Horní stupňovitý tvar matice (HST)

> Matice je v HST jestliže
> 
> - Všechny nulové řádky jsou na spodních indexech. (hodně neformálně řečeno)
> - V nenulových řádcích je první nenulový prvek až na indexu následujícím za prvním nenulovým prvkem předchozího řádku.
> 
> V HST lze SLR jednodušše řešit pomocí postupného dosazování.
> 

![Image](/assets/img/statnice-bi-spol-21-11-5.png)

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-6.png)

### Řešitelnost SLR v HST

> Pro soustavu $\text{\pmb A}
\text{\pmb x}=\text{\pmb b}$
, $\text{\pmb A}
\in T^{m,n}$ reprezentovanou maticí v HST, platí:
> 
> - Je-li jediný nenulový sloupec $\text{\pmb b}$, soustava nemá řešení.
> - Jestliže existuje pouze jeden nenulový sloupec mimo $\text{\pmb b}$, existuje pouze jedno řešení.
> - Jestliže existují dva a více nenulových sloupců mimo $\text{\pmb b}$, existuje více než jedno řešení.

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-7.png)

## GEM

Jedná se o algoritmus používaný k řešení SLR (nebo i výpočtu inverzní matice, determinantu matice)

Cílem Gaussovy eliminace je manipulovat s těmito rovnicemi (nebo spíše s jejich koeficienty v maticovém tvaru) tak, aby se postupně "eliminovaly" (vynulovaly) některé proměnné z rovnic. Tím se soustava převede na tvar, ze kterého už je velmi jednoduché vypočítat hodnoty proměnných.

> V podstatě jde o tři operace na matici
> 
> - Prohození řádků
> - Vynásobení řádku nenulovým číslem. (škálování vektoru číslem)
> - Přičtení škálovaného řádku k jinému.
- GEM nemění množinu řešení SLR

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-8.png)

## Frobeniova věta a pojmy z definice

### Lineární (ne)závislost (LN,LZ)

Lineární nezávislost v podstatě znamená, že žádný vektor ve vaší sadě není "zbytečný" nebo "redundantní". Jinými slovy, žádný vektor v sadě nemůžete vytvořit (vyjádřit) jako kombinaci ostatních vektorů v téže sadě.

Pokud jeden z vektorů můžete vytvořit z ostatních, pak je ten vektor "závislý" na ostatních, a celý systém je **lineárně závislý**.

> Soubor vektorů $(\text{\pmb x}_1,\cdots,\text{\pmb x}_m)$ je lineárně nezávislý, jestliže jediným řešením rovnice $c_1\text{\pmb x}_1,\cdots,c_m\text{\pmb x}_m=\theta$ je právě $c_1=\cdots=c_m=0$.
> 
> 
> *Čili nelze vektory vzájemně (s nějakým koeficientem) škálovaně sečíst takovým způsobem, aby jejich součet dával nulu, jinak než tak, že budou všechny koeficienty nulové.*
> 

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-9.png)

**Jak ověřit LN?**

![Image](/assets/img/statnice-bi-spol-21-11-10.png)

**Vztah LN-LZ (vychází z definice)**

> [!warning]
>
> Tohle neříkat u státnic, slouží spíš k lepšímu pochopení (je to rabbit hole)

Každý LZ soubor lze převést na LN odstraněním nadbytečných vektorů (které lze vyjádřit škálovaným součtem jiných vektorů souborů).

LN představuje minimální vyjádření prostoru, který soubor generuje.

### Vektorový prostor

> Množina uzavřená na vektorový součet a součin.
> 

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-11.png)

### Podprostor

> Podmnožina vektorového prostoru, která zůstává vektorovým prostorem. (je taky uzavřená na vektrový součet a součin)
> 

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-12.png)

### Lineární kombinace

> Vektor $\text{\pmb x}\in T^n$ je lineární kombinací souboru vektorů $(\text{\pmb x}_1,\cdots,\text{\pmb x}_m)$ z $T^n$ pokud existuje (nějakými koeficienty) škálovaný součet vektorů souboru $(\text{\pmb x}_1,\cdots,\text{\pmb x}_m)$ dávající $\text{\pmb x}$.
> 

**Příklad**

![Image](/assets/img/statnice-bi-spol-21-11-13.png)

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-14.png)

### Lineární obal

> Množina všech lineárních kombinací souboru vektorů. Pro soubor $(\text{\pmb x}_1,\cdots,\text{\pmb x}_m)$ značíme jako $\langle\text{\pmb x}_1,\cdots,\text{\pmb x}_m\rangle$.
> 

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-15.png)

### Báze podprostoru

> Lineárně nezávislý soubor vektorů, který generuje celý podprostor.
> 

**Generování podprostoru**

![Image](/assets/img/statnice-bi-spol-21-11-16.png)

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-17.png)

### Dimenze podprostoru

> Počet vektorů v bázi podprostoru.
> 

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-18.png)

### Hodnost matice

> Dimenze lineárního obalu souboru řádků matice.
> 

( Tohle neříkejte na statnicich nemaj to radi, ale vlastně je to maximální počet LN řádků matice když je v HST.)

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-19.png)

### Frobeniova věta

Frobeniova věta se používá k určení počtu řešení a dává nutnou a postačující podmínku pro existenci řešení soustavy lineárních rovnic.

**Formální definice**

> $\text{\pmb A}\in T^{m,n}, \text{\pmb b}\in T^{m,1}$
> 
> - SLR $\text{\pmb A}\text{\pmb x}=\text{\pmb b}$ má řešení právě tehdy, když $h(\text{\pmb A})=h(\text{\pmb A}|\text{\pmb b})$. (viz priklad HST nema reseni protoze se hodnosti nerovnaji)
> - Pokud má řešení, tak je $S=\tilde{\text{\pmb x}}+S_0$, kde $\tilde{\text{\pmb x}}$ je partikulární řešení $\text{\pmb A}\tilde{\text{\pmb x}}=\text{\pmb b}$
> - Množina řešení homogenní soustavy $\text{\pmb A}\text{\pmb x}=\emptyset$ je podprostor $T^n$ dimenze $n-h(\text{\pmb A})$.
>     - Jestliže $h(\text{\pmb A})\lt n$ , znamená to, že sloupce matice $A$ nejsou lineárně nezávislé a existují volné proměnné, kterým můžeme přiřadit jakoukoli hodnotu a získáme platné řešení soustavy.

**Definice ze skript**

![Image](/assets/img/statnice-bi-spol-21-11-20.png)
