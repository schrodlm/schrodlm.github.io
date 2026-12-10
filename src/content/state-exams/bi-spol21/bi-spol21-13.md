---
lang: cs
okruh: BI-SPOL.21
predmet: BI-MA1.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 1
title: "BI-SPOL.21-13"
---
# BI-SPOL.21-13

> Limita posloupnosti, limita a spojitost reálné funkce jedné reálné proměnné, nástroje pro výpočet limit, asymptotické chování funkcí a posloupností (horní, dolní a těsné asymptotické meze, asymptotická ekvivalence).

## Kontext

### Omezená množina

> Množinu reálných čísel $A\subset\mathbb{R}$ nazýváme omezenou, právě když existuje reálná konstanta $K>0, K\in\mathbb{R}$ taková, že pro každé $x\in A$ platí nerovnost $|x|<K$. Množinu A nazýváme neomezenou, právě když není omezená. Tedy pro každé reálné konečné $K>0$ existuje $x\in A$ splňující $|x|\ge K$.
> 

### Okolí bodu

> Nechť $a\in \mathbb{R}$ je reálné číslo a $\varepsilon \in \mathbb{R}$ je kladné $\varepsilon>0$. Otevřený interval $(a-\varepsilon,a+\varepsilon)$ nazýváme okolím bodu $a$ o poloměru $\varepsilon$ a značíme $U_a(\varepsilon)$. Taky lze nazvat $\varepsilon$-okolí bodu $a$.
> 

### Hromadný bod množiny

> Bod $\alpha\in\mathbb{R}$ nazveme hromadným bodem množiny $M\subset\mathbb{R}$, přávě když v každém okolí $U_a(\varepsilon)$ bodu $\alpha$ leží nějáký prvek množiny $M$ rozdílný od $\alpha$.
> 

### Sudost a lichost funkce

> Mějme funkci $f:A \rarr \mathbb{R}$, jejíž definiční obor je symetrický vůči počátku, tedy pro každé $x\in D_f$je i $-x\in D_f$. Funkci $f$ nazýváme
> 
> - **sudou**, právě když pro každé $x\in D_f$ platí $f(-x)=f(x)$.
> - **lichou**, právě když pro každé $x \in D_f$ platí $f(-x) = -f(x)$
- ***Chování vůči součtu/součinu***
    - **Součet** dvou **sudých** funkcí je **sudá** funkce. **Součet** dvou **lichých** funkcí je **lichá** funkce.

    **Součin dvou sudých nebo lichých funkcí je sudá funkce. Součin sudé a liché funkce je lichá funkce.**

### Vybranná posloupnost

> Nechť $(a_n)_{n=1}^\infty$ je libovolná posloupnost a $(k_n)_{n=1}^\infty$ je ostře rostoucí posloupnost přirozených čísel. Pak posloupnost $(a_{k_n})_{n=1}^\infty$ nazýváme **posloupností vybranou z posloupnosti $(a_n)_{n=1}^\infty$**. Posloupnost $(a_{k_n})_{n=1}^\infty$ nazýváme také **podposloupností posloupnosti $(a_n)_{n=1}^\infty$**.
> 

### O vztahu limity posloupnosti a hromadných bodů množiny

> Mějme množinu $M\subset\R$. Bod $b\in\overline\R$ je hromadným bodem množiny $M$, právě když existuje **posloupnost** $(a_n)_{n=1}^\infty$ jejíž členy všechny leží v $M$ a pro její limitu platí $\displaystyle\lim_{n\rarr+\infin}{a_n}=b$.
> 

### O vztahu podposloupností a hromadných bodů posloupností

> Bod $\alpha\in\overline\R$ je hromadným bodem posloupnosti $(a_n)_{n=1}^\infty$, právě když existuje vybranná posloupnost $(a_{k_n})_{n=1}^\infty$ mající limitu $\alpha$.
> 

### Bolzano-Weierstrass (hromadný bod omezené posloupnosti)

> Každá omezená číselná posloupnost má hromadný bod $\alpha$ ležící v $\mathbb{R}$.
> 

### Bolzano-Cauchy (konvergence posloupností bez limit)

> Posloupnost $(a_n)_{n=1}^\infty$je konvergentní, právě když pro každé $\varepsilon >0$ existuje $N \in \N$ takové, že pro každé $n,m > N$ je $|a_n-a_m|<\varepsilon$.
> 

