---
lang: cs
okruh: BI-SPOL.21
predmet: BI-MA1.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 1
title: "BI-SPOL.21-14"
---
# BI-SPOL.21-14

> Diferenciální počet reálné funkce jedné reálné proměnné: derivace a její geometrický význam, vztah derivací funkce s její monotonií a konvexitou/konkavitou, lokální extrémy funkce jedné proměnné a metody jejich hledání, asymptoty funkce.

## Diferenciální počet funkce jedné proměnné (v $\mathbb{R}$)

### Definice derivace v bodě

> Nechť $f$ je definovaná na okolí bodu $a\in\R$. Pokud existuje limita
> 
> 
> $$
> \begin{equation*}\lim_{x\to a} \frac{f(x) - f(a)}{x-a}\end{equation*}
> $$
> 
> nazveme její hodnotu derivací funkce $f$ v bodě $a$ a označíme $f'(a)$. Pokud je tato limita konečná řekneme, že funkce $f$ je diferencovatelná v bodě $a$.
> 

![Image](/assets/img/statnice-bi-spol-21-14-1.png)

### Definice derivace funkce jedné $\R$ proměnné

> Buď $f$ funkce s definičním oborem $D_f$. Nechť $M$ označuje množinu všech $a\in D_f$ takových, že $f$  má konečnou derivaci v bodě $a$, tj.$f'(a)\in\R$. Derivací funkce $f$ nazýváme funkci s definičním oborem $M$, která každému $x\in M$ přiřadí $f'(x)$. Tuto funkci značíme $f'$.
> 

### Její geometrický význam (Tečna funkce)

> Mějme funkci $f$ a bod $a\in D_f$a nechť existuje $f'(a)$. Tečnou funkce $f$ v bodě $a$ nazýváme:
> 
> - přímku s rovnicí $x=a$ jeli funkce $f$ spojitá v bodě $a$ a $f'(a)=+\infin$ nebo $f'(a)=-\infin$
> - Přímku s rovnicí $y = f(a) +  f^{\prime}(a) (x-a)$ je-li $f^{\prime}(a) \in\R$.

Vizualizace

### Vztah mezi diferencovatelností a spojitostí

> Je-li funkce $f$ diferencovatelná v bodě $a$, pak je spojitá v bodě $a$.
> 
> 
> $$
> \begin{equation*}
> f^{\prime}(a) \in \R \quad \Rightarrow \quad \lim_{x\to a} f(x) = f(a).
> \end{equation*}
> $$
> 

### ➕ Derivace součtu součinu a podílu

> Nechť funkce $f$ a $g$ jsou diferencovatelné v bodě $a$. Potom platí
> 
> - $(f+g)^{\prime}(a) = f^{\prime}(a) + g^{\prime}(a)$
> - $(f\cdot g)^{\prime}(a) = f^{\prime}(a) g(a) + f(a) g^{\prime}(a)$
> - $\displaystyle\left(\frac{f}{g}\right)^{\prime}(a) = \frac{f^{\prime}(a)g(a) - f(a)g^{\prime}(a)}{g(a)^2}$, pokud $g(a) \neq 0$

**Důkaz (pro součet a součin)**

![Image](/assets/img/statnice-bi-spol-21-14-2.png)

Použili jsme zde větu o limitě součtu a součinu a spojitost $f$ a $g$, která plyne z diferencovatelnosti

**Příklad**

![Image](/assets/img/statnice-bi-spol-21-14-3.png)

### ➕ Derivace složené funkce

> Nechť $g$ je funkce diferencovatelná v bodě $a$, $f$ je diferencovatelná v bodě $g(a)$. Potom funkce $f\circ g$ je diferencovatelná v bodě $a$ a platí:
> 
> 
> $$
> \begin{equation*}(f \circ g)^{\prime}(a) = f^{\prime}\big( g(a) \big) \cdot g^{\prime}(a).\end{equation*}
> $$
> 

### ➕ Derivace inverzní funkce

