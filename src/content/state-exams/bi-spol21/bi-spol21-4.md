---
lang: cs
okruh: BI-SPOL.21
predmet: BI-AG1.21
autor:
- Štěpán Beran
reviewer:
- Štěpán Beran
- Matěj Schrodl
priorita: 2
title: "BI-SPOL.21-4"
---
# BI-SPOL.21-4

> Binární haldy, binomiální haldy. Binární vyhledávací stromy a jejich vyvažování. Hešovací tabulky.

## Binární minimová halda

![Image](/assets/img/statnice-bi-spol-21-4-1.png)

> Datová struktura tvaru binárního stromu, v jehož vrcholu je uložen klíč $k(x)$. Má následující vlastnosti:
> 
> - Tvar haldy - Strom má všechny hladiny kromě poslední plně obsazené. Poslední hladina je zleva zaplněna.
> - Haldové uspořádání - jestliže $u$ je vrchol a $s$ je jeho syn, tak $k(u)\leq k(s)$

**Počet hladin**

Binární halda s $n$ prvky má $\lfloor log(n)\rfloor+1$ hladin

- Důkaz
    - Nejprve spočítáme kolik vrcholů obsahuje binární strom o $h$ plně zaplněných hladinách: $2^0+2^2+2^3+\dots+2^{h-1} = 2^h -1$. Pokud tedy do binární haldy přidáváme vždy zleva do poslední hladiny přibude nová hladina až když počet vrcholů dosáhne mocninu dvojky.

**Počet listů haldy**

> Binární halda s $n\geq3$ prvky má $\lfloor{n/2}\rfloor$vnitřních vrcholů a $\lceil{n/2}\rceil$listů
> 

### Algoritmy práce s haldou

- `HeapInsert(H,k)`
    1. nový prvek $$ `p` s klíčem `k` vložíme na nejlevější volnou pozici v poslední hladině haldy.
    2. `BubbleUp(H,k)`
- `BubbleUp(H,p)`
    - V cyklu dokud nejsme v kořeni vždy kontrolujeme vztah s otcem a v případě, že porušujeme haldové uspořádání, prohodíme se s otcem. Takto postupujeme až do kořene.
- `BubbleDown(H,p)`
    - Dokud má `p` nějáké syny, porovnej `p` s tím, který má nejmenší klíč. Pojmenujme ho `s.`
    - Jestliže je $k(p)\leq k(s)$ prohoď `p` a `s`
    - Opakuj pro nové `p`
- `HeapBuild($x_1,\dots,x_n$)`
    - Vlož prvky do pole tak, že $H[i] := x_i$
    - Pro $i :=\lfloor{n/2}\rfloor,\dots,1:$
        - `BubbleDown(H[i])`
- `ExtractMin(H)`
    - Prohození s nejpravějším prvkem `p` v poslední hladině haldy.
    - Odstranění původního minima ze stromu.
    - `BubbleDown(H,p)`

**Analýza složitosti operace HeapBuild($X$)**

> HeapBuild($X$) má časovou složitost $\mathcal{O}(n)$, kde $n$ je počet prvků množiny $X$.
> 
- Důkaz
    - BÚNO uvažujme, že binární strom, kterým (teoreticky) reprezentujeme haldu je plně zaplněn. (čili počet prvků je mocnina dvou + 1.)
        - Přidáním prvků určitě časovou složitost nezlepšíme.
    - Operace BubbleDown je postupně volána na každý prvek všech hladin $H_i$, kde $i\in h-1,\dots,0$ a $h$ je počet hladin. Tedy je volána postupně od předposlední hladiny.
    - Počet hladin $h$ je určitě $\log n$ a každá hladina má polovinu prvků té předchozí.
    - Volání každého `BubbleDown($x_i$)` má při volání na každé hladině $H_i$ časovou složitost $\mathcal O (h-1 - i)$, kde $i$  je index současné hladiny a je volána na postupně se zmenšující množinu prvků.
    - Posloupnost volání tvoří následující řadu $\sum_{i=h-1}^{0} \frac{n}{2^i}\cdot (i+1) \le \frac{n}{2} 1 + \frac{n}{4} 2 + \dots+ \frac{n}{2^{h-1}} \mathcal O (\log n)$, což je geometrická řada jejíž součet lze odhadnout jako $\mathcal O(n)$.