### O limitě monotonní posloupnosti

> Každá reálná monotónní posloupnost má limitu. Tato limita je konečná, právě když je daná posloupnost omezená.
> 

### Inverzní funkce

Inverzní funkce k funkci $f$ je funkce $f^{-1}$, který každému výstupu funkce $f$ přiřadí zpět jeho původní vstup.

Formálně platí:

$$
f(f^{−1}(x))=x \quad \text{a} \quad  f^{−1}(f(x))=x
$$

> [!warning]
>
> Funkce $f$ má inverzní funkci právě tehy, když je
>
> - prostá (injektivní) - tedy žádně dvě různé hodnoty nemají stejný obraz

## Limita posloupnosti

### Definice posloupnosti

Zobrazení množiny přirozených čísel $\mathbb{N}$ do $\mathbb{R}$ nazýváme reálná číselná posloupnost.

Zapisujeme symbolem $(a_n)^{\infty}_{n=1}$.

### Definice limity posloupnosti

> Reálná posloupnost $(a_n)_{n=1}^\infin$ má limitu $\alpha\in\overline{\R}$
, právě když pro každé okolí $U_\alpha$ bodu $\alpha$ lze nalézt $N\in \mathbb{N}$ takové, že pro všechna $n\in\mathbb{N}$ větší nebo rovno $N$ platí $a_n\in U_\alpha$
> 

$$
\lim_{n\rarr\infin}(a_n)=\alpha \Leftrightarrow  (\forall U_\alpha)(\exists N\in\mathbb{N})(\forall n\in \mathbb{N})(n\ge N \Rightarrow a_n\in U_\alpha)
$$

- Alternativně pro $\alpha\in \mathbb{R}$
    - Okolí $U_\alpha$ je v tomto případě tvaru $(\alpha - \varepsilon, \alpha + \varepsilon)$ pro nějaké kladné $\varepsilon$.
    - Inkluze $a_n \in U_\alpha$ platí, právě když $|a_n-\alpha|\lt\varepsilon$.

    **platí tedy:**

    $$
    \lim_{n\rarr\infin}=\alpha \in \mathbb{R} \Leftrightarrow (\forall \varepsilon \in \mathbb{R}, \varepsilon>0)(\exists N\in\mathbb{N})(\forall n \in \mathbb{N})(n\ge N \Rightarrow |a_n - \alpha|\lt \varepsilon)
    $$
    
- Alternativně pro $\alpha = +\infin$

    **Okolí bodu $+ \infin$ jsou totiž intervaly tvaru $(c,+\infin)$.**

    $$
    \lim_{n\rarr\infin}(a_n)=+\infin \Leftrightarrow (\forall c \in \mathbb{R})(\exists N \in \mathbb{N})(\forall n \in \mathbb{N})(n\ge N \Rightarrow a_n > c)
    $$
    
    - pro $\alpha = -\infin$ ekvivalentně

### Příklady s použitím definice

- Dokažte, že limita posloupnosti $a_n=n^2$  je rovna $+\infin$.
    - $c>0$ libovolné. Zvolíme-li přirozené $N > \sqrt{c}$, pak pro každé $n\ge N$ platí $n\ge N \gt \sqrt{c}$ a tudíž $a_n=n^2\gt c$.
    - pro $c \le 0$ je situace jednoduchá. Pro každé přirozené n platí $n^2>c$.
- Dokažte tvrzení $\lim_{n\rarr\infin}\frac{1}{n}=0$
    - $\varepsilon$ je libovolné
    - $|a_n-0|=|\frac{1}{n}|=\frac{1}{n}<\varepsilon$ je ekvivalentní podmínce $n\gt\frac{1}{\varepsilon}$. Stačí tedy k danému $\varepsilon$ volit libovolné $N\in \mathbb{N}$ splňující $N>\frac{1}{\varepsilon}$.

    **poté pro $n\ge N$ platí $\frac{1}{n} \le \frac{1}{N} \lt \varepsilon$**

    ![Image](/assets/img/statnice-bi-spol-21-13-1.png)
    
    Ilustrace volby N pro jedno konkrétní $\varepsilon$
    

## Limita funkce

Popisuje jak se funkce $f$ chová na okolí zadaného bodu $a \in \mathbb{R}$, případně na okolí $\pm \infty$.

### Definice

