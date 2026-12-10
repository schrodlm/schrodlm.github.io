---
lang: cs
okruh: BI-SPOL.21
predmet: BI-MA2.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 1
title: "BI-SPOL.21-16"
---
# BI-SPOL.21-16

> Funkce více proměnných: diferenciální počet funkcí více proměnných (limita, parciální derivace, derivace, gradient, Hessova matice), kvadratické formy a jejich definitnosti, analytická metoda hledání lokálních extrémů funkcí více proměnných (bez omezení).

## Kontext

**Vektorový zápis proměnných $\text{\pmb x}$ v $\mathbb R^n$**

Vektory z $\mathbb R^n$ chápeme jako sloupcové vektory, tj. ztotožňujeme $\mathbb R^n$ s $\mathbb R^{n,1}$ , například

$$

\pmb x = (x_1, x_2, \ldots, x_n)^T = \begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{pmatrix} \in \R^n.

$$

### Euklidovská norma vektoru $\text{\pmb x}$

**Euklidovskou normu vektoru** $\text{\pmb x}\in\mathbb R^n$ definujeme předpisem

$$
\begin{equation*}
\| \text{\pmb x} \| := \sqrt{\sum_{j=1}^n x_j^2}\,.
\end{equation*}
$$

**Euklidovská vzdálenost dvou bodů $\text{\pmb x}$**

Euklidovská vzdálenost dvou bodů $\text{\pmb x}\in \mathbb R^n$ a $\text{\pmb y}
 \in \mathbb{R}^n$ představuje číslo

$$
\begin{equation*}
d(\text{\pmb x}, \text{\pmb y}) := \|\text{\pmb x} - \text{\pmb y}\| = \sqrt{\sum_{j=1}^n (x_j - y_j)^2}\,.
\end{equation*}
$$

![Image](/assets/img/statnice-bi-spol-21-16-1.png)

Znázornění Euklidovské délky vektoru a Euklidovské vzdálenosti dvou bodů v rovině

**Schwarzova nerovnost**

Pro každé $\text{\pmb x},\text{\pmb y}\in\R^n$ platí nerovnost

$$

 \begin{equation*}
| \text{\pmb x}^T \text{\pmb y} | \leq \|\text{\pmb x}\| \cdot \|\text{\pmb y}\|
\end{equation*}
$$

Navíc rovnost nastává právě tehdy, když jeden z vektorů je násobkem druhého.

**Trojúhelníková nerovnost**

Pro každé $\text{\pmb x},\text{\pmb y}\in\R^n$ platí

$$

 \begin{equation*}
\| \text{\pmb x} + \text{\pmb y} \| \leq \|\text{\pmb x}\|+ \|\text{\pmb y}\|.
\end{equation*}
$$

### Okolí bodu v $\mathbb R^n$

(stejné jako v $\mathbb R$, ale zobecněno pro více dimenzí)

Mějme bod $\text{\pmb a}\in \mathbb R^n$ a poloměr $\varepsilon > 0$. Potom okolím bodu $\text{\pmb a}$  o poloměru $\varepsilon$ nazýváme množinu všech bodů  $\text{\pmb x}\in \mathbb R^n$, jejichž vzdálenost od bodu $\text{\pmb a}$ je menší než $\varepsilon$ a značíme ho $U_a(\varepsilon)$. Tj. podrobně rozepsáno

$$
\begin{equation*}
U_{\text{\pmb a}}(\varepsilon) := \big\{ \text{\pmb x} \in \R^n \,\big|\, d(\text{\pmb x}, \text{\pmb a}) < \varepsilon \big\} \subset \R^n.
\end{equation*}
$$

### Hromadný bod množiny

(v podstatě stejný jako v $\mathbb R$, ale rozšířený pro více dimenzí)

Bod $\text{\pmb a} \in \mathbb R^n$ nazýváme hromadným bodem množiny $M\subset \mathbb R^n$, právě když v každém okolí bodu $\text{\pmb a}$ leží bod množiny $M$ různý od $\text{\pmb a}$.

**Vnitřní bod množiny**

O bodu $\text{\pmb a} \in M \sub \mathbb R^n$ řekneme, že je vnitřním bode množiny, právě když existuje okolí bodu $U_a$ bodu $\text{\pmb a}$ takové, že $U_{\text{\pmb a}}\sub M$

