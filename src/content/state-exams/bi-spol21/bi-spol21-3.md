---
lang: cs
okruh: BI-SPOL.21
predmet: BI-AG1.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
- Štěpán Beran
priorita: 2
title: "BI-SPOL.21-3"
---
# BI-SPOL.21-3

> Základní pojmy teorie grafů. Grafové algoritmy: procházení grafu do šířky, určení souvislých komponent, topologické uspořádání, vzdálenosti v grafech, konstrukce minimální kostry a nejkratších cest v ohodnoceném grafu.

## Základní pojmy teorie grafů

### Graf

Uspořádaná dvojice $G = (V,E)$, kde $V$ je konečná množina vrcholů a $E$ je konečná množina hran

### Stupeň vrcholu

- Symbolem $\text{degG}(v)$ označíme počet hran grafu $G$ obsahujících vrchol $v$

→ toto číslo nazveme **stupněm vrcholu** $*v*$ v grafu $G$

Vrchol stupně 0 nezveme izolovaný (nemá žádné sousedy)

### Regulární graf

- Graf je **r-regulární** pokud stupeň každého vrcholu grafu je r
- graf je **regulární,** pokud je r-regulární pro libovolné r

### Podgraf

- Graf $H$ je **podgrafem** grafu $G$, když
    - $V (H) ⊆ V (G)$
    - $E(H) ⊆ E(G)$

**Graf $H$ je indukovaným podgrafem grafu $G$, když**

> Indukovaný podgraf je takový podgraf grafu G, který obsahuje podmnožinu vrcholů původního grafu G a mezi těmito vrcholy musí být obsaženy všechny jejich hrany v původním grafu G.
> 
- Formálně
    - $V (H) ⊆ V (G)$
    - $E(H) = E(G) \cap \binom{V(H)}{2}$
    - Čili množina vrcholů $V(H)$ nám určuje hrany z $E(G)$ které musíme v podgrafu $H$  použít aby to byl indukovaný podgraf. Každá hrana $E(G)$, která obsahuje dvojci vrcholů z vybrané množiny $V(H)$ tedy musí být použita.

![Image](/assets/img/statnice-bi-spol-21-3-1.png)

### Úplný graf

- Úplný graf na **n** vrcholech **$K_n$** je graf $(V,\binom{V}{2})$, kde $|V|=n$

### Úplný bipartitní graf

$K_{n_1,n_2}$tvořený dvěma partitami o $n_1$ a $n_2$ vrcholech je graf 

**$A\cup B, \{\{a,b\}|a\in A, b\in B\},kde \ A\cap B = \empty, |A|=n_1,|B|=n_2$**

Graf je tvořen vrcholy ze sjednocení $A$ a $B$, a hrany jsou pouze mezi vrcholy kde každý vrchol je z jiné z disjunktních množin $A$ a $B$.

### Princip sudosti

- Pro každý graf $G=(V,E)$ platí, že

    **$\sum_{v\in V}{deg_G(v)}=2|E|$**

    čili suma stupňu vrcholů je právě dvojnásobek počtu hran.
    

### Cesta

Sekvence **unikátních** vrcholů a hran - $v_0, e_1, v_1, e_2,\dots$ taková, že $e_i = \{v_{i-1},v\}$ a $e_i ∈ E(G)$

> [!info]
>
> v cestě se neopakují vrcholy ani hrany

Pokud jsou koncové vrcholy $u,v$ mluvíme o této cestě jako o **$uv$-cestě**

**Z průvodce algoritmů (nutno se osprchovat)**

Podgraf grafu $G$ izomorfní s nějakou cestou $P_k$ se nazývá **cesta v grafu** $G$. **Délka
cesty** je počet hran v cestě, tedy číslo **k**. Má-li cesta Pk v grafu $G$ koncové vrcholy $u$
a $v$, mluvíme o cestě z $u$ do $v$, nebo o $u, v$-cestě .

### Vzdálenost v orientovaném grafu

> **Definice** vzdálenost $d(u,v)$
> 
> 
> Pro libovolné dva vrcholy $u,v$ ohodnoceného orientovaného grafu, **vzdálenost** $d(u,v)$ je minimum délek všech existujících $uv$-cest, případně $+\infin$, pokud žádná taková cesta neexistuje.
> 

Minimum je dobře definované, protože v konečném grafu existuje pouze končený počet cest.

> **Definice** nejkratší $uv$-cesta
> 
> 
> Nejkratší $uv$-cesta je libovolná $uv$-cesta, jejíž délka se rovná vzdálenosti $d(u,v)$.
> 

### Izomorfismus

> Funkce $f:V(G) \rightarrow V(H)$ je izomorfismus grafů $G$ a $H$, pokud
> 
> - $f$ je bijekce
>     - prosté - každému vzoru přiřazuje různý obraz
>     - na - pro každý obraz existuje alespoň jeden vzor
> - pro každou dvojci vrcholů $u,v \in V(G)$ platí, že $\{u,v\} \in E(G)$ právě když $\{f(u),f(v)\}\in E(H)$
>     
>     všechny hrany z $G$ mají obraz v grafu $H$ při aplikaci funkce $f$
>     

![Image](/assets/img/statnice-bi-spol-21-3-2.png)

### Automorfismus

Automorfismus grafu G je izomorfismus se sebou samým, tedy funkce $f: V(G) → V(G)$ taková, že opět splňuje

1. $f$ je bijekce
2. pro každou dvojici vrcholů $u, v ∈ V (G)$ platí $\{u, v\} ∈ E(G)$ právě tehdy, když $\{f (u), f (v)\} ∈ E(G)$

![Image](/assets/img/statnice-bi-spol-21-3-3.png)

→ automorfismus je taková permutace vrcholů, který zachovává “býti hranou”

- ukazuje symetrii grafu

### Strom