> Mějme funkci $f:D_f\rarr\mathbb{R}$, hromadný bod $a\in \overline{\mathbb{R}}$ množiny $D_f$ a bod $b\in\overline{\mathbb{R}}$. Funkce $f$ má v bodě $a$ limitu rovnou $b$, právě když pro každé okolí $U_b$ bodu $b$ existuje okolí $U_a$ bodu $a$ takové, že pokud $x\in D_f \cap U_a$ a $x\ne a$  pak $f(x)\in U_b$.
> 

**Symbolicky**

$$
\lim_{x\rarr a}{f(x)}=b \Leftrightarrow (\forall U_b)(\exists U_a)(\forall x\in U_a\cap D_f \setminus\{a\})(f(x)\in U_b)
$$

**Poznatky**

pojem limity posloupnosti je přirozeně zahrnut v definici limity funkce

![Image](/assets/img/statnice-bi-spol-21-13-2.png)

### 🚯 Vztah $\lim_{x \to a} f(x)$ a $f(a)$

Hodnota limity funkce $f$ v bodě $a$ závisí pouze na chování funkce $f$ na okolí bodu $a$ **mimo** bod $a$. Vysvětleme tento fakt pomocí následujících pozorování:

- Limita funkce $f$ v bodě $a$ může být různá od funkční hodnoty $f(a)$, existuje-li.

**Příklad 1**

funkce $f(x) := sgn \hspace{1mm} x^2$ definovaná na celém $\R$. Ačkoliv pro funkční hodnotu platí $f(0) =0%$, pro limitu máme $\displaystyle \lim_{x \to 0}f(x) = 1$

- funkce $f$ v bodě $a$ ani nemusí být definovaná , přesto limita může existovat

**Příklad 2**

funkce $f(x) := sgn \frac{1}{x^2}, D_f = \R \setminus \{0\}$. Ačkoliv 0 nepatří do $D_f$ platí $\displaystyle \lim_{x \to 0}f(x) = 1$

### Jednostranná limita funkce

> Budiž $f:A\rarr\mathbb{R}$, a $a\in\mathbb{R}$ a označme $M_+:=A\cap(a,+\infin)$ a $M_-:=A\cap(-\infin,a)$.
> 
> - Potom limita funkce $f$ v bodě $a$ zprava definujeme jako limitu zúžení funkce $f$ na množinu $M_+$ a značíme ji $\lim_{x \to a+} f(x) := \lim_{x \to a} ({f|}_{M_+})(x)$.
> - Podobně limitu funkce $f$ v bodě $a$ zleva definujeme jako limitu zúžené funkce $f$ na množině $M_-$ a značíme ji $\lim_{x \to a-} f(x) := \lim_{x \to a} ({f|}_{M_-})(x)$

![Image](/assets/img/statnice-bi-spol-21-13-3.png)

### Vztah limit a jednostranných limit

Říká, že existuje $\lim_{x \to a} = b \Leftrightarrow ( \lim_{x \to a^+} = b \land \lim_{x \to a^-} = b)$.

> Mějme funkci $f:D_f\rarr\mathbb{R}$  a nechť $a\in\mathbb{R}$ je hromadným bodem množiny $D_f\cap(a,+\infin)$ i $D_f\cap(-\infin,a)$. Potom limita $\lim_{x\rarr a}{f(x)}$ existuje a je rovna $b\in \overline{\mathbb{R}}$, právě když existují obě jednostranné limity $\lim_{x\rarr a+}{f(x)}$ a $\lim_{x\rarr a-}{f(x)}$ a obě jsou rovny $b$.
> 

**<u>Důsledek</u>**

Pokud platí aslespoň jedna z podmínek:

1. obě jednostranné limity funkce $f$ v bodě $a$ existují, ale <u>**jsou různé**</u>
2. alespoň jedna z jednostranných limit neexistuje 

potom limita funkce $f$ neexistuje.

### 🚯 O jednoznačnosti limit

Funkce $f$ má v bodě $a$ nejvýše jednu limitu.

## Spojitost funkce

### Spojitost v bodě