**Otevřená množina**

O množine $M \sub \mathbb R^n$ řekneme, že je otevřená, právě když pro každý bod $\text{\pmb a} \in M$ existuje okolí $U_{\text{\pmb a}}$ takové, že $U_{\text{\pmb a}}
 \sub M$.

**Hraniční bod množiny**

Bod $\text{\pmb a} \in \mathbb R^n$ nazveme hraničním bodem množiny $M$, právě když v každém okolí $U_{\text{\pmb a}}$ bodu $\text{\pmb a}$ existují $\text{\pmb x}, \text{\pmb y} \in U_{\text{\pmb a}}$ takové, že $\text{\pmb x} \in M$ a $\text{\pmb y}  \not\in M$. Hranicí množiny $M$ nazíváme množinu všech hraničních bodů.

## Diferenciální výpočet funkcí více proměnných

### Limita

- Definice

    **Lidský popis (i pro nevektorovou definici)**

    
    Máme $\lim_{\text{\pmb x} \to \text{\pmb a}} F(\text{\pmb x}) = \text{\pmb b}.$ 
    
    Pro každé okolí výsledku $U_\text{\pmb b}$, se snažíme najít okolí bodu limity $U_\text{\pmb a}$ takové, že funkční hodnota $f(\text{\pmb x})$ pro každé $\text{\pmb x}\in(U_\text{\pmb a}\cap D_f)\setminus\{\text{\pmb a}\}$ patří do okolí výsledku  $U_\text{\pmb b}$.
    
    > Ještě úplně jednodušeji, že ten výsledek limity je přibližně stejnej jako funkční hodnota všude okolo mimo $\text{\pmb a}$ (kam se “limitně blíží”).
    > 

    Mějme funkci $n$ reálných proměnných $F:D_F\rarr \R^m, D_F\sub\R^n$, a hromadný bod $\text{\pmb a}$ množiny $D_F$.
    
    Potom funkce $F$ má v bodě $\text{\pmb a}$ limitu $\text{\pmb b}\in \R^m$, právě když pro každé okolí $U_\text{\pmb b}$ bodu $\text{\pmb b}$ existuje okolí $U_\text{\pmb a}$ bodu $\text{\pmb a}$ takové, že pro každé $\text{\pmb x}
     \in (U_\text{\pmb a} \cap D_F)\setminus\{\text{\pmb a}\}$ pak platí, $F(\text{\pmb x}
    )\in U_\text{\pmb b}$.
    
    Symbolicky tuto situaci zapisujeme opět jako
    
    $$
    \begin{equation*}
    \lim_{\text{\pmb x} \to \text{\pmb a}} F(\text{\pmb x}) = \text{\pmb b}.
    \end{equation*}
    $$
    
    **Doplněk pro naše účely kdy pracujeme s funkcemi zobrazujícími jen do $\R$**

    
    Pokud $m=1$, pak ještě pro $\alpha\in\{+\infty,-\infty\}$
      klademe $\lim_{\text{\pmb x} \to \text{\pmb a}} F(\text{\pmb x}) = \alpha$ kdykoliv platí
    
    $$
    \begin{equation*}
    (\forall U_{\alpha})(\exists U_\text{\pmb a})(\forall \text{\pmb x} \in \R^n)(\text{\pmb x} \in (U_\text{\pmb a} \cap D_F) \smallsetminus \{\text{\pmb a}\} \Rightarrow F(\text{\pmb x}) \in U_{\alpha}).
    \end{equation*}
    $$
    
**Limita funkce a limity jejích složek**

Mějme (vektorovou) funkci $F:D_F \rarr \R^M, D_F\sub\R^n$, hromadný bod $\text{\pmb a}\in \R^n$ množiny $D_F$ a bod $\text{\pmb b} \in \R ^m$. Potom platí

**$\lim_{\text{\pmb x}\to \text{\pmb a}}{F(\text{\pmb x})}=\text{\pmb b}$, právě když $\lim_{\text{\pmb x}\to \text{\pmb a}}{\|F(\text{\pmb x})} -\text{\pmb b}\|=0$**

(Vlastně jenom explicitně popsaný že funkce se na okolí $\text{\pmb a}$ “blíží” k $\text{\pmb b}$. což se hodí pro důkazy nebo úvahy)

**Označme složky $F$ jako**