> Graf $G$ nazveme stromem pokud je acyklický a souvislý.
> 

**List**

Vrchol $v$  nazýváme listem stromu $G$, jestliže má stupeň $deg_G(v) = 1$ 

**Les**

Graf G je les pokud je acyklický

![Image](/assets/img/statnice-bi-spol-21-3-4.png)

**Věta o existenci listu**

> Každý strom $T$  s alespoň dvěma vrcholy obsahuje alespoň dva listy
> 
> - Důkaz
>     
>     > $P$  je nejdelší cestou v $T$
>     > 
>     > 
>     > $u,v$ jsou koncové vrcholy dané cesty
>     > 
>     - Sporem dokážeme, že $u,v$  jsou listy
>         - kdyby z $u$ vedly alespoň dvě hrany, jedna z nich bude patřit do $u,v$ cesty $P$ a zbývat bude ještě alespoň jedna hrana $e=\{u,w\}$
>         - jestliže $w\in V(P)$, byla by v $T$ kružnice
>         - jestliže $w \notin V(P)$, šla by cesta prodloužit a P by nebyla nejdelší
>         - vice versa pro pro vrchol $v$. $\square$

**Věta o trhání listu**

> $G=(V,E)$ je graf na alespoň 2 vrcholech, nechť $v$ je jeho list. Následující tvrzení jsou pak ekvivalentní:
> 
> - $G$ je strom
> - $G-v$ je strom
> - Důkaz
>     - $G$ je strom $\Rightarrow G-v$ je strom
>         - Myšlenka důkazu
>             - Předpokládáme, že $G$ je strom a potřebujeme dokázat, že po odebrání listu zůstane $G$  stromem.
>             - tzn. Po odebrání listu musíme zachovat, že lze najít cestu mezi libovolnými vrcholy.
>                 - Daná cesta obsahuje dva listy a to jsou právě počáteční a konečný vrchol, podle tvrzení o existenci listu.
>                 - Všechny takové cesty jsou podgrafem $G-v$, takže $G-v$ musí být také souvislý.
>             - $G-v$ je bez kružnic triviálně, protože jestliže byl bez kružnic, odebrání hrany kružnici nevytvoří.
>         - $G-v$ je souvislý
>             - 2 libovolné vrcholy $x,y\in V \setminus v$ a cesta $P$ mezi nimi v G. (G je souvislý, takže existuje)
>             - P neobsahuje jiné vrcholy stupně 1 než $x,y$, tedy nemůže obsahovat $v$
>             - $\forall P\subseteq G-v$, takže $G-v$ je také souvislý,
>         - $G-v$ neobsahuje kružnici
>             - $G-v$ je podgraf stromu $G$, nemůže tedy obsahovat kružnici.
>         - $G$ je tedy strom. $\square$
>     - $G-v$ je strom $\Rightarrow G$ je strom
>         - $G$ je bez kružnic
>             - Vrácením listu do stromu nemůžeme přidat kružnici.
>         - G je souvislý
>             - Mezi každými dvěma vrcholy $x,y\in V \setminus\{v\}$ vede cesta i v $G-v$, takže musí vést i v G.
>             - Cesta z libovolného $x$ do $v$ vznikne prodloužením existující cesty mezi $x$ a $w$ až do vrcholu $v$, kde $w$ je jediným sousedem $v$.
>         - G je tedy strom. $\square$

**Charakterizace stromů**