> Nechť $f$ je funkce a nechť bod $a\in D_f$. Řekněme, že funkce je spojitá v bodě $a$, právě když pro její limitu v bodě $a$ platí
> 
> 
> $$
> \begin{equation*}\lim_{x\to a} f(x) = f(a).\end{equation*}
> $$
> 
> Dále zavádíme další pojmy:
> 
> - Funkce $f$ je spojitá v bodě $a$ zprava, když platí, že $\displaystyle\lim_{x\to a+} f(x) = f(a)$.
> - Funkce $f$ je spojitá v bodě $a$ zleva, když platí, že $\displaystyle\lim_{x\to a-} f(x) = f(a)$.
- Důsledky a vlastnosti
    - Funkce $f$ definovaná na okolí $U_a$ bodu $a$ je spojitá v bodě $a$, právě když je spojitá v bodě $a$ zleva i zprava.
    - Součet a součin dvou funkcí $f$ a $g$ definovaných a spojitých na okolí $U_a$ bodu $a$ je funkce spojitá v bodě $a$. Pokud navíc $g(a)\ne 0$, pak podíl $\frac{f}{g}$ je funkce spojitá v bodě $a$.
    - Buďte $g$ funkce definovaná na okolí $U_a$ bodu $a$ a spojitá v bodě $a$ a funkce $f$ definovaná na okolí $U_{g(a)}$ bodu $g(a)$ a spojitá v bodě $g(a)$. Potom složená funkce $f \circ g$ je spojitá v bodě $a$.

### Spojitost na intervalu

> Funkce $f$ je spojitá na intervalu $J$, právě když $f|_J$ je spojitá v každém bodě intervalu $J$.
> 

> Funkci $f$ nazýváme spojitou, právě když je $f$ spojitá v každém bodě svého definičního oboru.
> 

Platí tedy:

- spojitá na intervalu $(a,b)$, právě když $f$ je spojítá v každém bodě $x \in (a,b)$
- spojitá na intervalu $\langle a, b \rangle$, právě když $f$ je spojitá v každém bodě $x \in (a,b)$ , v bodě $a$  je spojitá zprava a v bodě $b$ spojitá zleva.

### 🚯Spojitost inverzní funkce

> Buď $f$ ryze monotónní a spojitá funkce na intervalu $I$. Potom její inverzní funkce $f^{-1}$ je také ryze monotónní a spojitá na intervalu $J:=f(I)$.
> 

### Příklad (spojitost $\sin$ a $\cos$)

> [!note]
>
> Funkce $\sin$ a $\cos$ jsou spojité v každém bodě $a \in \mathbb{R}$.

Víme, že:

$$
\lim_{x\to0} \sin x = 0 \quad \text{a} \quad \lim_{x\to 0}{\cos{x}} = 1
$$

Podle součtového vzorce pro funkci $\sin$ platí

$$
\begin{align*}
\sin x &= \sin\big( (x - a) + a \big) \\
    &= \sin (x-a) \cos (a) + \cos (x-a) \sin (a)\end{align*}
$$

Tedy podle věty o limitě složené funkce a součinu/součtu limit platí

$$
\begin{equation*}
\lim_{x\to a} \sin x = 0 \cdot \cos(a) + 1 \cdot \sin a = \sin a.
\end{equation*}
$$

Což ukazuje spojitost funkce $\sin$. Spojitost funkce $\cos$ se ukáže analogicky.

## Nástroje pro výpočet limit

### Věta o vytlačení do nekonečna

> Mějme dvě funkce $f$ a $g$ a bod $a\in\overline\R$ a nechť existuje okolí $U_a$ bodu $a$ splňující
> 
> - $D_f\cap U_a = D_g \cap U_a$ , označme jako $M$,
> - $a$ je hromadným bodem $M$,
> - pro všechna $x\in M \setminus \{a\}$ platí, že $f(x)\le g(x)$.
> 
> Potom platí následující tvrzení:
> 
> - Pokuf je $\lim_a f = +\infty$, potom i $\lim_a g = +\infty$
> - Pokud je $\lim_a g = -\infty$, potom i $\lim_a f = -\infty$

### Věta o limitě sevřené funkce (Squeeze theorem)

> Mějme tři funkce $f$, $g$, a $h$ a bod $a\in\overline\R$. Nechť existuje okolí $U_a$ bodu $a$ splňující:
> 
> - $D_f \cap U_a = D_g \cap U_a = D_h \cap U_a$, označme $M$
> - $a$ je hromadným bodem množiny $M$,
> - pro všechna $x\in M\setminus\{a\}$ platí nerovnosti $f(x)\le g(x) \le h(x)$.
> 
> Nechť dále existují limity funkcí $f$ a $h$ v bodě $a$ mající společnou hodnotu $b\in\overline\R$, tj
> 
> $$
> \begin{equation*}\lim_{x \to a} f(x) = \lim_{x\to a} h(x) = b.\end{equation*}
> $$
> 
> Potom existuje i limita $g$ v bodě $a$ a je také rovna $b$, tj $\displaystyle\lim_{x\to a} g(x) = b$
> 