$$
F(\text{\pmb x})
=(F_1(\text{\pmb x}),\dots,F_m(\text{\pmb x}))^T, \quad \text{\pmb x}\in D_F
$$

Pak $\lim_{\text{\pmb x}\to \text{\pmb a}}{F(\text{\pmb x})}=\text{\pmb b}$, právě když $\lim_{\text{\pmb x}\to \text{\pmb a}}{F(\text{\pmb x})}=\text{\pmb{b}}_j$ pro každé $j \in \hat{m}$

**Co to znamená?**

Říká, že limita vektorové funkce existuje a rovná se vektoru $\text{\pmb b}$ jen tehdy, když existuje limita každé jednotlivé složky $F_j(\text{\pmb x})$ a tato limita se rovná odpovídající složce $\text{\pmb b}_j$ vektoru $\text{\pmb b}$.

- Srovnání s limitou funkce o jedné proměnné
    - Platí tvrzení o limitě zúžení stejně jako v MA1 s úpravami pro $\R^n$
    - Stejně tak platí tvrzení o součtu, násobku, součinu a podílu z MA1 s úpravami pro $\R^n$
    - Důsledky pro spojitost v bodě a intervalu (v $\R^n$ množině) je stejný. (součet násobek, složení)
        - Kromě spojitosti součinu a podílu funkcí, tu máme definovanou pouze pro zobrazení do  $\R^1$, které v MA2 nejvíc počítáme

### Parciální derivace

- Definice

    **Lidský popis**

    
    Derivace funkce podle nějaké z jejich proměnných
    

    Mějme reálnou funkci $n$ reálných proměnných $D_f \subset \R^n$, definovanou na okolí bodu $\text{\pmb a} \in D_f$ a $j\in \hat n$ a standardní bázový vektor $\text{\pmb e}$ o dimenzi $n$.
    
    Existuje-li limita
    
    $$
    \begin{equation*}
    \lim_{h \to 0} \frac{f(\text{\pmb a} + h \text{\pmb e}_j) - f(\text{\pmb a})}{h},
    \end{equation*}
    $$
    
    pak její hodnotu nazýváme **parciální derivací funkce $f$ v bodě $\text{\pmb a}$ podle $j$-té proměnné**, a značíme ji $\frac{\partial f}{\partial x_j}(\text{\pmb a})$, případně $\partial_{x_j} f(\text{\pmb a})$.
    
    > [!info]
    >
    > Při parciálním derivování podle $x_j$ se na ostatní proměnné díváme jako na konstanty a můžeme používat známá pravidla pro derivování.
    
    **Pokračování - rozšíření na množinu bodů**

    
    Označme $M$ jako množinu všech vnitřních bodů $\text{\pmb a}$ množiny $D_f$, ve kterých existuje limita. Potom funkci přiřazující  $\frac{\partial f}{\partial x_j}(\text{\pmb a})$ každému $\text{\pmb a}\in M\sub \R^n$ nazýváme **parciální derivací funkce $f$ podle $j$-té proměnné** a značíme ji
    
    $$
    \begin{equation*}
    \frac{\partial f}{\partial x_j}, \quad \text{případně} \quad \partial_{x_j} f.
    \end{equation*}
    $$
    
- Značení

    **Pro zápis derivací podle různých proměnných využíváme tento zápis.**

    
    $$
    \begin{equation*}
    \frac{\partial^2 f}{\partial x_k \partial x_j} := \frac{\partial}{\partial x_k} \left( \frac{\partial f}{\partial x_j} \right) :=\frac{\partial \left( \frac{\partial f}{\partial x_j} \right)}{\partial x_k}.
    \end{equation*}
    $$
    
    - Platí standardní postup aplikace

    **Při opakované derivaci podle stejné proměnné je zápis zjednodušen**

    $$
    \begin{equation*}
    \frac{\partial^2 f}{\partial x_k^2} := \frac{\partial^2 f}{\partial x_k \partial x_k}.
    \end{equation*}
    $$
    
    **Při derivaci vyššího řádu obdobně**

    
    $$
    \begin{equation*}
    \frac{\partial^3 f}{\partial x_1 \partial x_2^2}(1,2,3)
    \end{equation*}
    $$
    
    - Zde je myšlena parciální derivaci podle $x_1$  druhé parciální derivace funkce $f$ podle $x_2$ v bodě $(1,2,3)^T$.