## Binomiální halda

### Binomiální strom

**Definice**

> Binomiální strom řádu $k$ (Značíme $B_k$) je uspořádaný zakořeněný strom, pro který platí:
> 
- $B_0$ je tvořen pouze kořenem.
- Pro $k\geq1$ získáme $B_k$ ze sromů $B_0,B_1,\dots,B_{k-1}$ tak, že přidáme nový kořen a kořeny těchto stromů uděláme popřadě syny nového kořene.

![Image](/assets/img/statnice-bi-spol-21-4-2.png)

**Alternativní (ekvivalentní) definice**

> Binomiální strom řádu $k$ (značíme $B_k$) je uspořádaný zakořeněný strom, pro který platí:
> 
> - $B_0$ je tvořen pouze kořenem
> - Pro $k\geq1$ se $B_k$ skládá ze strom $B_{k-1}$. pod jehož kořenem je jako nejpravější syn napojený další strom $B_{k-1}$.
> 
> ![Image](/assets/img/statnice-bi-spol-21-4-3.png)
> 
- Vlastnosti binomiálních stromů

    **Počet hladin stromu $B_k$**

    
    > Počet hladin stromu $B_k$ je roven $k + 1$, stupeň kořene je $k$, a
    počet vrcholů $B_k$ je roven $2k$.
    > 
    > - Důkaz
    >     - Indukcí podle $k$
    >     - Strom $B_0$ má jistě jednu hladinu a $2^0=1$ vrchol.
    >     - Z indukčního předpokladu vyplývá, že počet hladin $B_{k-1}$ je $k$ a počet vrcholů je $2^{k-1}$.
    >     - Užitím předchozího lemmatu dostáváme že $B_k$ je složený ze dvou stromů $B_{k-1}$, znichž jeden je o hladinu níže než druhý, což dává počet hladin $k+1$ stromu.
    >     - A dále složením dvou stromů $B_{k-1}$ dostáváme $2\cdot2^{k-1}=2^k$ vrcholů. $\square$

    **Důsledek**

    
    > Binomiální strom s $n$ vrcholy (jestliže existuje) má $1 + \log n$ hladin a počet synů kořene  $\log n$
    > 

    **Počet vrcholů stromu $B_k$ na $i$. hladině?**

    
    > Počet vrcholů stromu $B_k$ na $i$. hladině $(i\in\{0,\dots,k\})$ je $n_k(i)=\binom{k}{i}$
    > 
    > - Důkaz
    >     - Indukcí podle $k$.
    >     - Pro $k=0$ a  platí triviálně. Nechť tedy $k\ge2$
    >     - Z definice $B'_k$  plyne, že vrcholy $B'_k$ na $i$. hladině, $0<i<k$, jsou tvořeny:
    >         - Vrcholy levého $B_{k-1}'$ na $i$. hladině.
    >         - Vrcholy pravého $B_{k-1}'$ na $(i-1)$. hladině.
    >     - Pascalovým pracvidlem dostaneme z indukčního předpokladu
    >     
    >     ![Image](/assets/img/statnice-bi-spol-21-4-4.png)
    >     
    >     Odmítám se tohle učit. Co je to sakra pascalovo pravidlo???? ……. KTI ………
    >     