### Věta o limitě součtu/součinu/podílu

Nechť $f$  a $g$ jsou funkce a $a$ je hromadným bodem $D_f \cap D_g$. Nechť dále existují limity $\lim_{a}{f}$ a $\lim_a g$.

Potom rovnosti

$$
\begin{align*}
\lim_a (f + g) &= \lim_a f + \lim_a g, \\
    \lim_a f \cdot g &= \lim_a f \cdot \lim_a g, \\
    \lim_a \frac{f}{g} &= \frac{\lim_a f}{\lim_a g},\end{align*}
$$

platí v případě, že jsou algebraické operace na pravé straně definovány

### Věta o limitě složené funkce

> Nechť $f$ a $g$ jsou funkce, $a$, $b$, $c$ jsou prvky $\overline\R$ a platí čtyři podmínky
> 
> 1. $\displaystyle\lim_{x\to a} g(x) = b$,
> 2. $\displaystyle\lim_{x\to b} f(x) = c$,
> 3. bod $a$ je hromadným bodem množiny $D_{f\circ g}$,
> 4. $(\exists U_a)(\forall x\in D_g\cap U_a \smallsetminus \{a\})(g(x) \neq b)$ nebo $(b\in D_f \ \textnormal{a} \ f(b) = c)$
> 
> Potom pro limitu složené funkce $f \circ g$ platí $\displaystyle\lim_{x\to a} (f \circ g)(x) = c$.
> 

**Vysvětlení bodu 4**

![Image](/assets/img/statnice-bi-spol-21-13-4.png)

### Věta o limitě vybrané posloupnosti

> Nechť posloupnost $(a_n)_{n=1}^\infin$ má limitu $\alpha \in \overline{\mathbb{R}}$. Pak každá vybraná posloupnost z $a_n$ má také limitu $\alpha$.
> 

### Věta o limitě zúžení

> Mějme funkci $f$ a bod $a\in \overline{\mathbb{R}}$, který je hromadným bodem definičního oboru $D_f$ funkce $f$. Dále uvažme množinu $M\subset D_f$ takovou, že bod $a$ je stále jejím hromadným bodem.
> 
> 
> Potom pokud limita  $\displaystyle \lim_{x \to a} f(x) = b \in \overline{\R}$, pak i pro funkci $g:=f|_M$, zúžení funkce $f$ na množinu $M$ platí $\displaystyle \lim_{x \to a} g(x) = b$
> 

Věta o limitě zúžení je přímým důsledkem Heineho věty

### Heineho věta

> Limita $\displaystyle \lim_{x\rarr a}{f(x)}$ je rovna $b\in \overline{\mathbb{R}}$, právě když $a$ je hromadným bodem $D_f$ a pro každou posloupnost $(x_n)_{n=1}^{\infin}$ s limitou rovnou $a$, jejíž členy splňují $\{x_n|n\in\mathbb{N}\}\subset D_f \setminus\{a\}$ platí $\displaystyle \lim_{n \to \infty} f(x_n) = b$.
> 

**Simplified**

$\lim_{x→a}f(x)=b$  $\Leftrightarrow$ pro každou posloupnost ($x_n$) takovou, že $x_n\in D_f, x_n\neq a$ a $\lim_{n\to +\infty}x_n=a$, platí $\lim_{n\to +\infty}f(x_n)=b$.

### Podílové kritérium pro posloupnosti

> Buď $(a_n)_{n=1}^\infty$ posloupnost kladných čísel a nechť existuje limita
> 
> 
> $$
> q := \lim_{n\to\infin} \frac{a_{n+1}}{a_n}
> $$
> 
> Potom platí následující implikace:
> 
> - pokud $q<1$, pak limita posloupnosti $(a_n)_{n=1}^\infty$ je rovna 0, tj $\displaystyle\lim_{n\to\infty} a_n = 0$,
> - pokud $q>1$, pak $\displaystyle\lim_{n\to\infty} a_n = +\infty$

## Asymptotická horní mez ($\mathcal{O}$) a striktně větší horní mez ($o$)

### $\mathcal{O}$ (asymptotická horní mez)