> $G=(V,E)$ je graf, následující tvrzení jsou ekvivalentní.
> 
> - $G$ je strom
> - $\forall u,v \in V$ $\exists$ právě jedna $u$-$v$-cesta.
> - $G$ je souvislý a vynecháním libovolné hrany vznikne nesouvislý graf.
> - $G$ je souvislý a $|V| = |E| − 1.$
> - **Důkaz**
>     - $G$ je strom $\Rightarrow$ $\forall u,v\in V \exists$ právě jedna $u$-$v$-cesta
>         - Strom je souvislý, takže určitě existuje pro každý vrchol $u$-$v$-cesta.
>         - Pro spor předpokládejme, že existují dva vrcholy pro které existují alespoň dvě různé cesty.
>             - $P_1 = a_1,\dots,a_k$   $P_2=b_1,\dots,b_l$  $(a_1=b_1=u, a_k=b_l=v)$
>             - To znamená, že existuje část cesty, kde prochází stejnými vrcholy, a poté se opět někde spojí.
>                 - To je však spor s předpokladem, že G je strom a neobsahuje kružnice. $\square$
>                 
>                 ![Image](/assets/img/statnice-bi-spol-21-3-5.png)
>                 
>     - $\forall u,v\in V \exists$ právě jedna $u$-$v$-cesta $\Rightarrow$$G$  je strom
>         - Z předpokladu vyplývá, že G je souvislý.
>         - Pokud by v G byla kružnice, existovali by mezi nějákými dvěma vrcholy dvě cesty, což je ve sporu s předpokladem
>         - G je tedy strom. $$ $\square$
>     - $G$ je strom $\Rightarrow$ $G$ je souvislý a vynecháním libovolné hrany vznikne nesouvislý graf
>         - Souvislost je splněna triviálně.
>         - Pro spor předpokládejme, že existuje hrana $e=\{u,v\}$, kterou můžeme vynechat a graf $G - e = (V, E\setminus\{e\})$ zůstane souvislý.
>             - pak v $G$ musí existovat $u$-$v$-cesta. Po vrácení hrany $e$ však vznikne v grafu $G$ kružnice.
>             - To je ve sporu s předpokladem, že G je strom.
>                 
>                 ![Image](/assets/img/statnice-bi-spol-21-3-6.png)
>                 
>                 Ilustrace u-v hrany, která by přidáním vytvořila cyklus. 
>                 
>     - $G$ je souvislý a vynecháním libovolné hrany vznikne nesouvislý graf $\Rightarrow G$ je strom
>         - Souvislost je spolněna, je třeba dokázat neexistenci kružnic.
>         - Pro spor předpokládejme, že **vynecháním** libovolné **hrany** **vznikne** **nesouvislý graf** a současně, že **$G$ obsahuje kružnici $C$**.
>             - Jestliže vynecháme hranu $e \in C$, pak se $G$ nerozpadne na dvě komponenty, protože pro libovolné dva vrcholy poskytne zbytek kružnice $C$ alternativní cestu.
>             - Pro hrany kružnice $C$ tedy očividně neplatí předpoklad, spor. $\square$
>     - $G$ je strom $\Rightarrow$ $G$ je souvislý a $|V|=|E|+1$
>         - Souvislost je splněna.
>         - pro $|V|=|E|+1$ indukce podle  $|V|$
>         - pro $|V|=1$ tvrzení platí triviálně, takže uvažujeme $|V|>1$
>             - Podle věty o existenci listů v stromě $G$ list $v$
>             - Podle věty o trhání listů je $G'=G-v$ také strom.
>             - Z indukčního předpokladu platí $|V(G')| = |E(G')| + 1$
>             - Vrátíme li do $G’$ list $v$, zvýšíme počet hran o jedna.
>             - $|V| = |V(G')|+1 = (|E(G')+1) + 1 = |E| + 1$
>     - $G$ je souvislý a $|V|=|E|+1 \Rightarrow$ $G$ je strom
>         - Indukce podle $|V|$, pro $|V|=1$  tvrzení platí triviálně.
>         - Z předpokladu plyne, že v G existuje list, protože:
>             - Z předpokladu plyne, že $\sum_{u\in V}{deg_G(u)} =2|E|=2|V|-2$
>             - Kdyby všechny stupně v $G$ byly alespoň 2, pak  $\sum_{u\in V}{deg_G(u)} \geq 2|V|$
>                 - Z tohoto plyne, existuje vrchol $v$ se stupněm nejvýše 1.
>                 - $G$ je souvislý, $v$ tedy nemůže mít stupeň 0.
>                 - $v$ tedy musí být list stromu $G$
>         - $G'=G-v$ je souvislý a splňuje $|V(G')|=|E(G')|+1$ jelikož jsme odebrali jeden vrchol a jednu hranu.
>         - $G'$ je tedy dle indukčního předpokladu strom.
>         - A z toho plyne dle věty o trhání listů, že $G$ je také strom.

 

## Procházení grafu do šířky (BFS)

vychází z informací v Cesta 

- Princip algoritmu
    - Udržujeme si (asociované) pole předchůdců a (asociované) pole vzdálenosti
    - Udržujeme frontu otevřených (nenavštívených) vrcholů dosažitelných z už uzavřených (navštívených) vrcholů.
    - Při navštívení vrcholu ho vyjmeme z fronty a všechny jeho sousedy do fronty přidáme. Poté navštívený vrchol uzavíráme.
- Důkaz časové složitosti
    - BFS má při reprezentaci grafu G seznamem sousedů časovou složitost $\mathcal{O}(|V|+|E|)$
    - Každý vrchol je do fronty přidán pouze jednou a pouze jestliže je právě nenalezený. Jakmile je otevřený a následně zavřený, už nemůže nikdy být nenalezený a tedy ani znovu přidán do fronty.
    - V každé iteraci cyklu je jeden vrchol odebrán z fronty a uzavřen. Takže dojde nanejvíc na $\mathcal{O}(|V|)$ iterací.
    - Celkový počet iterací cyklu procházení sousedů je nejvýše dvakrát více než je počet hran v grafu. (můžeme se na souseda koukat z obou stran hrany)
    - Celková složitost je tedy $\mathcal{O}(|V|+|E|)$. $\square$

**Důkaz správnosti**

trivka proste je to správně. $\square$ (důkaz nechávám za cvičení čtenáři) 

## Určení souvislých komponent

> Souvislé komponenty lze zjistit spuštěním BFS/DFS z každého vrcholu.
> 

![Image](/assets/img/statnice-bi-spol-21-3-7.png)

### Souvislá komponenta

- Indukovaný podgraf $H$ grafu $G$ je **souvislou komponentou,** pokud
    - je souvislý a

    **neexistuje žádný souvislý podgraf $F, F\neq H$, grafu $G$ takový, že $H \subseteq F$**

    Souvislá komponenta je tedy maximální souvislý podgraf grafu $G$
    

### Souvslý graf

Graf $G$ je souvislý právě tehdy, když obsahuje **právě jedinou souvislou komponentu**

## Topologické uspořádání (TopSort)

Lineární uspořádání vrcholů **orientovaného acyklického grafu (DAG)** takové, že pro každou orientovanou hranu (u,v) platí, že vrchol u přichází v uspořádání dříve než vrchol v.

> [!info]
>
> Topologické uspořádání existuje **pouze pro orientované acyklické grafy (DAG)**

> Topologické uspořádání (**TU**) orientovaného grafu $G = (V, E)$ je takové seřazení vrcholů $V = \{v_1,\dots, v_n\}$,  že pro každou orientovanou hranu $(v_i, v_j ) \in E$ platí $i < j$.
> 

**Zdroj**

Vrchol $v$ orientovaného grafu $G$ do kterého nevede žádná hrana.

**Stok**

Vrchol $v$ orientovaného grafu $G$  ze kterého nevede žádná hrana

### Hledání TU - TopSort

- Zkoumaný graf může obsahovat cyklus, algoritmus ho musí detekovat a sdělit, že nelze topologicky uspořádat.

**Věta o existenci zdroje a stoku.**

> $G$ je DAG právě tehdy, když obsahuje alespoň jeden zdroj a jeden stok.
> 
> - Důkaz
>     - Sporem pro existenci zdroje (analogicky pro stok) předpokládáme, že v $G$ neexistuje zdroj.
>     - Zvolíme libovolný vrchol $v_1 \in V$. Do něj dle předchozího předpokladu vede alespoň jedna hrana z nějákého vrcholu $v_2$.
>     - Do $v_2$  musí také vést orientovaná hrana z vrcholu $v_3$, atd. atd.
>     - nejpozději po n krocích se však nějáký vrchol musí zopakovat.
>     - To však znamená, že v $G$ je cyklus. Spor. $\square$
- Princip algoritmu
    - Nejprve si vypočítáme vstupní stupně pro všechny vrcholy do asociativního pole $\delta[v]$, kde vrchol $v$ je klíč a hodnota je současný vstupní stupeň.
    - Udržujeme frontu $Q$ s vrcholy $v\in V$, pro které platí, že $\delta[v]=0$.
    - V cyklu vždy odebereme prvek $v$ z fronty $Q$ a vypíšeme. (Výsledek)
    - Následně snížíme všem jeho následníkům vstupní stupeň o jedna.
        - $\delta[x]=\delta[x] - 1 \leftarrow \forall x | x \in e=\{v,x\}, e\in E(G),$
    - Všechny vrcholy, které nově mají vstupní stupeň roven 0 přidáme do fronty.
        - $Q = Q\cup{x}\leftarrow\forall x|\delta[x]=0$
    - Jestliže jsme nezpracovali všechny vrcholy, byl v grafu cyklus.
- Důkaz správnosti
    - Předpokládejme, že $G$ je orientovaný graf a existuje alespoň jeden zdroj $z$ a všechny zdroje přidáme do fronty vrcholů se vstupním stupněm $Q$.
    - Cyklus pokaždé odstraní z fronty jeden ze zdrojů a tím ho de facto “odstraní” z grafu. Přepočítá vstupní stupně následníků zdroje a nově vzniklé zdroje přidá do fronty.
    - Existence hrany $(v_i,v_j)$ znemožňuje vložit vrchol $v_j$ do fronty $Q$ dříve než $v_i$ protože vrchol $v_j$ by v té době určitě měl $\delta[v_j] \geq 1$ a podmínka pro vložení je, že $\delta[v_j] =0$.
    - Jesltliže jsou v okamžiku zpracování celé fronty zpracovány všechny vrcholy grafu $G$ znamená to, že bylo nalezeno nějaké TU DAGu.
    - Jestliže je fronta prázdná, ale zbývají nezpracované vrcholy grafu G, znamená to, že už nemáme žádné zdroje, čili každý vrchol má vstupní hranu a graf tedy musel obsahovat orientovaný cyklus. Pro daný cyklus a vrcholy dostupné z něj už nelze topologicky uspořádat.
    - Algoritmus tedy správně detekuje cyklus a zastaví se po $\mathcal{O}(|V|)$  iteracích cyklu.

**Časová a paměťová složitost**

> Algoritmus TopSort na orientovaném grafu $G = (V,E)$  reprezentovaný polem následníků má časovou složitost $\mathcal{O}(|V|+|E|)$.
> 
- Výpočet pole vstupních stupňů trvá $\mathcal{\theta}(|E|)$
- Vložení zdrojů do fronty trvá $\mathcal{O}(|V|)$
- Každý vrchol je do fronty vložen maximálně jednou, takže tělo cyklu probíhá $\mathcal{O}(|V|)$.
    - uvnitř cyklu každá hrana může být odebrana nejvýše jednou, takže časová složitost snižování stupňů následníků zkoumaného vrcholu je $\mathcal{O}(|E|)$
- Celková časová složitost je tedy $\mathcal{O}(|V|+|E|)$
- Graf G, pole $\delta[]$, fronta $Q$ vše zaberou $\mathcal{O}(|V|+|E|)$ paměti.

## Minimální kostry grafu

### Kostra grafu

> Nechť $G = (V, E)$ je souvislý graf. Podgraf $K$ grafu $G$ nazveme **kostrou grafu** $G$, pokud $V(K) = V$ a $K$ **je strom**.
> 

Pro nalezení nějaké kostry v souvislém grafu lze upravit algoritmus BFS, protože pole předchůdců nám definuje hrany kostry.

### Váha hran

> O vahách hran
> 
> - U souvislých neorientovaných grafů přiřaďme každé hraně $e\in E(G)$ váhu $w(e)$, kde $w: E\rarr\mathbb{R}$. Takový graf nazýváme hranově ohodnocený.
> - Váhovou funkci můžeme rozšířit na podgrafy a říkáme, že váha podgrafu je součet vah jeho hran.

### Jarníkův algoritmus

- Idea algoritmu
    - Začneme se stromem, který má právě jeden libovolný vrchol a žádnou hranu.
    - Vybereme nejlehčí incidentní hranu s tímto vrcholem.
    - Přidáme ji do stromu i s novým koncovým vrcholem.
    - Postup opakujeme pro incidentní hrany se současným stromem dokud nezbývají vrcholy, které bychom ještě mohli přidat.

**Konečnost algoritmu**

> Jarníkův algoritmus se po $|V|-1$ iteracích zastaví a vrátí nějákou kostru zadaného grafu $G=(V,E)$.
> 
- Graf $T$ konstruovaný algoritmem vzniká postumným přidáváním listů.
    - T je v každém okamžiku stromem.
- V každé iteraci se o jeden vrchol zvětší. Dokud $V(G)\ne V(T)$, musí díky souvislosti existovat hrana mezi $V(G)$ a $V(T)\setminus V(T)$, kterou může algoritmus přidat.
- Algoritmus se tedy zastaví jakmile $V(G)=V(T)$
- Tehdy je $T$ kostrou.

**Elementární řezy v grafu**

> Nechť $A$ je podmnožina vrcholů grafu $G=(V,E)$ a množina $B$ je její doplněk $B=V\setminus A$. Množině hran s jedním vrcholem z $A$ a druhým z $B$ říkám elementárním řezem grafu $G$ určený množinami $A$ a $B$.
> 

> Nechť $G$ je graf s unikátními hranami a $R$ je elementární řez grafu $G$ a $e$ je nejlehčí hrana řezu $R$. Poté platí, že každá minimální kostra grafu $G$ hranu $e$ obsahuje.
> 
> - Důkaz
>     - Dokážeme obměněnou implikaci, že jestliže nějáká kostra $T$  neobsahuje hranu $e$, není daná kostra pak minimální.
>     - Označme $A$ a $B$ jako množiny určující elementární řez $R$.
>     - Nechť hrana $e=\{a,b\},\ a\in A,\ b\in B$  je nejlehčí hranou z $R$
>     - Nechť T je kostra, která neobsahuje $e$
>     - Protože T je strom, existuje v něm i cesta $P(a,b)$, která určitě alespoň jednou prochází řezem $R$.
>         - Musí zde existovat, protože jestliže by neexistovala, tak T není strom a neexistovala by cesta mezi každými dvěma vrcholy.
>         - Zároveň musí procházet řezem alespoň jednou, protože, jinak by Strom nepropojoval dané množiny $A$ a $B$
>     - Nechť $f=\{a',b'\},\ a\in A,\ b\in B$, je nějáká hrana řezu $R \setminus e$.
>     - Z kostry $T$ nyní hranu $f$ odebereme. tím se kostra rozpadne na dva stromy $T_A$ a $T_B$, z nichž jeden obsahuje $a$ a druhý $b$.
>     - Přidáním hrany $e$ nyní strom opět spojíme a získáme jinou kostru $T'$.
>     - Platí, že $w(T') = w(T)-w(f)+w(e)$
>     - Protože hrana $e$ byla nejmenší hranou řezu platí, že $w(f) \gt w(e)$.
>     - Proto musí platit, že $w(T')\lt w(T)$ a tím pádem $T$ není minimální kostra.$\square$

**Korektnost algoritmu**

> Souvislý graf s unikátními váhami má právě jednu kostru a Jarníkův algoritmus ji vytvoří.
> 
- Jarníkův algoritmus v každém kroku přidává nejlehčí hranu řezu mezi již vybranými vrcholy v kostře a zbytkem grafu.
- To podle lemmatu o elementárních řezech a minimálních kostrách znamená, že pokaždé vybírá hranu, která bude v minimální kostře.
- Všechny kostry daného grafu mají stejný počet hran a tím pádem vytvořená kostra je právě minimální kostra. $\square$

### Kruskalův algoritmus

> Kruskalův algoritmus je také typ hladového algoritmu. Je založen na tom, že nejprve seřadí hrany podle velikosti a od nejmenší přidává hrany. Ty hrany, které by vytvořily cyklus zahazuje.
> 

**Správnost algoritmu**

> Kruskalův algoritmus se zastaví a vydá minimální kostru.
> 
> - Důkaz
>     
>     Konečnost: cyklus se vykoná |E| krát pro každou hranu.
>     
>     Správnost:
>     
>     - Dokážeme že jestliže algoritmus přidá hranu $e=\{u,v\}$ do kostry $T$ musí tato hrana být součástí minimální kostry.
>         - Jestliže totiž přidá hranu $e$, stane se to pouze pokud je $e$ součástí elementárního řezu mezi $T_u$ a zbytkem grafu. Tato hrana totiž musí spojovat dva různé stromy $T_u$ a $T_v$ lesa $T$.
>         - Tato hrana musí být zároveň ta nejlehčí hrana elementárního řezu, protože jestliže by existovala lehčí, byla by vybrána dříve a přidána do $T$.
>         - Hrana $e$ tedy musí ležet v minimální kostře podle lemmatu o řezech.
>     - Nyní ukážeme, že je výsledný $T$ souvislý.
>         - Pro spor uvažujme, že je nesouvislý a existují dva stromy $T_u$ a $T_v$ lesa $T$ a elementární řez oddělující strom $T_u$ od zbytku grafu.
>         - protože je $G$ je souvislý, je tento elementární řez neprázdný a má nějákou hranu $e$.
>         - Když algoritmus zkoumal hranu $e$ nemohla tvořit cyklus, takže by ji algoritmus musel přidat. To je ve sporu, že je nesouvislý.
>     - Výstupem algoritmu je tedy kostra, která je podgrafem minimální kostry - tedy minimální kostra. $\square$
>     
- Pomocná struktura Union find

## Nejkratší cesta v ohodnoceném grafu

> Pro problém hledání nejkratší cesty v ohodnoceném grafu uvažujeme váhu hrany jako její délku. Jako vzdálenost cesty definujeme součet délek jejích hran.
> 

**Lemma o zjednodušování sledů**

> Pokud jsou délky hran kladné, pak pro každý $uv$-sled existuje $uv$-cesta stejné nebo kratší délky.
> 
> - Důkaz
>     - Jestliže sled není cestou, znamená to, že v něm existují opakující se vrcholy.
>     - Označme $t$ jako první vrchol, kde k opakování dojde.
>     - Část sledu mezi prvním a druhým výskytem $t$ ve sledu můžeme vystřihnout a získáme $uv$-sled menší délky, protože jsme odebrali nejméně jednu hranu.
>     - Opakování postupu pro každé takové $t$ nám dá cestu s menší vahou (nebo rovnou, jestliže žádné takové $t$ ve sledu neexistuje). $\square$
> - Důsledek o **nejkratším sledu**
>     
>     > Jestliže jsou délky hran grafu $G=(V,E)$ kladné, pak pro libovolné dva vrcholy $u,v\in V$ existuje nějáký $uv$-sled a ten je zároveň nejkratší $uv$-cestou.
>     > 
>     > - Důkaz
>     >     - Nejkratší cesta je jedním ze sledů.
>     >     - Pokud by tvrzení neplatilo, musel by existovat nějáký kratší sled.
>     >     - Ten by však podle předchozího lemmatu šel zjednodušit na ještě kratší cestu.
> - Důsledek o **trojúhelníkové nerovnosti**
>     
>     > Jsou li délky hran kladné, platí pro vzdálenosti trojúhelníková nerovnost, že $d(u,v)\le d(u,w) + d(w,v)$ pro libovolné $u,v,w\in V$
>     > 
>     > - Důkaz
>     >     - Pokud je $d(u,w)$  anebo $d(w,v)$ nekonečná, platí triviálně.
>     >     - V opačném přípaě uvažujme spojení nejkratší $uw$-cesty s $wv$-cestou v nějáký $uv$-sled.
>     >     - Tento $uv$-sled má délku $d(u,w)+d(w,v)$, a ted podle předchozího důsledku nemůže být kratší než nejkratší $uv$-cesta, která má délku $d(u,v)$. $\square$

### Dijkstra

> Problém je definován následovně:
> 
> - Vstup: Orientovaný graf $G=(V,E)$ s kladnými délkami hran $l:E\rarr\mathbb{R}^+$ a počáteční vrchol $v_0$
>     - Výstup: Pole vzdáleností z vrcholu $v_0$ a pole předchůdců pro všechny vrcholy grafu $G$.
> 
> Dijkstra je zobecněním algoritmu procházení do šířky, kdy se nejkratší vzdálenost vrcholů ve frontě může měnit (protože jsme našli kratší cestu) a frontu prioritizujeme podle vzdálenosti od $v_0$.
> 
- Idea algoritmu
    - Procházíme graf do šířky a místo toho abychom otevírané následníky přidávali do klasické fronty, přidáváme je do prioritní fronty, kde jejich priorita je určena současnou nejlepší nalezenou délkou cesty od počátečního vrcholu. (vyšší priorita - nižší vzdálenost)
    - Procházení začínáme z vrcholu $v_0$ a označujeme ho tedy jako první za otevřený a jako prvního ho vytahujeme z fronty.
    - Vzdálenost v poli vzdáleností všech ostatních vrcholů nastavujeme na $+\infin$.
    - Jejich předchůdce nastavujeme na $\perp$.
    - Poté jako u procházení do šířky postupně iterujeme přes všechny současně otevřené vrcholy v prioritní frontě a u všech následníků kontrolujeme vzdálenost od $v_0$.
        - Uvažujme následníka $n$ vrcholu $v$ a délku cesty $h(v) + l((v,n))$, kterou se k němu dostaneme přes $v$. Jestliže je tato cesta kratší než jeho současná nejlepší délka $h(n)$, upravíme prioritu uvnitř fronty a hodnotu $h(n)$ na novou kratší vzdálenost a nastavíme $v$ jako předchůdce $n$.
            - Tomuto přístupu obecně říkáme relaxace.
        - Po relaxaci všech následníků vrchol uzavíráme.
    - Při výběru vrcholu, který právě analyzujeme vybíráme z fronty ten s nejnižší vzdáleností od $v_0$.

**Konečnost a správnost algoritmu**

> Dijkstra na grafu s kladnými délkami hran se v konečném čase zastaví a po jeho skončení budou všechny vrcholy uzavřeny s $h(v)=d(v_0,v)$
> 
> - Důkaz
>     
>     > Důkaz dokážeme kombinací 4 vlastností algoritmu. (O,M,D,V)
>     > 
>     
>     > Vlastnost **O (Ohodnocení)**
>     > 
>     > - Ohodnocení $h(v)$ nikdy neroste a je-li konečné, rovná se po celý průběh algoritmu délce nějákého $v_0v$-sledu.
>     > - Důkaz
>     >     - Indukcí podle doby běhu Dijkstra.
>     >     - Na počátku tvrzení platí triviálně protože jediné konečné ohodnocení je $h(v_0)=0$.
>     >     - Kdykoliv dojde ke změně h(w), dojde pouze k jeho snížení pomocí relaxace otevřeného vrcholu $v$ s konečným $h(v)$, jehož následníkem je $w$.
>     >     - Podle indukčního předpokladu existuje nějáký $v_0v$-sled délky $h(v)$.
>     >     - Jeho rozšíření o hranu $w$ vznikne $v_0w$-sled délky $h(v)+l((v,w)$, což je přesně nová hodnota $h(w)$. $\square$
>     
>     > Vlastnost **M (Monotonie)**
>     > 
>     > - V každém kroku výpočtu platí, že $h(z)\le h(o)$ pro $z$ uzavřený vrchol a $o$ otevřený vrchol. Speciálně pak platí, že již zavřený vrchol algoritmus Dijkstra znovu nikdy neotevře.
>     > - Důkaz
>     >     - Vždy vybíráme otevřený vrchol $v$ s nejmenším $h(v)$.
>     >     - před relaxací $v$  tedy musí platit, že $h(z)\le h(v) \le h(o)$, kde $z,o$ jsou libovolný uzavřený, respektive otevřený vrchol.
>     >     - Když vrchol relaxujeme a prozkoumáváme jeho následníky mohou nastat dvě situace:
>     >         - Následník $w$ je již uzavřený a nemůže se jeho hodnota měnit, protože již před relaxací platilo, že $h(w)\leq h(v)$.
>     >         - Následník $w$ je otevřený a jeho hodnota se může snížit, ale pouze na hodnotu $h(v) + l((v,w))$. Nikdy nedojde k snížení $h(w)$ pod $h(v)$ nebo $h(z)$ jakéhokoliv uzavřeného $z$
>     >     - Když bychom otevřeli již uzavřený vrchol $z$, muselo by platit, že $h(v)+l((v,z))\lt h(z)$, což nelze. $\square$
>     
>     > Vlastnost **D (Dosažitelnost)**
>     > 
>     > - Jestliže se Dijkstra zastaví, uzavřené vrcholy jsou právě vrcholy dosažitelné z $v_0$.
>     > - Důkaz
>     >     - Prvním otevřeným a následně uzavřeným vrcholem je $v_0$.
>     >     - Vrchol je otevřen právě když je do té doby nenalezeným následníkem dříve otevřeného vrcholu a tudíž je dosažitelný z $v_0$.
>     >     - Jestliže je vrchol dosažitelný, pak byl někdy otevřený. Kdyby nebyl, existoval by dosažitelný vrchol $v$, který nikdy nebyl otevřený. Z dosažitelnosti víme, že existuje nějáký nejkratší $v_0v$-sled. V této posloupnosti bude existovat vrchol první vrchol, který nikdy nebyl otevřený $u$. Vrchol $u$ má na sledu předchůdce $w$, který však už otevřený je, protože $u$ je první neotevřený. Při relaxování vrcholu $w$ však muselo dojít k otevření všech následníků, čili i $u$. Spor.
>     >     - Jestliže je vrchol $$ $w$ otevřen, musel být do té doby nenalezený a je následníkem dříve otevřeného vrcholu, který ale pro otevření musel být dosažitelný z $v_0$, takže i $w$ je dosažitelný přes nějáký otevřený vrchol kterému je následníkem.
>     >     - V konečném grafu jsou všechny otevřené vrcholy následně někdy relaxovány a tedy i uzavřeny. $\square$
>     
>     > Vlastnost **V (Vzdálenost)**
>     > 
>     > - Když se Dijkstra zastaví, je $h(w)=d(v_0,w)$ pro všechny $w\in V$.
>     > - Důkaz
>     >     - Pro důkaz definujeme špatné vrcholy jako ty, pro které platí, že $h(v)\neq d(v_0,v)$.
>     >     - Pro důkaz sporem předpokládejme, že existují nějáké špatné vrcholy.
>     >     - Víme, že $v_0$ není špatný, protože $h(v_0)= 0 = d(v_0,v_0)$
>     >     - Nechť $w$ je špatný vrchol takový, že nejkratší cesta v $G$ z $v_0$ do $w$ používá nejmenší možný počet hran.
>     >     - Nechť $v$ je předchůdce $w$ na dané cestě z $v_0$.
>     >     - Kdyby byl $v$ špatný, volili bychom ho namísto $w$, protože určitě bude mít menší počet hran na cestě z $v_0$. Platí tedy $h(v)=d(v_0,v)$
>     >     - Vrchol $v$ byl jistě nekdy otevřený a následně relaxovaný. Při relaxaci byla aktuální hodnota $h(w)>d(v_0,w)$ a toto platí do zastavení algoritmu.
>     >     - V tom případě ale po relaxaci $v$ muselo platit, že $h(w)\le d(v_0,v)+l((v,w))$. Spor.

> Časová složitost algoritmu Dijkstra s použitím binární haldy jako prioritní fronty je $\mathcal{O}(|E|\log|V|)$
> 
> - Důkaz
>     - Inicializace haldy a pole vzdáleností trvá $\mathcal{O}(|V|)$
>     - ExtractMin z haldy se volá nejhůře $|V|$ krát, tedy celková složitost je $|V|\log|V|$.
>     - DecreaseKey se pro může pro každý vrchol volat nejhůře $|E|$ krát, takže celková složitost operací je $\mathcal{O}(|E|\log|V|)$

### Relaxace

> Jde o zobecnění algoritmu Dijkstra, který připouští obecné ohodnocení hran a bude vybírat libovolný otevřený vrchol $v$ s konečným hodnocením $h(v)$, který relaxuje a následně zavře.
> 
- Důsledkem je, že uzavřený vrchol může být opět otevřen.
- Stavy vrcholu tedy znamenají toto:
    - **otevřený**: byl relaxovaný a má relaxovat své následníky.
    - **uzavřený**: po své relaxaci provedl relaxaci následníků.

 

Následující 3 vlastnosti platí pro jakoukoliv strategii výběru z otevřených vrcholů pro relaxaci jejich následníků.

> Vlastnost **O (Ohodnocení)**
> 
> - Ohodnocení $h(v)$ nikdy neroste a je-li konečné, rovná se po celý průběh algoritmu délce nějákého $v_0v$-sledu.
> - Důkaz
>     - Indukcí podle doby běhu Dijkstra.
>     - Na počátku tvrzení platí triviálně protože jediné konečné ohodnocení je $h(v_0)=0$.
>     - Kdykoliv dojde ke změně h(w), dojde pouze k jeho snížení pomocí relaxace otevřeného vrcholu $v$ s konečným $h(v)$, jehož následníkem je $w$.
>     - Podle indukčního předpokladu existuje nějáký $v_0v$-sled délky $h(v)$.
>     - Jeho rozšíření o hranu $w$ vznikne $v_0w$-sled délky $h(v)+l((v,w)$, což je přesně nová hodnota $h(w)$. $\square$

> Vlastnost **D (Dosažitelnost)**
> 
> - Jakmile se algoritmus zastaví, uzavřené vrcholy jsou právě vrcholy dosažitelné z $v_0$.
> - Důkaz
>     - Prvním otevřeným a následně uzavřeným vrcholem je $v_0$.
>     - Vrchol je poprvé otevřen právě když je do té doby nenalezeným následníkem dříve otevřeného vrcholu a tudíž je dosažitelný z $v_0$.
>     - Naopak kdyby existoval dosažitelný, ale neuzavřený vrchol, existoval by nejbližší vrchol $v$, který však dosažitelný je a musel daný vrchol někdy otevřít. Spor.
>     - Pokud se Relaxace zastaví, znovu otevře již uzavřený vrchol jen konečně-krát, takže stačí uvážit pouze situaci při posledním uzavřením předchůdce $v$ na nejkratší cestě.

> Vlastnost **V (Vzdálenost)**
> 
> - Když se algoritmus zastaví, je $h(w)=d(v_0,w)$ pro všechny $w\in V$.
> - Důkaz
>     - Pro důkaz definujeme špatné vrcholy jako ty, pro které platí, že $h(v)\neq d(v_0,v)$.
>     - Pro důkaz sporem předpokládejme, že existují nějáké špatné vrcholy.
>     - Víme, že $v_0$ není špatný, protože $h(v_0)= 0 = d(v_0,v_0)$
>     - Nechť $w$ je špatný vrchol takový, že nejkratší cesta v $G$ z $v_0$ do $w$ používá nejmenší možný počet hran.
>     - Nechť $v$ je předchůdce $w$ na dané cestě z $v_0$.
>     - Kdyby byl $v$ špatný, volili bychom ho namísto $w$, protože určitě bude mít menší počet hran na cestě z $v_0$. Platí tedy $h(v)=d(v_0,v)$
>     - Vrchol $v$ byl jistě naposledy otevřený a následně relaxovaný. Při jeho poslední relaxaci byla aktuální hodnota $h(w)>d(v_0,w)$ a toto platí do zastavení algoritmu.
>     - V tom případě ale po relaxaci $v$ muselo platit, že $h(w)\le d(v_0,v)+l((v,w))$. Spor.

### Bellman-Ford

> Relaxační algoritmus podobný Dijkstra, který **připouští záporné délky**, ale **zakazuje záporné cykly**.
> 
- Namísto haldy používá obyčejnou frontu, takže volíme vždy nejstarší vrchol k relaxaci.
- Následníky při relaxaci přidáváme (opět) pouze pokud jsme jim zkrátili vzdálenost k $v_0$ (tzn. můžeme relaxovat uzavřený i otevřený vrchol)

**Fáze výpočtu**

> Definujeme **fáze výpočtu** následovně:
> 
> - Nechť $A_0=\{v_0\}$
> - Fáze $F_0=$ otveření počátečního vrcholu, čili všech vrcholů množiny $A_0$,
> - $A_i$ je množina vrcholů, které byly relaxovány jako následníci vrcholů z množiny $A_{i-1}$
> - Vytvoření množiny vrcholů $A_i$ se nazývá fáze $F_i$.
- Jestliže je nalezena kratší vzdálenost k uzavřenému vrcholu je znovu otevřen.
- Kratší vzdálenost k otevřenému vrcholu můžeme nalézt vícekrát než je vyjmut z fronty a uzavřen.
- Během výpočtu může daný vrchol postupně patřít do více $A_i$.

**Lemma Význam $h(v)$ v B-F a konečnost**

> Pro každý nalezený vrchol $v$ platí, že na konci fáze $F_i$ je $h(v)\le l(S)$, kde $S$ je nejkratší $v_0v$-sled o nejvýše $i$ hranách.
> 
> - Důkaz
>     
>     Indukcí podle $i$
>     
>     - Pro $i=0$ platí triviálně. Jediný vrchol dosažitelný sledem délky 0 je $v_0$ sám a $h(v) = 0$ a $h(v)=+\infin$ pro všechny ostatní $v$.
>     - Nechť $i>0$. Volíme nějáký nalezený vrchol $v$ nalezený ve fázi $F_i$
>     - Označme $S$ nejkratší $v_0v$ sled o nejvýše $i$ hranách a $e(S)$ jako počet hran sledu $S$.
>     - Pokud je $e(S)<i$ platilo určitě i na konci pedchozí fáze $F_{i-1}$ a jelikož ohodnocení neroste, bude platit i nadále.
>     - pokud $e(S)=i$, označme $uv$ jeho poslední hranu a $S'$ podlsed z $v_0$ do $u$.
>     - Na konci fáze $F_{i-1}$ je z IP $h(u)\le l(S')$
>     - Na tutu hodnotu musel být $h(u)$ nastaveno nejpozději ve fázi $F_{i-1}$, čímž byl vrechol $u$ otevřen.
>     - Nejpozději ve fázi $F_i$ proto musel být vrchol $u$ relaxován.
>     - Na začátku relaxace muselo stále platit $h(u)\le l(S')$, hodnota se mohla změnit, ale určitě ne zvýšit.
>     - Po relaxaci tedy platí, že $h(v)\le h(u) + l((u,v))\le l(S') + l((u,v)) = l(S)$. $\square$

**Důsledek pro konečnost**

> Nechť $G=(V,E)$ a $n=|V|$. Pokud $G$ neobsahuje záporné cykly, po fázi $F_n$ se B-F zastaví.
> 
> - Důkaz
>     - Po fázi $F_{n-1}$ jsou ohodnocení $h(v)$ všech vrcholů $v\in V$ shora omezena délkami nejkratších cest, protože cesty mají nejvýše $n-1$ hran.
>     - Ve fázi $F_n$ se tedy ohodnocení hran už nemůže menit a algoritmus už žádný vrchol neotevře a skončí.

**Časová složitost**

> V grafu bez záporných cyklů nalezne B-F všechny vzdálenosti z vrcholu $v_0$ v čase $\mathcal{O}(|V|\cdot|E|)$
> 
> - Důkaz
>     - Podle důsledku pro konečnost se po $|V|$ fázích algoritmus zastaví a podle vlastnosti $D$ algoritmu a Lemmatu o významu $h(v)$ na konci vrátí správný výsledek.
>     - Během jedné fáze přitom relaxuje každý vrchol své následníky nejvýše jednou, takže celá fáze dohromady trvá $\mathcal{O}(|E|)$. $\square$