**Geometrická interpretace parciální derivace**

Číselná hodnota parciální derivace funkce $f$ v bodě $\text{\pmb a}$ udává míru růstu/poklesu funkčních hodnot funkce $f$ v bodě $\text{\pmb a}$ ve směru $j$-té souřadné osy.

![Image](/assets/img/statnice-bi-spol-21-16-2.png)

Ilustrace k definici parciálních derivací $\frac{\partial f}{\partial x}(a)$   a $\frac{\partial f}{\partial y}(a)$  funkce dvou proměnných v jistém bodě.

- Příklad výpočtu

    **Pro $f(x,y) = x+xy + y$ platí derivace podle $x$ a $y$**

    
    $$
    \begin{align*}
    \frac{\partial f}{\partial x} (x, y) &= 1 + 1 \cdot y + 0 = 1 + y, \\
            \frac{\partial f}{\partial y} (x, y) &= 0 + x \cdot 1 + 1 = x + 1.\end{align*}
    $$
    
    **Pro $g(x, y, z) = e^y \cdot \sin(x+y) + z y$ platí**

    
    $$
    \begin{align*}
    \frac{\partial g}{\partial y}(x, y, z) &= e^y \cdot \sin(x+y) + e^y \cdot \cos(x + y) + z, \\
            \frac{\partial^2 g}{\partial z \partial y}(x,y,z) &= 1.\end{align*}
    $$
    

### Derivace