> Mějme dvě funkce $f,g$ a bod $a \in \overline{\R}$
 takový, že $a$ je hromadným bodem množiny $D_f \cap D_g$ a existuje okolí $V_a$ splňující $V_a\cap D_f = V_a \cap D_g$.
> 
> 
> Řekněme, že funkce $f$ je asymptoticky shora omezená funkcí $g$ pro $x$ jdoucí k $a$, symbolicky 
> 
> $$
> f(x)=\mathcal{O}(g(x))\ pro \ x\rarr a
> $$
> 
> právě když existuje kladná konstanta $c\in \mathbb{R}$ a okolí $U_a$ bodu $a$ tak, že pro všechna $x\in(U_a\cap D_f \cap D_g)  \smallsetminus \{a\}$
>  platí,
> 
> $$
> |f(x)| \leq c \cdot |g(x)|.
> $$
> 
> - Pro milovníky symbolů
>     
>     $$
>     f:D_f\rarr\mathbb{R},\\
>     g:D_g\rarr\mathbb{R},\\ a \in \overline{\R}, \textnormal{a je hromadným bodem množiny } D_f\cap D_g
>     \\ \exists V_a \textnormal{ tak, že } V_a\cap D_f = V_a\cap D_g \\ 
>     f(x)=\mathcal{O}(g(x)) \textnormal{ pro } x\rarr a \Leftrightarrow (\exists c \gt 0, c\in \mathbb{R}) (\exists U_a)\\ (\forall x \in (U_a\cap D_f \cap D_g) \setminus \{a\}) \Rightarrow |f(x)|\le c \cdot |g(x)|)
>     $$
>     

### $o$ (striktně větší horní mez)

**Definice**

> Mějme dvě funkce $f,g$ a bod $a$ takový, že je hromadným bodem $D_f\cap D_g$ a zároveň existuje okolí $V_a$ splňující $V_a\cap D_f = V_a \cap D_g$.
> 
> 
> Řekněme, že funkce $f$ je asymptoticky shora striktně omezená funkcí $g$ pro $x$  jdoucí k $a$, symbolicky:
> 
> $$
> f(x)=o(g(x)) \textnormal{ pro } x\rarr a,
> $$
> 
> právě když pro ***každé*** kladné $c\in\mathbb{R}$ existuje okolí $U_a$ bodu $a$ tak, že pro všechna $x\in U_a \cap D_f \cap D_g$ platí, že 
> 
> $$
> |f(x)| < c\cdot |g(x)|.
> $$
> 
- Vlastnosti
    - Vztah $o$ je tranzitivní ⇒ Pokud $f(x)=o(g(x))$ a $g(x)=o(h(x))$ pro $x \rarr a$, poté platí $f(x)=o(h(x))$ pro $x\rarr a$
    - Pokud $f(x)=o(g(x))$ a $h(x)=o(g(x))$ pro $x \rarr a$. pak $f(x) + h(x) =o(g(x))$ a $f(x)\cdot h(x) = o(g(x)^2)$ pro $x\rarr a$.

**Pro posloupnosti**

> [!note]
> 💡 Jelikož jediným hromadným bodem definičního oboru posloupností je $+ \infin$ a proto chování posloupností pomocí asymptotických horních mezí $\mathcal{O}$ a $o$ můžeme porovnávat pouze pro $x\rarr +\infin$.

> Definice:
> 
> 
> $$
> a_n=\mathcal{O}(b_n) \stackrel{\textnormal{def}}{\Leftrightarrow} (\exists c>0)(\exists N\in \N)(\forall n \in \mathbb{N})(n>N\Rightarrow|a_n|\le c|b_n|)
> 
> $$
> 
> $$
> a_n=\mathcal{o}(b_n) \stackrel{\textnormal{def}}{\Leftrightarrow} (\forall c>0)(\exists N\in \N)(\forall n \in \mathbb{N})(n>N\Rightarrow|a_n|\lt c|b_n|)
> 
> $$
> 

### O vztahu limit a o, $\mathcal{O}$ (asymptotických horních mezích) funkcí