> **Binomiální halda** (BH) obsahující $n$  prvků je uspořádaná množina binomiálních stromů $\mathcal{T}=T_1,\dots,T_l$, kde platí:
> 
> - Stromy $T_i$ jsou v $\mathcal{T}$ uspořádany vzestupně podle svých řádů.
> - $n = |V(T_1)| + \dots + |V(T_l)|$
> - Pro každé nezáporné $k$ se v množině $\mathcal{T}$ vyskytuje **nejvýše jeden** binomiální strom řádu $k$
> - Každý vrchol $v$ v každém stromu obsahuje klíč $k(v)$
> - Pro každý strom $T_i$ platí haldové uspořádání klíčů, čili $\forall v \in V(T_i)$ a pro všechny jeho syny $s_j, j=1,2,\dots,m$, platí, že $k(v)\leq k(s_j)$
- Vlastnosti BH

    **Vztah binárních čísel a binomiální haldy**

    
    > [!info]
    >
    > Protože pro BH nelze použít dva binomiální stromy stejného řádu a každý binomiální strom $B_i$ přispěje do $n$-prvkové BH právě svými $|V(B_i)| = 2^i$ vrcholy, je poskládání $n$-prvkové BH z binomiálních stromů ekvivalentní zápisu čísla $n$ v binárním zápisu
    
    Binomiální strom $B_i$ se vyskytuje v seznamu $\mathcal{T}$ $n$-prvkové BH právě tehdy, když ve dvojkovém zápisu $b_kb_{k−1},\dots, b_0$ čísla $n$ je $b_i = 1$.
    
    ![Image](/assets/img/statnice-bi-spol-21-4-5.png)
    
    **Počet binomiálních stromů v $n$-prvkové haldě**

    
    $n$-prvková BH má až $\mathcal{O}(\log n)$ binomiálních stromů. (představte si reprezentaci binárním číslem)
    
- Operace nad BH

    **Tabulka**

    
    ![Image](/assets/img/statnice-bi-spol-21-4-6.png)
    
    - BHFindMin(H)
        - Pouze se projdou kořeny všech binomiálních stromů $\mathcal{O}(\log n)$, anebo si udržujeme ukazatel na nejmenší prvek.
    - BHMergeTree(T1,T2)
        - $O(1)$ operace
        - Předpokládá, že T1 a T2 jsou stejného řádu
        - Porovná kořeny a ten s menším klíčem připojí jako nejpravějšího syna toho s větším klíčem.
    - BHMerge(A,B)
        - Pracuje podobně jako binární sčítačka - udržuje $carry$
        - Využívá BHMergeTree(T1, T2)
        - Zpracováváme od stromů s nejnižším řádem.
        - Pokud je jeden z A nebo B prázdný, a carry je neprázdné, výsledek merge(A/B, carry) je carry do dalšího řádu.
        - Pokud je jeden z A nebo B prázdný a carry také, pouze pošleme A/B do výsledku.
        - Pokud je A i B neprázdné, carry pošleme do výsledku, zavoláme merge a výsledek bude carry do dalšího řádu.
    - BHInsert(H,x)
        - vytvoříme BH $H’$ s jedním prvkem x a BHMerge(H,$H’$)
    - BHExtractMin(H)
        - Najdeme kořen binom. stromu $T$ s minimálním klíčem.
        - Odpojíme strom z BH,
        - Z T vytrhnem kořen

        **Ze zbytku T vytvoříme novou BH $H'$.**

        
        Akorát ze synů původního kořene uděláme kořeny nové BH a hotovo. $\mathcal{O}(\log n)$
        
        - BHMerge(H,$H’$ )

## Binární vyhledávácí strom

### Binární strom

### Zakořeněný strom