- Definice

    **Lidsky**

    
    V principu je hodně podobný derivaci funkce jedné $\R$ proměnné akorát je odečítána matice a ne číslo reprezentující derivaci .
    
    Postupně se přibližujeme blíže $\text{\pmb a}$ a hledáme míru poklesu/nárůstu na dané ose v limitě pro daný index vstupu a výstupu. Tím, že jsme v $n$ dimenzionálním prostoru, je ta míra nárůstu akorát v $\R^{m,n}$ matici pro každou kombinaci indexů vektorů na vstupu a výsledku.
    
    Jednotlivý prvky matice jsou parciální derivace podle jednotlivých proměnných. Respektive pokud $F(x)=(F_1(x),\dots,F_m(x))^T$ a $x=(x_1,\dots,x_n)^T$, pak prvek matice $DF(\text{\pmb a})$ na $i$-tém řádku a $j$-tém sloupci je $\frac{\partial F_i}{\partial x_j}(\text{\pmb a})$.
    
    Každý řádek matice $DF(\text{\pmb a})$ je tedy gradientem jedné složky funkce $F_i$ (pokud řádek chápeme jako řádkový vektor).
    

    Mějme zobrazení $F: D_F \to \R^m,\  D_F \subset \R^n$, definované na okolí bodu $\text{\pmb a}$.
    
    Derivací zobrazení $F$ v bodě $\text{\pmb a}$ nazýváme matici $DF(\text{\pmb a}) \in \R^{m,n}$ splňující
    
    $$
    \begin{equation*}
    \lim_{\text{\pmb x} \to \text{\pmb a}} \frac{\|F(\text{\pmb x}) - F(\text{\pmb a}) - DF(\text{\pmb a}) \cdot (\text{\pmb x} - \text{\pmb a}) \|}{\|\text{\pmb x} - \text{\pmb a}\|} = 0.
    \end{equation*}
    $$
    
    **Souvislost s derivací funkce jedné proměnné**

    
    Derivací takovéto funkce $f: D_f \to \R$, definované na okolí bodu $a$, v bodě $a$ jsme nazývali limitu:
    
    $$
    \begin{equation*}
    f'(a) = \lim_{x\to a} \frac{f(x) - f(a)}{x - a}.
    \end{equation*}
    $$
    
    Pokud je $f'(a) \in \R$ ($f$ je diferencovatelná v bodě $a$), pak je tato podmínka ekvivalentní podmínce
    
    $$
    \begin{equation*}
    0 = \lim_{x \to a} \left| \frac{f(x) - f(a)}{x - a} - f'(a) \right|
        = \lim_{x\to a} \frac{|f(x) - f(a) - f'(a)(x - a)|}{|x - a|},
    \end{equation*}
    $$
    

    Jestliže matice existuje a zobrazení $F$ je definované na okolí bodu $\text{\pmb a}$, platí že
    
    $$
    \begin{equation*}
    DF(\text{\pmb a}) = \begin{pmatrix}
        \frac{\partial F_1}{\partial x_1}(\text{\pmb a}) & \frac{\partial F_1}{\partial x_2}(\text{\pmb a}) & \cdots & \frac{\partial F_1}{\partial x_n}(\text{\pmb a}) \\
        \frac{\partial F_2}{\partial x_1}(\text{\pmb a}) & \frac{\partial F_2}{\partial x_2}(\text{\pmb a}) & \cdots & \frac{\partial F_2}{\partial x_n}(\text{\pmb a}) \\
        \vdots & \vdots & \ddots & \vdots \\
        \frac{\partial F_m}{\partial x_1}(\text{\pmb a}) & \frac{\partial F_m}{\partial x_2}(\text{\pmb a}) & \cdots & \frac{\partial F_m}{\partial x_n}(\text{\pmb a})
        \end{pmatrix}.
    \end{equation*}
    $$
    
**Tečná rovina**

Máme-li funkci $f:D_f\rarr\R, D_f\sub\R^n$ mající derivaci v bodě $\text{\pmb a}\in D_f$, pak tečná rovina ke grafu funkce $f$ v bodě $\text{\pmb a}$ (označíme-li osu kam vynášíme závisle proměnnou jako $z$, tj. zmíněný graf je plocha $z=f(\text{\pmb x})$) je dána rovnicí

$$
z=f(\text{\pmb a}) + DF(\text{\pmb a})\cdot(\text{\pmb x}-\text{\pmb a})
$$

Speciálně v případě dvou proměnných dostáváme rovnici

$$
z=f(\text{\pmb a})+\nabla f(\text{\pmb a})
\cdot((x,y)^T-\text{\pmb a})
$$

resp. explicitněji

$$
\begin{equation*}
z = f(\text{\pmb a}) + \frac{\partial f}{\partial x} (\text{\pmb a}) (x - a_1) + \frac{\partial f}{\partial y}(\text{\pmb a}) (y - a_2).
\end{equation*}
$$

### Gradient

**Lidský popis**

Derivace funkce podle každé její proměnné vyjádřena řádkovým vektorem.

Mějme reálnou funkci reálných proměnných $f:D_f\rarr \R,D_f\sub\R^n$ mající všechny parciální derivace v bodě $\text{\pmb a}\in D_f$.

Potom řádkový vektor

$$
\begin{equation*}
\left( \frac{\partial f}{\partial x_1}(\text{\pmb a}), \frac{\partial f}{\partial x_2}(\text{\pmb a}), \ldots, \frac{\partial f}{\partial x_n}(\text{\pmb a}) \right) \in \R^{1,n}
\end{equation*}
$$

Nazýváme gradientem funkce $f$ v bodě $\text{\pmb a}$ a používáme pro něj značení 

$$
\begin{equation*}
\nabla f(\text{\pmb a}) \quad \text{nebo} \quad \mathrm{grad} f(\text{\pmb a}).
\end{equation*}
$$

- Gradient jako směr největšího růstu

    **Lidský popis**

    
    Jelikož jde pouze o rozšíření definice derivace na $\R^n$ je zde akorát potřeba využít euklidovské normy pro normalizaci vektoru gradientu. 
    
    Vektor $\text{\pmb v}$ udává směr největšího růstu.
    

    Jestliže má $f:D_f\rarr \R,D_f\sub\R^n$ nenulovou derivaci v bodě $\text{\pmb a} \in D_f$, budiž $\text{\pmb v}$ vektor délky 1 ($\|\text{\pmb v}\|=1$). ($\text{\pmb v}$ je jednotkový směrový vektor)
    
    Potom $\partial_\text{\pmb v}f(\text{\pmb a})$ nabývá největší hodnoty pro $\text{\pmb v}=\frac{\nabla f(\text{\pmb a})^T}{\|\nabla f(\text{\pmb a})^T\|}$.
    
**ℹ️ Gradient reálné funkce jedné reálné proměnné**

Když se vrátíme do MA1, gradient vypadá takto:

![Image](/assets/img/statnice-bi-spol-21-16-3.png)

### Hessova matice

**Lidský popis**

Opětovná derivace aplikovaná na gradient funkce, která zobrazuje z $\R^n$ do $\R^{n,n}$. Výsledkem je matice postupně aplikovaných derivací viz příklad.

V každém sloupečku zůstává vektor gradientu na který je v každém řádku aplikovaná další derivace podle proměnné, která náleží indexu sloupečku.

Konkrétně, prvek Hessovy matice v $i$-tém řádku a $j$-tém sloupci je $\frac{\partial^2 f(a)}{\partial x_j \partial x_i}$. To znamená, že vezmeme $i$-tou složku gradientu funkce $f$(což je$\frac{\partial f}{\partial x_i}$) a tuto funkci pak zderivujeme podle proměnné $x_j$.

Na derivaci, resp. gradient, funkce $f:D_f\rarr \R, D_f\sub\R^n$, lze nahlížet jako na zobrazení $D f:A\rarr\R^n, A\sub D_f$. Derivací tohoto gradientu v bodě $\text{\pmb a}$ je pak matice typu $\R^{n,n}$, kterou nazýváme **Hesseovou maticí** a značíme $\nabla^2f(\text{\pmb a})$.

Jestliže existuje, platí že

$$

\begin{equation*}
\nabla^2 f(\text{\pmb a}) = \begin{pmatrix}
    \frac{\partial^2 f}{\partial x_1^2}(\text{\pmb a}) & \frac{\partial^2 f}{\partial x_2 \partial x_1}(\text{\pmb a}) & \cdots & \frac{\partial^2 f}{\partial x_n \partial x_1}(\text{\pmb a}) \\
    \frac{\partial^2 f}{\partial x_1 \partial x_2}(\text{\pmb a}) & \frac{\partial^2 f}{\partial x_2^2}(\text{\pmb a}) & \cdots & \frac{\partial^2 f}{\partial x_n \partial x_2}(\text{\pmb a}) \\
    \vdots & \vdots & \cdots & \vdots \\
    \frac{\partial^2 f}{\partial x_1 \partial x_n}(\text{\pmb a}) & \frac{\partial^2 f}{\partial x_2 \partial x_n}(\text{\pmb a}) & \cdots & \frac{\partial^2 f}{\partial x_n^2}(\text{\pmb a})
    \end{pmatrix}.
\end{equation*}
$$

Pokud jsou všechny druhé parciální derivace spojité na okolí bodu $\text{\pmb{a}}$, pak bude Hesseova matice symetrická

## Kvadratické formy a jejich definitnosti

### Definice

**Lidský popis**

V principu jde o obecný tvar kvadratické funkce, která má až $n$ proměnných v $\text{\pmb x}\in \R^n$ a prvky symetrické matice $M$ určují konstantu před součinem jednotlivých dvojic proměnných v $\text{\pmb x}$.

Vždy to bude polynom nejvýše druhého stupně.

Pro dvě proměnné vypadá: $q(x_1,x_2)=M_{1,1}x_1^2+M_{1,2}x_1x_2+M_{2,1}x_2x_1+M_{2,2}x_2^2$

Funkci $q:\R^n\rarr\R$ nazýváme kvadratickou formu, právě když existuje symetrická matice $\text{\pmb M}\in\R^{n,n}$ splňující.

$$
\begin{equation}
q(\text{\pmb x}) = \sum_{j,k=1}^n \text{\pmb M}_{j,k} x_j x_k, \quad \text{pro každé} \ \text{\pmb x} = (x_1,\ldots,x_n)^T \in \R^n.
\end{equation}
$$

### Formy definitnosti

Kvadratickou formu $q:\R^n\rarr\R$ nazveme

- pozitivně definitní (PD), právě když $q(x)>0$ pro každé nenulové $x\in\R^n$.
- pozitivně semidefinitní (PSD), právě  když $q(x)\geq0$ pro každé nenulové $x\in\R^n$.
- indefinitní (ID), právě když existují vektory $\text{\pmb {x,\ y}}\in\R^n$ splňující $q(\text{\pmb x})>0$ a $q(\text{\pmb y})<0$.
- negativně semidefinitní (NSD), právě  když $q(x)\leq0$ pro každé nenulové $x\in\R^n$.
- negativně definitní (ND), právě  když $q(x)\lt0$ pro každé nenulové $x\in\R^n$.

Terminologie se používá i obecně pro symetrické matice $\text{\pmb M}$.

$\text{\pmb M}$ je typu $T$ právě když forma $\text{\pmb x}^T\text{\pmb M}\text{\pmb x}$ je typu $T$.

### Určení definitnosti

> Pokud má symetrická matice $M$ na diagonále prvky s různým znaménkem, potom je kvadratická forma $q(\text{\pmb x})=\text{\pmb x}^T\text{\pmb M}\text{\pmb x}$ indefinitní.
> 

**Pomocí vlastních čísel**

Kvadratická forma $q(\text{\pmb x})=\text{\pmb x}^T\text{\pmb M}\text{\pmb x}$ je

- PD, právě když jsou všechna vlastní čísla matice $\text{\pmb M}$ kladná.
- PSD, právě když jsou všechna vlastní čísla matice $\text{\pmb M}$ nezáporná.
- ID, právě když má matice $\text{\pmb M}$ kladné i záporné vlastní číslo.
- NSD, právě když jsou všechna vlastní čísla matice $\text{\pmb M}$ nekladná.
- ND, právě když jsou všechna vlastní čísla matice $\text{\pmb M}$ záporná.

**Pomocí Sylvestrova kritéria**

Kvadratická forma $q(\text{\pmb x})=\text{\pmb x}^T\text{\pmb M}\text{\pmb x}$, kde $\text{\pmb M}\in\R^{n,n}$ je symetrická matice

- PD, právě když pro každé $k\in\hat n$ platí $\det\text{\pmb M}_k>0$.
- ND, právě když pro každé $k\in\hat n$ platí $(-1)^k\det\text{\pmb M}_k>0$.

**Úpravy na čtverec (tady neni popsany sori)**

 (nechce se mi to dělat je to asi zbytečný učit se oboje, stejně to do statnic zapomenem)

**lemma o diagonalizaci symetrické reálné matice**

Symetrická reálná matice je diagonalizovatelná a všechna její vlastní čísla jsou reálná. Vlastní vektory příslušející různým vlastním číslům jsou vzájemně ortogonální.

## Analytická metoda hledání lokálních extrémů funkce více proměnných

### Definice lokálních extrémů

![Image](/assets/img/statnice-bi-spol-21-16-4.png)

### Definice **stacionární a kritický bod**

Mějme funkci $f:D_f\rarr\R, D_f\sub\R^n$. Bod $\text{\pmb a}\in D_f$ splňující $\nabla f(\text{\pmb a})=\theta$ nazýváme **stacionárním bodem**. 

**Kritickým bodem** nazýváme bod, kde neexistuje gradient, nebo je stacionární.

### Nutné podmínky existence lokálního extrému

**Podmínka prvního řádu (parc. derivace)**

Mějme funkci $f:D_f\rarr\R, D_f\sub\R^n$ mající v bodě $\text{\pmb a}$ lokální extrém (klidně ostrý) a $j\in \hat n$. Potom parciální derivace funkce $f$ v bodě $\text{\pmb a}$ podle $j$-té proměnné je rovna nule nebo neexistuje.

**Důsledek**

Jestliže má funkce $f$ v bodě $\text{\pmb a}$  (ostrý) lokální extrém a existuje parciální derivace v bodě $\text{\pmb a}$  podle všech proměnných, Potom $\nabla f(\text{\pmb a}) = \theta$

**Podmínka druhého řádu (Hessova matice)**

Nechť funkce $f:D_f\rarr\R, D_f\sub\R^n$, má spojité všechny druhé parciální derivace na okolí bodu $\text{\pmb a}$ a nechť má v tomto bodě lokální minimum (resp. maximum), potom je Hesseova matice $\nabla^2f(\text{\pmb a})$ PSD (resp. NSD).

### Postačující podmínka existence lokálního extrému

Mějme funkci $f:D_f\rarr\R, D_f\sub\R^n$, mající spojité všechny třetí parciální derivace na okolí bodu $\text{\pmb a}$ a nechť jsou splněny následující dvě podmínky

1. $\nabla f(\text{\pmb a}) = \theta$,
2. $\nabla^2f(\text{\pmb a})$ je PD (resp. ND).

Potom má funkce $f$v bodě $\text{\pmb a}$ ostré lokální minimum (resp. maximum).

Pokud platí první podmínka a Hesseova matice $\nabla^2f(\text{\pmb a})$ je ID, pak tato funkce v bodě  lokální extrém nemá. (mimo def: pravděpodobně tam je plateau a následný opětovný pokles/nárůst)