> Mějme dvě funkce $f\colon A \to \R$, $g\colon B \to \R$ a bod $a\in\overline{\R}$. Dále předpokládáme, že
> 
> - Bod $a$ je hromadným bodem množiny $A$ i $B$
> - Existuje okolí $U_a$ bodu takové, že $U_a \cap A = U_a \cap B$
> - a pro všechna $x$ z množiny $U_a \cap B$ různá od $a$ platí nerovnost $g(x)\ne 0$
> 
> Potom platí následující implikace
> 
> - Pokud limita $\displaystyle \lim_{x\to a} \left| \frac{f(x)}{g(x)} \right| \in \R$, pak $f(x) = \mathcal{O}(g(x))$ pro $x\rarr a$
> - Platí $\displaystyle \lim_{x\to a} \left| \frac{f(x)}{g(x)} \right| = 0$, právě když $f(x) = o(g(x))$ pro $x\rarr a$
> - Platí $\displaystyle\lim_{x\to a} \frac{f(x)}{g(x)} = 1$, právě když $f(x) \sim g(x)$ pro $x\rarr a$

## Asymptotické vztahy $\omega$, $\Omega$, $\Theta$

### Asymptotická dolní mez $\Omega$

**Definice**

> Řekněme, že posloupnost $(a_n)_{n=1}^\infin$ je asymptoticky zdola omezená posloupností $(b_n)_{n=1}^\infin$, symbolicky $a_n=\Omega(b_n)$ pro $n\rarr +\infin$, právě když existuje kladná konstanta $c\in \mathbb{R}$ a přiřozené $N\in\mathbb{N}$ tak, že pro všechna $n\ge N$ platí $|a_n|\ge c\cdot |b_n|$
> 
- Vlastnosti
    - $a_n=\Omega(b_n)$, právě když $b_n = \mathcal{O}(a_n)$
    - $a_n=\Omega(a_n)$
    - Tranzitivita

### Striktně menší dolní mez $\omega$

**Definice**

> Řekněme, že posloupnost $(a_n)_{n=1}^\infin$ je asymptoticky zdola striktně omezená posloupností $(b_n)_{n=1}^\infin$, symbolicky $a_n=\omega(b_n)$ pro $n\rarr +\infin$, právě když pro každé kladné $c\in \mathbb{R}$ a přiřozené $N\in\mathbb{N}$ tak, že pro všechna $n\ge N$ platí $|a_n|\gt c\cdot |b_n|$
> 
- Vlastnosti
    - $a_n=\omega(b_n)$, právě když $b_n = \mathcal{o}(a_n)$
    - pokud $a_n=\omega(b_n)$, pak $a_n=\Omega(b_n)$
    - Tranzitivita

### Asymptotická těsná mez $\Theta$

**Definice**

> Řekněme, že posloupnost$(a_n)_{n=1}^\infin$ je téhož řádu jako posloupnost $(b_n)_{n=1}^\infin$, symbolicky $a_n=\Theta(b_n)$ pro $n \rarr \infin$, právě když existují kladné konstanty $c_1,c_2 \in \mathbb{R}$ a $N\in \mathbb{N}$ tak, že pro všechna $n\ge N$ platí $c_1|b_n|\le|a_n|\le c_2|b_n|.$
> 
- Vlastnosti
    - $a_n=\Theta(b_n)$, právě když $b_n=\Theta(a_n)$
    - Vztah $\Theta$ kombinuje $\Omega$ a $\mathcal{O}$ v následujícím smyslu: $a_n=\Theta(b_n)$, právě když $a_n=\Omega(b_n)$ a $a_n=\mathcal{O}(b_n)$
    - Tranzitivita
    - Je relací ekvivalnece

### O vztahu limit a $\Omega,\omega,\Theta$ (asymptotických vztahů) posloupností

> Mějme dvě posloupnosti $(a_n)_{n=1}^\infty$, $(b_n)_{n=1}^\infty$. Dále předpokládejme, že všechny členy posloupnosti $(b_n)_{n=1}^\infty$ jsou nenulové. Potom platí následující implikace.
> 
> - Pokud $\displaystyle \lim_{n\to\infty} \left|\frac{a_n}{b_n}\right| > 0$, potom $a_n = \Omega(b_n)$. (dolní asymptotická mez)
> - Pokud $\displaystyle \lim_{n\to\infty} \left|\frac{a_n}{b_n}\right| = +\infin$, potom $a_n = \omega(b_n)$. (striktně dolní asymptotická mez)
> - Pokud $\displaystyle \lim_{n\to\infty} \left|\frac{a_n}{b_n}\right| \in(0, +\infin)$, potom $a_n = \Theta(b_n)$. (asymptotická těsná mez)