> Buďte $f$ spojitá a ryze monotónní funkce na intervalu $I=(a,b)$ a bod $c\in I$. Má-li inverzní funkce $f^{-1}$ konečnou nenulovou derivaci v bodě $f(c)$, potom má $f$ derivaci v bodě $c$ a platí
> 
> 
> $$
> \begin{equation*}f^{\prime}(c) = \frac{1}{(f^{-1})^{\prime}(f(c))}.\end{equation*}
> $$
> 

**Metoda pro odvození**

![Image](/assets/img/statnice-bi-spol-21-14-4.png)

## Vztah derivace funkce s monotonií a konvexitou/konkavitou funkce

### Monotonie funkce

**Vnitřek intervalu $J^\circ$**

Nechť $J$ je interval s krajními body $a$ a $b$. Potom **vnitřkem intervalu** $J$ nazveme otevřený interval $(a,b)$. Značíme ho $J^\circ=(a,b)$.

> Nechť $f$ je spojitá funkce na intervalu $J$ a nechť pro každé $x\in J^\circ$ existuje derivace $f'(x)$. Potom platí následujících pět tvrzení o různých typech monotonie funkce.
> 
> 1. $(\forall x \in J^\circ)(f'(x)\ge0)\Rightarrow f$ je rostoucí na $J$.
> 2. $(\forall x \in J^\circ)(f'(x)\le 0)\Rightarrow f$ je klesající na $J$.
> 3. $(\forall x \in J^\circ)(f'(x)\gt 0)\Rightarrow f$ je ostře rostoucí na $J$.
> 4. $(\forall x \in J^\circ)(f'(x)\lt 0)\Rightarrow f$ je ostře klesající na $J$.
> 5. $(\forall x \in J^\circ)(f'(x)= 0)\Rightarrow f$ je konstantní na $J$.

### Konvexnost a konkávnost

**Definice**

> Nechť funkce $f$ je diferencovatelná v bodě $a \in D_f$. Pokud existuje okolí $U_a$ bodu $a$ takové, že pro všechna $x\in U_a\setminus\{a\}$ leží body $(x,f(x))$ nad (resp. pod) tečnou funkce $f$ v bodě $a$, tj.
> 
> 
> $$
> f(x)>f(a)+f'(a)(x-a)\ \text{(resp.}  f(x)<f(a)+f'(a)(x-a)\text{)}
> $$
> 
> pak $f$ nazveme ryze konvexní (resp. konkávní) v bodě a.
> 
> Pokud pro body $(x,f(x))$ výše připustíme možnost ležet na tečně (tj. připustíme neostré nerovnosti), pak $f$ nazveme **konvexní** (resp. **konkávní**) v bodě **$a$**.
> 

![Image](/assets/img/statnice-bi-spol-21-14-5.png)

Konvexní (údolí) funkce

![Image](/assets/img/statnice-bi-spol-21-14-6.png)

Konkávní funkce

**Konvexnost a konkávnost na intervalu**

> Funkci $f$ nazveme **(ryze) konvexní** (resp. **konkávní**) **na intervalu $J$**, právě když je na tomto intervalu spojitá a je (ryze) konvexní (resp. konkávní) v každém bodě intervalu $J^\circ$.
> 

**Kritéria pro konvexnost a konkávnost**

> Buď $f$ funkce spojitá na intervalu $J$, která má druhou derivaci v každém bodě intervalu $J^\circ$. Potom platí následující tvrzení:
> 
> - $(\forall x\in J^\circ)(f''(x)\ge0)\Leftrightarrow$ $f$ je konvexní na intervalu $J$.
> - $(\forall x\in J^\circ)(f''(x)\le0)\Leftrightarrow$ $f$ je konkávní na intervalu $J$.
> - $(\forall x\in J^\circ)(f''(x)\gt0)\Rightarrow$ $f$ je ryze konvexní na intervalu $J$.
> - $(\forall x\in J^\circ)(f''(x)\lt0)\Rightarrow$ $f$ je ryze konkávní na intervalu $J$.

## Lokální extrémy funkce

### Kontext

**Minimum/maximum množiny**

> Buď $M\subset\R$. Reálné číslo $\alpha \in M$ nazýváme
> 
> - maximem množiny $M$, právě když pro každé $x\in M$ platí $x\leq\alpha$,
> - minimem množiny $M$, právě když pro každé $x\in M$ platí $\alpha \leq x$.
> 
> Minimum resp. maximum množiny $M$ značíme $\min{M}$ resp $\max{M}$. 
> 

**Infimum množiny**

> Buď $M \subset \R$ neprázdná **zdola omezená** množina. Číslo ****$\alpha \in \R$ nazveme infimem množiny $M$, značíme $\inf{M}$, právě když
> 
> 1. Pro každé $x\in M$ platí, že $\alpha \le x$ ($\alpha$ je dolní závora $M$)
> 2. pokud $\beta \in \R$ také splňuje předchozí bod, pak $\beta \le \alpha$. ($\alpha$ je největší dolní závora $M$)
> 
> Pokud množina $M$ není zdola omezená, pak klademe $\inf{M}:=-\infin$. Pro prázdnou množinu klademe $\inf \emptyset := +\infin$.
> 

**Supremum množiny**

> Buď $M \subset \R$ neprázdná **zhora omezená** množina. Číslo ****$\alpha \in \R$ nazveme supremem množiny $M$, značíme $\sup{M}$, právě když
> 
> 1. Pro každé $x\in M$ platí, že $x \le \alpha$ ($\alpha$ je horní závora $M$)
> 2. pokud $\beta \in \R$ také splňuje předchozí bod, pak $\alpha \le \beta$. ($\alpha$ je nejmenší horní závora$M$)
> 
> Pokud množina $M$ není zhora omezená, pak klademe $\sup{M}:=\infin$. Pro prázdnou množinu klademe $\sup \emptyset := -\infin$.
> 
- Globální extrémy

    **Definice**

    
    Mějme funkci $f$ a množinu $M\subset D_f$. Globálním maximem (resp. minimem) funkce $f$ na množině $M$ nazýváme hodnotu $\displaystyle\max_M f$ (resp. $\displaystyle \min_M f$ ), existují-li. Pokud vynecháme specifikaci množiny $M$, máme na mysli případ, kdy $M=D_f$.
    
    **Existenční podmínky u spojité funkce**

    
    > Funkce  $f$ spojitá a definovaná právě na uzavřeném intervalu $\langle a,b \rangle$ nabývá globálního maxima a minima na tomto intervalu.
    > 
    > 
    > Přesněji řečeno existují $\alpha, \beta \in \langle a,b \rangle$ splňující $f(\alpha)=\max_{\langle a,b \rangle}f$ a $f(\beta)=\min_{\langle a,b \rangle}f$. 
    > 
    > Tento extrém může být nabyt pouze v krajních bodech $\langle a,b \rangle$ a v bodech, kde je derivace rovna $0$ nebo neexistuje.
    > 

***Rolleova* věta o existenci nulové derivace**

> Nechť funkce $f$ splňuje podmínky:
> 
> - $f$ je spojitá na intervalu $\langle a,b \rangle$,
> - $f$ má derivaci v každém bodě intervalu $\langle a,b \rangle$
> - $f(a)=f(b)$
> 
> Poté exisuje $c\in (a,b)$ tak, že $f'(c)=0$.
> 

![Image](/assets/img/statnice-bi-spol-21-14-7.png)

***Lagrangeova* věta o přírůstku funkce**

> Nechť funkce $f$ splňuje podmínky
> 
> 1. $f$ je spojitá na intervalu $\langle a,b\rangle$
> 2. $f$ má derivaci v každém bodě intervalu $(a,b)$
> 
> Potom existuje bod $c\in (a,b)$ tak, že $f'(c)=\frac{f(b)-f(a)}{b-a}$, nebo ekvivalentně $f(b)-f(a)=f'(c)(b-a)$
> 

![Image](/assets/img/statnice-bi-spol-21-14-8.png)

### Definice

> Řekněme, že funkce $f$ má v bodě $a\in D_f$
> 
> 1. **lokální maximum**,
> 2. **lokální minimum**,
> 3. **ostré lokální maximum**,
> 4. **ostré lokální minimum**,
> 
> právě když existuje okolí (v případném krajním bodě definičního oboru jednostranné) $U_a \subset D_f$bodu $a$ tak, že (popořadě)
> 
> 1. pro všechna $x\in U_a$ platí, že $f(x)\le f(a)$,
> 2. pro všechna $x\in U_a$ platí, že $f(x)\ge f(a)$,
> 3. pro všechna $x\in U_a \setminus\{a\}$ platí, že $f(x)\lt f(a)$,
> 4. pro všechna $x\in U_a \setminus\{a\}$ platí, že $f(x)\gt f(a)$,

![Image](/assets/img/statnice-bi-spol-21-14-9.png)

### Nutná podmínka pro existenci

> Nechť funkce $f$ má v bodě $a\in D_f$  lokální extrém. Potom buď $f'(a) = 0$, nebo derivace v bodě $a$ neexistuje.
> 

### O lokálních extrémech a monotonii

> Mějme funkci $f$ a bod $a \in D_f$ takové, že $f$ je spojitá v bodě $a$. Potom pokud
> 
> - $f$ je (ostře) **rostoucí** na nějakém **levém** okolí bodu $a$ a (ostře) **klesající** na nějakém **pravém** okolí bodu $a$, potom má $f$ v bodě $a$ (ostré) **lokální maximum**.
> - $f$ je (ostře) **klesající** na nějakém **levém** okolí bodu $a$ a (ostře) **rostoucí** na nějakém **pravém** okolí bodu $a$, potom má $f$ v bodě $a$ (ostré) **lokální minimum**.

**Důsledek**

> Mějme funkci $f$ diferencovatelnou na okolí bodu $a\in D_f$. Pokud derivace funkce  v bodě $a$ mění znaménko, potom má v bodě $a$ ostrý lokální extrém.
> 

### O lokálních extrémech a konvexitě/konkavitě

> Nechť pro funkci $f$ a bod $c\in D_f$ platí $f'(c)=0$.
> 
> - Pokud je $f$ (ryze) konvexní v bodě $c$, pak má funkce $f$  v bodě $c$ (ostré) lokální minimum.
> - Pokud je $f$ (ryze) konkávní v bodě $c$, pak má funkce $f$  v bodě $c$ (ostré) lokální maximum.

## Asymptoty funkce

> [!info]
>
> Jednoduše řečeno, jsou to přímky, ke kterým se graf funkce neustále přibližuje.

> Řekněme, že funkce $f$ má v bodě $a\in\R$ asymptotu $x=a$, právě když limita $\displaystyle\lim_{x\to a+} f(x)$ nebo $\displaystyle\lim_{x\to a-} f(x)$ je rovna $-\infty$ nebo $+\infty$.
> 
> 
> Řekneme, že přímka $y=kx+q$ je asymptotou funkce $f$  v $+\infty$, resp. v $-\infty$, když
> 
> $$
> \begin{equation*}\lim_{x\to+\infty} \big( f(x) - kx - q \big) = 0 \ \text{resp.} \ \lim_{x\to-\infty}    \big( f(x) - kx-q \big) = 0.\end{equation*}
> $$
> 

**Výpočet asymptoty**

> Má-li být přímka $y=kx+q$ asymptotou funkce $f$ v $+\infty$, pak nutně $0 = \lim\limits_{x\to+\infty} \frac{f(x) - (kx+q)}{x} = \lim\limits_{x\to+\infty} \frac{f(x)}{x} - k$ a proto
> 
> 
> $$
> \begin{equation}k = \lim_{x\to +\infty} \frac{f(x)}{x}.\end{equation}
> $$
> 
> Podobně
> 
> $$
> \begin{equation}
> q = \lim_{x\to +\infty} f(x) - kx,
> \end{equation}
> $$
> 
> kde $k$ jsme spočetli v předchozím bodu. Podobnou poznámku lze učinit i pro $-\infty$.
>
