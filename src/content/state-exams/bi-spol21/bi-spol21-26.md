---
lang: cs
okruh: BI-SPOL.21
predmet: BI-PST.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 2
title: "BI-SPOL.21-26"
---
# BI-SPOL.21-26

> Pravidla pro výpočty pravděpodobností, Bayesův vzorec. Náhodné veličiny, příklady rozdělení, distribuční funkce, hustota, momenty. Nezávislost náhodných jevů a veličin. Centrální limitní věta, zákony velkých čísel.

## Pravděpodobnost

### Pravděpodobnostní prostor

- Definice $\mathcal{E} = (\Omega, \mathcal{F}, P)$
    - Elementární jevy $\Omega$ - množina možných výsledků náhodného jevu
    - Jevové pole ($\sigma$-algebra) $\mathcal{F}$ - systém podmnožin $\Omega$ uzavřených na doplněk a sjednocení
        - splňuje definici tělesa $(\Omega,\cup,')$ resp. abelovskych grup $(\Omega,')
         \text{ a } (\Omega,\cup)$ u ktereho platí levý a pravý distributivní zákon s $\cup$.
    - Pravděpodobnostní míra $P$ - na tělesu ($\Omega, \mathcal{F}$) je funkce $P : \mathcal{F} → R$ splňující
        - **nezápornost** - $(\forall A\in \mathcal{F})(P(A)\geq0)$
        - **normalizace** - $P(\Omega)=1$
        - **$\sigma$-aditivita** - jestliže jsou jevy $A_1,A_2,\dots\in \mathcal{F}$ vzájemně disjunktní $(\forall i,j: i\neq j)(A_i\cap A_j = \empty)$, platí $P(\cup_{i=1}^{\infty}{A_i})=
        P(\sum_{i=1}^{\infty}{A_i})$.
        
        a je definována jako $P(A) = \frac{\mu(A)}{\mu(\Omega)} = \frac{\text{velikost} A}{\text{velikost} \Omega}$
        

### Pravidla výpočtu

**Doplněk jevu**