> **Zakořeněný strom** je [strom](https://app.notion.com/p/2629219e4f6a4095a8fbd188d4e7152d?pvs=21) $T$, ve kterém je jeden vrchol $r\in V(T)$ označen **kořenem**.
> 
- leží-li $u$ na jediné cestě z $v$ do kořene, pak $u$  je **předek** $v$ a $v$ je **potomek** $u$. Pokud navíc platí, že ${u,v}\in E(T)$, platí, že $u$ je **otec** $v$ a $v$ je **syn** $u$.
- vrcholy rozdělujeme podle vzdálenosti od kořene do hladin.
    - v nulté je vždy kořen
    - v první synové kořene, atd.
- Hloubka zakořeněného stromu je počet jeho hladin.

> Strom nazveme **binárním** jestliže platí, že
> 
> - je **zakořeněný**
> - každý vrchol má nejvýše **2 syny**
> - u synů rozlišujeme jestli je **levý** a **pravý**
- Vlastnosti binárního stromu
    - Maximální počet listů je $2^{h-1}$, kde $h$ je hloubka stromu
    - Minimální počet listů je $\lfloor(n+1)/2\rfloor$
    - Minimální výška stromu pro daný počet listů $L$ je $\lceil\log_2(L+1)\rceil$
    - Strom s $n$ uzly má minimální výšku $\lceil \log⁡_2(n+1)\rceil−1$.

> **Binární vyhledávací strom** (BVS) je binární strom, v jehož každém vrcholu je uložen unikátní klíč $k(v)$ a pro jehož každý vrchol $v$ platí:
> 
> - pokud $a\in L(v)$, pak $k(a)\lt k(v)$
> - pokud $b \in R(v)$, pak $k(b)\gt k(v)$
- Operace nad BVS
    - BVSPred(v,w)
        - Hledáme maximum levého podstromu $L(w)$, pokud levý podstrom existuje.
            - čili jdeme v levém podstromu doprava dokud to jde.
        - Jestliže levý podstrom neexistuje, je předchůdcem první předek, do kterého vstoupíme zprava.

    **BVSNasl(v,w)**

    
    Minimum pravého podstromu. Anebo první rodič do kterého půjedem zleva.
    
    - BVSDelete(v,w)
        - Najdeme vrchol w ve stromě.
        - Jestliže je list, pouze ho odtrhneme.
        - Jestliže má pouze jednoho syna, pouze přepojíme vazbu syn otec.
        - Jestliže má syny oba, najdeme jeho následníka. BVSMin($r(w)$) = $u$

        **$u$ nahradíme za $w$ a následně triviálně odstraníme původní vrchol $u$.**

## AVL-strom

> Efektivní implementace **hloubkově vyvážených BVS**. BVS je hloubkově vyvážený, jestliže pro každý vrchol platí $|h(L(v))-h(R(v))|\le1$ .
> 
> - Pro udržování hloubkové vyváženosti je použita funkce $\delta(v)=h(R(v))-h(L(v))$
>     - v korektním AVL stromě může nabývat pouze těchto hodnot
>         - $\delta(v)=+1$ (pravý podstrom je hlubší) značíme +1
>         - $\delta(v)=-1$ (levý podstrom je hlubší) značíme -1
>         - $\delta(v)=0$ (oba podstromy stejně hluboké) značíme 0
- Operace nad stromy

    **Jednoduchá rotace doprava**

    
    jestliže je left heavy (-2) a zároveň platí že $\delta(v)$ má stejné znaménko jako $\delta(L(v))$
    
    ![Image](/assets/img/statnice-bi-spol-21-4-7.png)
    
    **Jednoduchá rotace doleva**

    
    Jestliže je rightheavy (+2) a zároveň platí, že $\delta(v)$ má stejné znaménko jako $\delta(R(v))$
    
    ![Image](/assets/img/statnice-bi-spol-21-4-8.png)
    
    - Dvojtá rotace **LR**

        **jestliže je left heavy $(\delta(v)=-2)$ a znaménka $\delta(v)$ a $\delta(L(v))$ jsou různá.**

        
        ![Image](/assets/img/statnice-bi-spol-21-4-9.png)
        
    **Dvojtá rotace RL**

    
    Jestliže je strom right heavy $(\delta(v)=+2)$ a znaménka $\delta(v)$ a $\delta(L(v))$ jsou různá.
    
    ![Image](/assets/img/statnice-bi-spol-21-4-10.png)
    
**Minimální počet vrcholů u stromu s $h$ hladinami**

`fib(h + 2) -1`

## Hash table

> **[Hashovací funkce](/notes/hashovaci-funkce/)** $h(x)$ každému klíči $k$ z podmonžiny $K$ univerza  $\mathcal{U}$ přiřazuje index přihrádky. $h(k) = i, \  i\in\mathbb{N}_0,\  k \in K\subset\mathcal{U}$.
> 
> 
> Počet přihrádek tabulky je $m$ a obecně platí, že $|m| \ll |\mathcal{U}|$, takže dochází k tzv. kolizím, kdy dvěma klíčům připadne stejná přihrádka.
> 
> > **Ideální hashovací funkce $h:\mathcal{U}\rarr\mathcal{P}$** vypočte číslo přihrádky v **konstantním** čase a zadanou $n$-prvkovou množinu vstupních klíčů rozprostře mezi $m$ přihrádek v $\mathcal{P}$ dokonale rovnoměrně. tzn. všechny přihrádky budou mít nejvýše $\lceil n/m\rceil$ prvků.
> > 
> 
> Hashovací tabulka nedovoluje duplictní prvky, takže při každé operaci musíme nejdříve ověřit zda klíč je v tabulce.
> 
- Řešení kolizí
    - Řetězení (open hashing)
        - Otevřené hashování protože prvky nejsou ukládány do tabulky, ale do otevřeného prostoru za ní. (do řetízků, na které se tabulka odkazuje)
        - Technika řetězení používá techniku, kdy při nastání kolize pouze v přihrádce tvoříme spojový seznam všech klíčů, pro které přiřadila hashovací funkce stejnou přihrádku.
        - Obvykle se nadměrné řetězení řeší tak, že jakmile zaplnění tabulky ($n/m$) překročí nějáký poměr, zvětší se rozměr tabulky a celá se přehashuje.
    - Otevřené adresování (closed hashing)
        - Otevřené adresování, protože adresa přihrádky, kam bude klíč uložen není předem známá a je dána i momentální obsazeností tabulky.
        - Obvykle se používá technika posloupnosti hashovacích funkcí, (lze si to představit jako hashovací funkci s dalším parametrem $p$, který náleží jasně dané posloupnosti $n$)
        - Řešení mazání prvků
            - Jestliže chceme smazat prvek musíme na jeho pozici položit tzv. tombstone, který značí, že zde byl jiný prvek, aby se neporušilo počítání pozice pro další prvky.
            - Pokud při počítání pozice prvku, o kterém víme, že není obsažen v tabulce, narazíme na tombstone, můžeme tento prvek vyměnit za daný tombstone.
        - Jestliže je tabulka zaplněna tombstones anebo klíči, musíme celou tabulku přehashovat do větší.
        - Typické vyhledávací posloupnosti
            - **[Lineární přidávání](/notes/linear-probing/)** - $h(k,i)={(f(k)+i)}\mod{m}$, kde $f(k)$ je obyčejná hashovací funkce a $i$ je počet neůspěšných pokusů v aktuální operaci.
                - lze zobecnit na lineární přidávání s krokem $h(k,i)={(f(k)+c \cdot i)}\mod{m}$, kde $c$ je konstanta nesoudělná s $m$.
            - **Dvojité hashování** - $h(k, i) = (f (k) + i \cdot g(k)) \mod m$, kde $f(k)$ a $g(k)$ jsou různé hashovací funkce$f,g:\mathcal{U}\rarr\{1,\dots,m-1\}$, $m$ je prvočíslo a $i$ je počet neúspešných pokusů.
                - protože $m$ je prvočíslo, bude výsledek $g(k)$ vždy nesoudělný a vyhledávací posloupnost každou přihrádku navštíví právě jednou.