$P(A')=1-P(A)$

**Sjednocení obecných jevů**

Při sjednocení dvou obecných jevů je nutné nejprve sečíst jednotlivé pravděpodobnosti a odečíst jejich průnik

Pro dva jevy $P(A\cup B) = P(A)+P(B) - P(A\cap B)$

Pro tři jevy je potřeba odečíst všechny permutace dvou jevů a jejich společný průnik. (nebudu to vypisovat)

**Sjednocení disjunktních jevů**

Pro disjunktní jevy je situace mnohem jednodušší protože je jejich průnik nulový

pro disjunktní jevy $A_1,A_2,\ \dots\ \text{platí}:P(A_1\cup A_2\cup\dots)=P(A_1)+P(A_2)+\dots$

**Podmíněná pravděpodobnost**

$P(A|B)=\frac{P(A\cap B)}{P(B)}$ kde $P(B)>0$

**Pravděpodobnost průniku jevů**

Vychází z definice podmíněné pravděpodobnosti

$P(A\cap B)=P(A|B)P(B)=P(B|A)P(A)$

**Řetězená pravděpodobnost**

$$
P(A_1\cap A_2, \dots \cap A_n)= \\P(A_1)P(A_2|A_1)P(A_3|A_1\cap A_2) \dots P(A_n|A_1\cap\dots\cap A_{n-1})
$$

## Bayesův vzorec

Umožňuje “obrátit” podmíněnou pravděpodobnost - jaká je pravděpodobnost hypotézy $B_k$ za předpokladu že nastal jev $A$.

$P(B_k|A)=\frac{P(A|B_k)P(B_k)}{P(A)}=\frac{P(A|B_k)P(B_k)}{\sum_{i=1}^{n}{P(A|B_k)P(B_i)}}$

## Náhodné veličiny (NV)

Náhodná veličina je funkce  $X: \Omega \rarr \R$

![Image](/assets/img/statnice-bi-spol-21-26-1.png)

Ukázka distribuční funkce pro různé typy náhodné veličiny

**Příklad**

Náhodná veličina $X$  hodu kostkou:

- Náhodná veličina $X$ může nabýt hodnot: 1, 2, 3, 4, 5, 6.
- Každá hodnota má stejnou pravděpodobnost $P(X = x) = \frac{1}{6}$

### **Diskrétní** náhodná veličina - zobrazuje do $\Z$

Nabývá pouze hodnot ze spočetné množiny $\{x_1,x_2,\dots\}$.

Pravděpodobnosti možných hodnot náhodné veličiny $X$ jsou:

$$
P(X=x_k),\quad k=1,2,\dots
$$

Nenulové pravděpodobnosti nabývají pouze hodnoty $x_k$ kterých $X$ nabývá.

Funkci $P$ nazýváme **pravděpodobnostní funkcí** nebo **diskrétní hustotou** náhodné veličiny.

### **Spojitá** náhodná veličina - zobrazuje do $\R$

Náhodná veličina je spojitá jestliže existuje **nezáporná** funkce $f_X$ taková, že pro každé $x\in \R$ můžeme distribuční funkci $F_X$ vyjádřit jako

$$
F_X(x)=\int_{-\infty}^x{f_X(t)dt}.
$$

Funkce $f_X$ je nazývána **hustotou pravděpodobnosti** náhodné veličiny $X$.

![Image](/assets/img/statnice-bi-spol-21-26-2.png)

## Hustota

### Pro diskrétní NV

$P(X=x)$

$P(X=x)\ge0$

$\sum^{x\in\R}_x{P(X=x)}=1$

### Pro spojité NV

$f(x)\ge0$

$\int^{+\infty}_{-\infty}{f(x)}dx=1$

Samotné $f(x)$ nereprezentuje pravděpodobnost, pro spojitou NV $X$ platí $P(X=x)=0$.

$f(x)$ reprezentuje hustotu pravděpodobnosti kolem bodu $x$ a výraz $f(x)dx$ lze interpretovat jako $P(x<X<x+dx)$.

**Vztah hustoty a pravděpodobnosti**

![Image](/assets/img/statnice-bi-spol-21-26-3.png)

## Distribuční funkce (CDF)

Zachycuje kumulativní pravděpodobnost náhodné veličiny do bodu $x$.

![Image](/assets/img/statnice-bi-spol-21-26-4.png)

### Definice

> Distribuční funkce $F(x)$ náhodné veličiny je definována jako $F(x)=P(X\leq x)$.
> 
> 
> Vlastnosti CDF:
> 
> - $(\forall x\in\R)(0\le F(x)\le1)$
> - $F(x)$ je neklesající
> - $\lim_{x\to-\infty}F(x)=0$
> - $\lim_{x\to+\infty}F(x)=1$
> - $F$ je spojitá zprava - $(\forall x\in \R)(\lim_{x\to y+}F(x)=F(y))$
> - Rozdíl hodnoty pro $a,b\in \R$ udává pravěpodobnost že je $X$ v intervalu$(a,b]$
>     - $(\forall a,b \in \R : a\lt b) (P(a\lt X \le b)=F(b)-F(a))$

### Pro diskrétní NV

$F_X(x)=P(X\le x)=\sum_{k:\ x_k\lt k}{P(X=x_k)}$

### Pro spojitou NV

$F_X(x)=P(X\le x)=\int_{-\infty}^{x}{f_X(t)}dt$

## Momenty

### Střední hodnota

“těžiště” nebo “teoretická průměrná hodnota” rozdělení

Pro diskrétní NV $E[X]=\sum_x{x\cdot p(x)}$

Pro spojitou NV $E[X]=\int^{+\infty}_{-\infty}{x\cdot p(x)}$

Dále platí, že:

- $E[c]= c$, jesliže je $c$ konstanta
- $E[cX]=cE[X]$ jestliže je $c$ konstanta
- $E[X+Y]=E[X]+E[Y]$
- Pro veličiny $X, Y$ a funkci $g(x)$ kde $Y=g(X)$ platí:
    - pro diskrétní NV $E[g(x)]=\sum_x{g(x)\cdot p(x)}$
    - pro spojité NV $E[g(X)]=\int^{+\infty}_{-\infty}{g(x)\cdot p(x)}$

### Rozptyl

Míra rozptýlenosti hodnot náhodné veličiny kolem její střední hodnoty

$\text{var}(X)=E[(X-E[X])^2]$

Výpočetní tvar $\text{var}(X)=E[X^2]-(E[X])^2$

Platí pro ni:

- $\text{var}(X+c)=\text{var}(X)$
- $\text{var}(cX)=c^2\text{var}(X)$
- $\text{var}(X+Y)=\text{var}(X)+\text{var}(y)+2\text{cov}(X,Y)$, kde $\text{cov}$ je

### Směrodatná odchylka

Určuje nakolik se od sebe vzájemně liší jednotlivé jevy náhodné veličiny $X$.

$\sigma_X=\sqrt{\text{var}(X)}$

- stejné jednotky jako náhodná veličina $X$
- usnadňuje interpretaci hodnoty.

## Příklady rozdělení

### Diskrétní rozdělení

**Bernoulliho rozdělení $Be(p)$**

Popisuje náhodný experiment s dvěma možnými výsledky: úspěch (1), neúspěch (0)

![Image](/assets/img/statnice-bi-spol-21-26-5.png)

Graf pravděpodobností Bernoulliho rozdělení

**Binomické rozdělení $Binom(n, p)$**

Uvažujme $n$ nezávislých pokusů končících dvěma možnými výsledky: úspěch (1), neúspěch (0).

![Image](/assets/img/statnice-bi-spol-21-26-6.png)

Graf pravděpodobností b

**Geometrické rozdělení $Geom(p)$**

Posloupnost nezávislých pokusů končících dvěma možnými výsledky

![Image](/assets/img/statnice-bi-spol-21-26-7.png)

| Název | Aplikace | Hustota | Parametry | $E\ X$ | var(X) |
| --- | --- | --- | --- | --- | --- |
| Bernoulliho | Jeden pokus (úspěch/neúspěch) | $P(X=1)=p\\ P(X=0)=1-p$ | $p\in[0,1]$ | $p$ | $p(1-p)$ |
| Binomické | Poměr úspěchů v $n$ pokusech | $P(X=k)={n\choose k}p^k(1-p)^{n-k}$ | $n\in\N,\\p\in[0,1]$ | $np$ | $np(1-p)$ |
| Geometrické | Úspěchu na $k$-tém pokusu | $P(X=k)= \\(1-p)^{k-1}p$ | $p\in(0,1)$ | $\frac1p$ | $\frac{1-p}{p^2}$ |
| Poissonovo | Počet výskytů za určitý interval | $P(X=k)=\frac{\lambda^k}{k!}e^{-\lambda}$ | $\lambda >0$ | $\lambda$ | $\lambda$ |

### Spojitá rozdělení

**Rovnoměrné rozdělení $U(a, b)$**

Náhodná veličina $X$ má rovnoměrné (uniformní) rozdělení na intervalu $(a, b)$,
kde $a < b$, pokud je její hustota na tomto intervalu konstantní.

![Image](/assets/img/statnice-bi-spol-21-26-8.png)

Hustota rovnoměrného rozdělení

**Exponenciální rozdělení $Exp(λ)$**

Používá se při modelování času mezi událostmi, které nastávají náhodně a nezávisle s konstantní průměrnou rychlostí.

> Úzce souvisí s Poissonovým rozdělením (je to jeho zobecnění)
> 

![Image](/assets/img/statnice-bi-spol-21-26-9.png)

Graf hustoty exponenincionálního rozdělení

**Normální rozdělení $N(μ, σ^2)$**

Normální rozdělení se používá pro modelování veličin pozorovatelných v přírodě, jako je výška nebo váha. Zároveň jej lze použít pro aproximaci chování součtů či průměrů náhodných veličin.

![Image](/assets/img/statnice-bi-spol-21-26-10.png)

Ukázky normálního rozdělení

| Název | Aplikace | Hustota | Parametry | $E\ X$ | var(X) |
| --- | --- | --- | --- | --- | --- |
| Rovnoměrné | Hodnoty v intervalu se stejnou pravděpodobností | $f_X(x)=\frac{1}{b-a},\\x\in[a,b]$ | $a,b\in\R$ | $\frac{a+b}2$ | $\frac{(b-a)^2}{12}$ |
| Exponenciální | Doba čekání, životnost | $f_X(x)=\lambda e^{-\lambda x}, \\ x\in![Image](/assets/img/statnice-bi-spol-21-26-11.png)
    
**Diskrétní marginální rozdělení**

> Pro diskrétní NV $X,Y$ se sdruženou pravděpodobností $P(X=x\cap Y=y)$. Marginální rozdělelní NV $X$ je určeno
> 
> 
> $$
> P(X=x)=\sum_{y_i\in Y}P(X=x\cap Y=y_i)
> $$
> 
> a pro NV $Y$ obdobně
> 
> $$
> P(Y=y)=\sum_{x_i\in X}P(X=x_i\cap Y=y)
> $$
> 

### Nezávislost jevů

**Lidsky**

Pokud jsou jevy $A$ a $B$ nezávislé, potom pravděpodobnost jevu $A$ není ovlivněná informací, že $B$ nastalo. Formálně $P(A|B)=P(A)$ a naopak $P(B|A)=P(B)$

> Náhodné jevy $A,B$ jsou **nezávislé** pokud platí
> 
> 
> $$
> P(A\cap B)=P(A)\cdot P(B)
> $$
> 

### Nezávislost veličiny

> Náhodné veličiny $X$ a $Y$ nazýváme nezávislé pokud pro všechna $x,y\in \R$ jsou jevy $\{X\le x\}$ a $\{Y\le y\}$ nezávislé. Tedy pokud pro všechny $x, y\in \R$ platí rovnost
> 
> 
> $$
> P(X\le x\cap Y\le y)=P(X\le x)\cdot P(Y\le y).
> $$
> 
> platí i pro zobecnění produktu více náhodných veličin
> 
> ![Image](/assets/img/statnice-bi-spol-21-26-12.png)
> 

## Zákony velkých čísel

### Kontext

**Průměr pozorování opakovaného experimentu**

Pro pozorování opakovaného experimentu využíváme následujících hodnot

**Součet**

$$
S_n =\sum^n_{i=1}{X_i}
$$

**Aritmetický průměr**

$$
\bar X = \frac{S_n} n
$$

**Co je to i.i.d.?**

> [!info]
>
> mnoho statistických metod a modelů předpokládá, že data tuto vlastnost splňují

- (independent and identically distributed)

nezávislé a stejně rozdělené náhodné veličiny

Náhodné veličiny jsou **nezávislé**, pokud výsledek jedné veličiny neovlivňuje výsledek žádné jiné veličiny v dané skupině.

Náhodné veličiny jsou **stejně rozdělené**, pokud všechny pocházejí ze stejného pravděpodobnostního rozdělení. To znamená, že mají stejnou pravděpodobnostní funkci (pro diskrétní veličiny) nebo hustotu pravděpodobnosti (pro spojité veličiny), a tedy i stejnou střední hodnotu, rozptyl a další charakteristiky.

**Charakteristika průměru náhodných veličin**

Pro průměr $\bar X_n$ kde $X_1,\dots,X_n$ jsou *i.i.d.* NV s $E[X_i]=\mu$ a $\text{var} X_i=\sigma^2$ platí

**S počtem pokusů se střední hodnota nemění.**

$$
E[\bar X_n]=E\frac 1 n\sum^n_{i=1}{X_i}=\frac 1 n E\sum^n_{i=1}{X_i} = \frac 1 n \sum^n_{i=1}{EX_i} = \frac {n\mu}{n}=\mu
$$

**S počtem pokusů klesá rozptyl odhadu střední hodnoty (spíš se trefujeme).**

$$
\text{var}\bar X_n=\text{var}\frac 1 n\sum^n_{i=1}{X_i}=\frac 1 {n^2} \text{var}\sum^n_{i=1}{X_i} = \frac 1 n \sum^n_{i=1}{\text{var}X_i} = \frac {n\sigma^2}{n^2}=\frac{\sigma^2}{n}
$$

**Markovova nerovnost**

Umožňuje nám určit horní hranici pravděpodobnosti že bude $X$ vyšší než zvolená hranice $a$ při znalosti pouze $E|X|$.

**Definice**

> Nechť $X$ je náhodná veličina s konečnou střední hodnotou. Poté platí
> 
> 
> $$
> P(|X|\ge a)\le\frac{E|X|}{a}
> $$
> 

Říká, že je méně pravděpodobné, aby (v abs. hodnotě) náhodná veličina nabývala hodnot vyšších než $a$, pokud je její očekávaná absolutní hodnota malá oproti zvolenému $a$.

**Čebyševova nerovnost**

Udává horní hranici pravděpodobnosti, že se náhodná veličina $X$ odchýlí od své střední hodnoty $EX$ o více než kladnou konstantu $\epsilon$. 

**Definice**

*Plyne z Markovovy nerovnosti dosazením $(X-EX)^2$ za $X$ a $\epsilon^2$ za $a$.*

> Nechť $X$ je náhodná veličina s konečnou střední hodnotou a konečným rozptylem. Potom platí
> 
> 
> $$
> P(|X-EX|\ge \epsilon)\le\frac{\text{var}X}{\epsilon^2}
> $$
> 

Čím menší je rozptyl, tím menší je pravděpodobnost velké odchylky od střední hodnoty.

### Slabý zákon velkých čísel

Říká, že pro každé $\epsilon >0$ je pravděpodobnost 0, že pozorovaný průměr $\bar X_i$ v limitě počtu pokusů v nekonečnu se od střední hodnoty liší o více než $\epsilon$.

$$
\left(\forall e:e>0\right)\left(\lim_{n\to\infty}P(|\bar X_n - \mu|\ge\epsilon)=0\right)
$$

**To důležitý z definice ze skript**

> Nechť $X_1, X_2, \dots$ jsou *i.i.d.* NV s konečnou střední hodnotou $EX_i=\mu$ a konečným rozptylem $\text{var}X_i=\sigma^2$. Potom pro $\bar X_n$ platí
> 

$$
\left(\forall e:e>0\right)\left(\lim_{n\to\infty}P(|\bar X_n - \mu|\ge\epsilon)=0\right)
$$

**Definice ze skript**

> Nechť $X_1, X_2, \dots$ jsou *i.i.d.* NV s konečnou střední hodnotou $EX_i=\mu$ a konečným rozptylem $\text{var}X_i=\sigma^2$. Potom $\bar X_n$ konverguje k $\mu$ v pravděpodobnosti:
> 
> 
> $$
> \bar X_n\stackrel{P}{\to}\mu\quad\text{pro}\quad n\to\infty
> $$
> 
> To znamená, že pro každé $\epsilon > 0$ je $\lim_{n\to\infty}P(|\bar X_n - \mu|\ge\epsilon)=0$
> 

### Silný zákon velkých čísel

Říká, že aritmetický průměr konverguje k střední hodnotě s pravděpodobností 1 při počtu pokusů $n\to \infty$.

$$
P(\{\omega\in\Omega: \lim_{n\to \infty}{\bar X_n(\omega)}=\mu\})
=1
$$

**Definice ze skript**

> Nechť $X_1,X_2,\dots$ jsou *i.i.d.* NV se střední hodnotou *$EX_i=\mu$ (ne nutně konečnou).* Potom $\bar X_n$ konverguje k $\mu$ skoro jistě (*s pravděpodobností 1, almost surely*):
> 
> 
> $$
> \bar X_n\stackrel{a.s.}{\to}\mu\quad\text{pro}\quad n\to\infty
> $$
> 
> To znamená, že množina $\omega\in\Omega$, kde $X_n(\omega)$ konverguje jako číselná posloupnost, má pravděpodobnost 1:
> 
> $$
> P(\{\omega\in\Omega: \lim_{n\to \infty}{\bar X_n(\omega)}=\mu\})
> =1
> $$
> 

## Centrální limitní věta (CLV)

Hodně laicky: CLV říká, že při vysokém počtu opakování je možný i.i.d. NV s jakýmkoliv rozdělením aproximovat normálním rozdělením.

> [!info]
>
>  Centrální limitní věta (CLV) říká, že rozdělení průměru, případně součtu, jako náhodné veličiny lze za jistých podmínek aproximovat normálním rozdělením.

### Příklad

![Image](/assets/img/statnice-bi-spol-21-26-13.png)

![Image](/assets/img/statnice-bi-spol-21-26-14.png)

![Image](/assets/img/statnice-bi-spol-21-26-15.png)

### Vizualizace

![Image](/assets/img/statnice-bi-spol-21-26-16.png)

### Konvergence v distribuci

Relevantní pro CLV

> Nechť $X_1, X_2,\dots$ je posloupnost náhodných veličin s distribučními funkcemi $F_{X_1},
F_{X_2}, \dots$ a $X$ je náhodná veličina s distribuční funkcí $F_X$. Říkáme, že **veličiny $X_i$ konvergují k $X$ v distribuci**
> 
> 
> $$
> X_n\stackrel{\mathcal{D}}{\to}X\quad\text{pro}\quad n\to\infty
> $$
> 
> , jestliže
> 
> $$
> \lim_{n\to\infty}F_{X_n}(x)=F_X(x)
> $$
> 
> ve všech bodech spojitosti distribuční funkce $F_X$.
> 

### Centrální limitní věta

**Jak se dostat k tomuto vzorečku**

Normálně rozdělená náhodná veličina $X\sim \mathcal{N(\mu, \sigma,) }$ lze převést na $Z \sim \mathcal{N}(0,1)$  pomocí vzorce:

$$
Z = \frac{X-\mu}{\sigma} = \frac{\text{veličina - střední hodnota}}{\text{směrodatná odchylka}}
$$

Centrální limitní věta pak říká, že tento zlomek lze aplikovat mnohem univerzálněji (s opatrností, jde jen o konvergenci)

Stačí si pamatovat:

$$
Z = \frac{X - EX}{\sqrt{var X}} \sim \mathcal{N}(0,1)
$$

> Nechť $X_1,X_2,\dots$ je posloupnost i.i.d. náhodných veličin s konečnou střední hodnotou $EX_i=\mu$ a konečným rozptylem $X_i=\sigma^2>0$, potom platí
> 
> 
> $$
> \frac{\bar X_n-\mu}{\frac{\sigma}{\sqrt{n}}}\stackrel{\mathcal{D}}{\to}N(0,1) \quad \text{pro} \quad n\to \infty
> $$
> 
> Obdobně
> 
> $$
> \frac{\bar S_n-n\mu}{\sigma\sqrt{n}}\stackrel{\mathcal{D}}{\to}N(0,1) \quad \text{pro} \quad n\to \infty
> $$
> 
> - Jiná varianta zápisu (tohle se používá u výpočtů)
>     
>     $$
>     \bar X_n \stackrel{\mathcal{approx}}{\sim}N\left(\mu,\frac{\sigma^2}{n}\right) \quad \text{pro velká n}
>     $$
>     
>     $$
>     S_n \stackrel{\mathcal{approx}}{\sim}N\left(n\mu,n\sigma^2\right) \quad \text{pro velká n}
>     $$
>
