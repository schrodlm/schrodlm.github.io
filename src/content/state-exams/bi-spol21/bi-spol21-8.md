---
lang: cs
okruh: BI-SPOL.21
predmet: BI-DML.21
autor:
- Štěpán Beran
- Matěj Schrodl
reviewer:
- Matěj Schrodl
priorita: 1
title: "BI-SPOL.21-8"
---
# BI-SPOL.21-8

> Základy teorie čísel: dělitelnost, REA a diofantické rovnice, prvočísla, modulární aritmetika, Malá Fermatova a Eulerova věta, lineární kongruence, Čínská věta o zbytcích.

## Kontext

### Teorie čísel

**Teorie čísel** je oblast matematiky, která se zabývá **vlastnostmi a vzájemnými vztahy celých čísel** – především přirozených čísel (1, 2, 3, …).

## Dělitelnost

### Definice dělitelnosti

![Image](/assets/img/statnice-bi-spol-21-8-1.png)

### Vlastnosti dělitelnosti

![Image](/assets/img/statnice-bi-spol-21-8-2.png)

### Celočíselný podíl a zbytek po dělení

![Image](/assets/img/statnice-bi-spol-21-8-3.png)

Číslo $q$ z předchozí věty o dělení se zbytkem nazveme **celočíselný podíl (po dělení $a$ číslem $d$)**. Číslo $r\in\{0,1,\dots,d-1\}$ nazveme **zbytkem po (celočíselném) dělení $a$ číslem $d$** a značíme jej 

$$
\begin{equation*}
r = a \bmod d.
\end{equation*}
$$

### Největší společný dělitel

![Image](/assets/img/statnice-bi-spol-21-8-4.png)

### Nesoudělnost

![Image](/assets/img/statnice-bi-spol-21-8-5.png)

![Image](/assets/img/statnice-bi-spol-21-8-6.png)

### Nejmenší společný násobek

![Image](/assets/img/statnice-bi-spol-21-8-7.png)

![Image](/assets/img/statnice-bi-spol-21-8-8.png)

## REA a lineární diofantické rovnice

### Bézoutova identita

Buďte $a,b \in \Z$. Pak

$$
\begin{equation*}
(\exists m,n\in \Z)(\gcd(a,b) = m\cdot a + n\cdot b).
\end{equation*}
$$

Každou takovou dvojici $m,n$ nazýváme **Bézoutovy koeficienty** (jedny z existujících pro dané $a,b$) ****a celý vztah výše nazýváme **Bézoutova identita (rovnost).** 

Jde o specifický případ lineární diofantické rovnice (LDR).

### $\gcd$, $\text{lcm}$ - Rozšířený Euklidův Algoritmus (REA)

**Definice**

REA je algoritmus, který:

- najde **největšího společného dělitele** čísel $a$ a $b$ (tedy $\text{gcd}(a,b)$)
- **najde celá čísla $x$ a $y$**, tak že platí: $ax + by = \text{gcd}(a,b)$

> [!tip]
>
> $x,y$ jsou v tomto případě Bézoutovy koeficienty

→ tím poskytuje základ pro řešení <u>diofantických rovnic</u>

**Výpočet pomocí tabulky**

Pro $a, b \in \Z$, $a \geq b > 0$ nalezněte $\gcd(a,b)$ a Bézoutovy koeficienty $\alpha,\beta\in\Z$ (splňující $\gcd(a,b)=\alpha\cdot a + \beta\cdot b$).

1. Položíme $r_1 := a, r_2 := b$. Připravíme si tabulku o čtyřech sloupcích, do záhlaví napíšeme postupně $r_i, \alpha_i, \beta_i, q_i$.
2. Do prvního řádku zapíšeme za $r_1,\alpha_1,\beta_1,q_1$ postupně hodnoty $a,1,0,-$(kódujeme rovnost $r_1=1\cdot a+0\cdot b$).
3. Do druhého řádku zapíšeme za $r_2,\alpha_2,\beta_2,q_2$ postupně $b,0,1,\lfloor\tfrac{a}{b}\rfloor$ (kódujeme rovnost $r_2=0\cdot a+1\cdot b$ a navíc si ukládáme $q_2$, výsledek celočíselného podílu $a/b$).
4. Pro řádek $i\geq 3$ položíme nejprve 
    
    $$
    \begin{equation*}
    r_i := r_{i-2}-q_{i-1}\cdot r_{i-1}
    \end{equation*}
    $$
    
    - Pokud $r_i=0$, položíme $k=i-1$ a skončíme.

    **Pokud $r_i \neq 0$, vypočítáme z předchozích řádků**

    $$
    \begin{align*}
    \alpha_i  &:=\ \alpha_{i-2}-q_{i-1}\cdot\alpha_{i-1}, \\
                \beta_i   &:=\ \beta_{i-2}-q_{i-1}\cdot\beta_{i-1}, \\
                q_i       &:=\ \lfloor r_{i-1} / r_i\rfloor.\end{align*}
    $$
    
5. Opakujme krok 4. pro další řádek ($i:=i+1$).

Výsledek je uložen v předposledním $k$-tém řádku tabulky (první tři slopce) takto:

$$
\begin{equation*}
\gcd(a,b) = r_k, \alpha = \alpha_k, \beta = \beta_k,
\end{equation*}
$$

kde $\alpha,\beta$ jsou koeficienty lineární kombinace $gcd(a,b) = \alpha\cdot a+\beta\cdot b$. Pozor na pořadí $a,b$!

Schematicky vypadá zápis algoritmu následovně:

$$
\begin{equation*}
\begin{array}{c|cc|c}
    r_i & \alpha_i & \beta_i & q_i\\[1.5mm] \hline
    a & 1 & 0 & -\\[1.5mm]
    b & 0 & 1 & q_2=\lfloor\tfrac{a}{b}\rfloor\\[1.5mm] \hline
    r_3=a-q_2\cdot b & 1-q_2\cdot0 & 0-q_2\cdot1 & q_3\\[1.5mm]
    \dots & \dots & \dots & \dots\\[1.5mm]
    r_k=\gcd(a,b) & \alpha & \beta & q_k\\[1.5mm]
    r_{k+1}=0 & - & - & -\\[1.5mm]
    \end{array}
\end{equation*}
$$

**Příklad výpočtu**

Vypočtěte $gcd(254,158)$.

$a=254$, $b=158$

$\alpha_1=1, \alpha_2 =0$

$\beta_1=0, \beta_2=1$

⇒

 
$\begin{array}{c|cc|c}
        r_i & \alpha_i & \beta_i & q_i \\ \hline
        254 & 1   & 0   &   \\
        158 & 0   & 1   & 1 \\ \hline
        96  & 1   & -1  & 1 \\
        62  & -1  & 2   & 1 \\
        34  & 2   & -3  & 1 \\
        28  & -3  & 5   & 1 \\
        6   & 5   & -8  & 4 \\
        4   & -23 & 37  & 1 \\
        2   & 28  & -45 & 2 \\
        0   & & &
        \end{array}$

Z čehož vychází 
$\gcd(254,158) = 2 = 28 \cdot 254 + (-45) \cdot 158$

**Využití $\gcd$  pro výpočet $\textnormal{lcm}$**

Nechť $a,b\in\Z$.  Pak platí

$$
\begin{equation*}
\gcd(a,b)\cdot\text{lcm}(a,b)=|a|\cdot|b|.
\end{equation*}
$$

### Lineární diofantické rovnice (LDR)

**Definice**

**Diofantická rovnice** je rovnice, která má hledat pouze **celá čísla** jako řešení

**Lineární diofantická rovnice (pro dvě neznámé)** je libovolná rovnice typu

$$
\begin{equation*}
ax + by = c,
\end{equation*}
$$

kde $a, b, c \in \Z$ pro dvě neznámé $x, y \in \Z$.

> [!tip]
>
> Lineární diofantická rovnice $ax + by = c$  má alespoň jedno řešení právě tehdy, když $\gcd(a, b)|c$ .

**Postup výpočtu nějakého řešení**

Pro nalezení *nějakého* řešení LDR $ax+by=c$ je nutné

1. Pomocí **REA** vypočítat $\gcd(a,b)$
2. Není-li $c$ násobkem $\gcd(a,b)$, řešení neexistuje
3. Jestliže $c$ je násobkem $\gcd(a,b)$, řešení LDR existují a pomocí REA nalezneme dvojci Bezoutových koeficientů $\alpha, \beta \in \Z$, splňujících
    
    $$
    \begin{equation*}
    \gcd(a,b) = \alpha\cdot a +\beta\cdot b.
    \end{equation*}
    $$
    
4. Obě strany Bézoutovy identity můžeme vynásobit celým číslem $\frac{c}{\gcd(a,b)}$, dostaneme tak:
    
    $$
    \begin{equation*}
    c = \tfrac{c}{\gcd(a,b)}\cdot\gcd(a,b) = \tfrac{c}{\gcd(a,b)} \cdot \alpha\cdot a + \tfrac{c}{\gcd(a,b)} \cdot \beta\cdot b.
    \end{equation*}
    $$
    
    Z čehož plyne řešení zadané LDR:
    
    $$
    \begin{equation*}
    x=\alpha \cdot \frac{c}{\gcd(a,b)}, \quad y=\beta \cdot \frac{c}{\gcd(a,b)}.
    \end{equation*}
    $$
    
**Řešený příklad nějakého řešení**

![Image](/assets/img/statnice-bi-spol-21-8-9.png)

**Homogenní rovnice a partikulární řešení**

Uvažujme lineární diofantickou rovnici $ax + by = c$, která má nějaké řešení $(x_0,y_0)$. Obdobně jako v lineární algebře definujeme

- **partikulární řešení** $(x_0,y_0)$, nazvat tak můžeme jakékoli řešení,
- **přidružená homogenní rovnice** je LDR $ax + by = 0$

**Výpočet všech řešení**

**Lemma o dělitelnosti a gcd**

Buďte $a,b,c\in\Z$ libovolné.

1. Pokud neplatí $a = b = 0$, pak $\gcd\Big(\frac{a}{\gcd{(a,b)}}, \frac{b}{\gcd{(a,b)}}\Big)=1$
2. Jestliže $a|bc$ a současně $\gcd(a,b)=1$, pak nutně $a|c$.

Nechť $a,b\in\Z\setminus\{0\}$ a dvojice $(x_0,y_0)\in\Z^2$ je partikulárním řešením rovnice $ax + by = c$. Potom množina všech celočíselných řešení této rovnice je 

$$
\begin{equation*}
\bigg\{\bigg(x_0 + \frac{b}{\gcd(a,b)}\cdot k,~ y_0 - \frac{a}{\gcd(a,b)}\cdot k\bigg) \ \bigg|\ k\in \Z\bigg\},
\end{equation*}
$$

což lze ekvivalentně zapsat pomocí afinní kombinace partikulárního řešení a směrového vektoru:

$$
\{\underbrace{(x_0, y_0)}_{\text{partikulární řešení}} + k \cdot \underbrace{\left( \frac{b}{\gcd(a,b)}, \frac{-a}{\gcd(a,b)} \right)}_{\text{směrový vektor}}\ \bigg|\  k \in \Z.\}
$$

## Prvočísla

### Definice

Přirozená čísla $\mathbb{N}$ rozdělujeme podle počtu dělitelů do tří tříd:

- Číslo $1$, které má **jediného dělitele**, sebe sama.
- **Prvočísla**, která mají **právě dva dělitele**, sebe sama a číslo $1$.
- A všechna ostatní čísla, která se nazývají **složená čísla**

$n$ je prvočíslo, právě když

$(\forall i \in \mathbb{N} \neq n \land i \neq 1)(i \nmid n) \lor n = 1$

### Euklidovo lemma

Buď $p$ prvočíslo.

1. Pokud $p|(ab)$, kde $a,b$ jsou přirozená čísla a současně $p \nmid a$, pak nutně $p | b$.
2. Pokud $p|(a_1\cdot a_2  \cdots a_k)$, kde $a_i (i\in\{1, \ldots ,k\})$ jsou přirozená čísla, pak existuje $1 \leq j \leq k$ takové, že $p|a_j$.

(vlastně to jenom říká, že jestliže jde číslo dělitelný prvočíslem $p$ rozdělit na násobek dalších čísel, tak některé z nich musí být dělitelné tím prvočíslem $p$. Vychází se zde z pomocného lemmatu k řešení LDR ⬇️

### Základní věta aritmetiky (o prvočíselném rozkladu)

Každé $n\in\N, n\geq 2$ se dá **jednoznačně** vyjádřit ve tvaru součinu

$$
\begin{equation*}
n = p_1^{\alpha_1}\cdot p_2^{\alpha_2}\cdots p_k^{\alpha_k} = \prod_{i=1}^k p_i^{\alpha_i},
\end{equation*}
$$

kde $k\in\N$,  $p_1 < p_2 < \cdots < p_k$ jsou prvočísla a $\alpha_1, \dots, \alpha_k\in\N$.

Tento zápis se nazývá **kanonickým/prvočíselným rozkladem** čísla $n$ nebo také **(prvočíselnou) faktorizací** čísla $n$.

## Modulární aritmetika

### Definice kongruence modulo $m$

Nechť $a,b\in\mathbb{Z},m\in\mathbb{N}$. Pokud $m|(a-b)$, říkáme, že $a$ je kongruentní s $b$ modulo $m$ a píšeme

$$
\begin{equation*}
a \equiv b \pmod{m}.
\end{equation*}
$$

V opačném případě není kongruentní s $b$ modulo $m$ a píšeme $a \not\equiv b \pmod{m}$.

**Vztah kongruence s dělitelností**

Předpokládáme, že zbytek $r$  po dělení $m$ pro $a,b$ je stejný (vychází z definice) 

$$
\begin{align*}
a &= k\cdot m + r \\
b &= l\cdot m + r \\
\Leftrightarrow \quad m &= \frac{b - r}{l} = \frac{a - r}{k} \\
\Leftrightarrow \quad \underbrace{l \cdot k}_{\text{násobky mod}} \cdot m 
&= \underbrace{a + r - (b + r)}_{\text{mají stejné zbytky}} = a - b
\end{align*}
$$

Samotné $\equiv \pmod{m}$ nazýváme relací kongruence modulo $m$. Číslo $m$ nazýváme modulo nebo modul. Obvykle uvažujeme pouze $m\geq 2$.

### Vztahy ekvivalentní kongruenci modulo $m$

Nechť $a,b,m\in\mathbb{Z}$ a $m\geq2$. Následující výroky jsou ekvivalentní:

1. $a\equiv b \pmod{m}$,
2. $a-b\equiv0\pmod{m}$,
3. $(\exists k \in \mathbb{Z})(a=b+km)$,
4. $a \pmod{m} = b\pmod{m}$, t.j $a$ a $b$ mají stejné zbytky po dělení $m$.

### 🚯 Vlastnosti kongruence modulo $m$

**Relace ekvivalence**

Nechť $m\geq2$. Relace kongruence $\equiv \pmod{m}$ splňuje následující vlastnosti:

1. Reflexivita (identita) - $(\forall a\in \mathbb{Z})(a\equiv a \pmod{m})$
2. Symetrie - $(\forall a,b\in\Z) \big( a \equiv b \!\pmod{m} \Rightarrow b \equiv a \!\pmod m \big)$
3. Tranzitivita - $(\forall a,b,c\in\Z)  \Big( \big( a \equiv b \!\pmod{m} \wedge b \equiv c \!\pmod m \big) \Rightarrow a \equiv c \!\pmod m \Big)$

Čili relace kongruence  $\equiv \pmod{m}$ je relace ekvivalence.

**Zachování uzavření operace $+,-,\cdot$**

Nechť $a,b,c,d,m\in \Z$ a $m\geq2$. Splňují-li současeně

$$
\begin{equation*}
a\equiv b \pmod m \quad\wedge\quad c\equiv d \pmod m,
\end{equation*}
$$

pak platí následující:

1. $a+c\equiv b+d\pmod{m}$
2. $a-c\equiv b-d\pmod{m}$
3. $ac\equiv bd\pmod{m}$
4. $(\forall k \in \mathbb{N})(a^k \equiv b^k \pmod{m})$
- Algebraické vlastnosti operací na množině zbytků $\mathbb{Z_m}$
    - Definice množiny zbytků $\mathbb{Z_m}$ a operací

        **lidsky**

        
        Jako $\mathbb{Z}_m$ budeme značit **množinu všech zbytků modulo** $m\geq2$ (tj. všech možných zbytků po celočíselném dělení $m$),
        
        $$
        \begin{equation*}
        \Z_m=\{0,1,2,\dots,m-1\}.
        \end{equation*}
        $$
        
        Na $\mathbb{Z}$ (a pomocí zúžení tedy i na $\mathbb{Z}_m$) zavedeme operace „sečti/vynásob jako v $\mathbb{Z}$  a vezmi jen zbytek $\pmod{m}$“.
        
        Množinu $\mathbb{Z_m}$ tedy při operacích nelze opustit.
        

        Nechť $m\geq2$. Jako $\mathbb{Z}_m$ označíme množinu všech zbytků modulo $m$,
        
        $$
        \begin{equation*}
        \Z_m=\{0,1,2,\dots,m-1\}.
        \end{equation*}
        $$
        
        Na $\mathbb{Z}_m$ zavádíme operace sčítání a násobení modulo $m$:
        
        $$
        \begin{align*}
        +_{\!m}:&\ \Z\times\Z\to\Z_m, &\ a +_{\!m} b :=&\ (a + b) \bmod m, \\
            \cdot_{\!m}:&\ \Z\times\Z\to\Z_m &\ a \cdot_{\!m} b :=&\ (a\cdot b) \bmod m,\end{align*}
        $$
        
        kde operace $+,\cdot$ jsou standardní operace sčítání a násobení celých čísel.
        
    
    ![Image](/assets/img/statnice-bi-spol-21-8-10.png)
    
**Inverze**

> [!warning]
>
> Multiplikativní inverze nemusí existovat!
>
> Existuje pouze pokud $\gcd(a,m) = 1$
>
> Např. v $\mathbb{Z}_{12}$:
>
> - $a=5 \rightarrow \ \gcd⁡(5,12) = 1$ ⇒ **inverze existuje**
> - $a=4 \rightarrow \ \gcd⁡(4,12) = 4$ ⇒ **inverze neexistuje**

Číslo $a$ má inverzi v $\mathbb{Z_m}$  (existuje  $a^{-1}$ v $\mathbb{Z_m}$)

![Image](/assets/img/statnice-bi-spol-21-8-11.png)

**Výpočet multiplikativní inverze**

> [!tip]
>
> tohle je ve skriptech takový nejasný, tak jsem to radši uplně přepsal, snad je to dobře.

Hledáme $x$ takové, že

$$
a\cdot x\equiv1\pmod{m}
$$

Podle definice kongruence modulo $m$ to znamená, že 

$$
a\cdot x=1+y\cdot m
$$

Což lze vyjádřit jako diofantickou rovnice a pomocí REA lze získat Bézoutovy koeficienty $x$ a $y$ (zde nás ovšem zajímá pouze $x$).

$$
a\cdot x+m \cdot (-y)=1
$$

Jestliže je $\gcd(a,b)=1$, je tato inverze jediná.

### Krácení v modulu

Nechť $a,b,c\in\mathbb{Z}$ a $m\in\mathbb{Z},m\geq2$. Pak platí ekvivalence:

$$
\begin{equation*}
ac \equiv bc \pmod{m} \quad\Leftrightarrow\quad a \equiv b \pmod{\tfrac{m}{\text{gcd}(m,c)}}.
\end{equation*}
$$

Speciálně, pro $c\in\mathbb{Z}$ platí $\gcd(m,c) = 1$ právě tehdy, když v kongruenci$\pmod{m}$ je krácení i rozšiřování číslem $c$ ekvivalentní úprava (beze změny modula).

## Malá Fermatova věta

Buď $p$ prvočíslo a $a\in\mathbb{N}$ takové přirozené číslo, které není násobkem $p$ (tedy $\gcd(a,p)=1$).
Potom platí kongruence

$$
\begin{equation*}
a^{p-1} \equiv 1 \pmod{p}.
\end{equation*}
$$

**Důkaz**

![Image](/assets/img/statnice-bi-spol-21-8-12.png)

**Využití MFV - redukce velkých mocnin**

![Image](/assets/img/statnice-bi-spol-21-8-13.png)

**Využití MFV - výpočet multiplikativní inverze v$\pmod{p}$**

![Image](/assets/img/statnice-bi-spol-21-8-14.png)

## Eulerova věta

**Eulerova funkce**

Eulerova funkce $\varphi(n): \N \to \N$ je zobrazení, které každému $n\in\N$ přiřadí počet přirozených čísel menších nebo rovných $n$, která jsou s $n$ nesoudělná, tj.

$$
\begin{equation*}
(\forall n \in \N)\big(\varphi(n) \ := \big| \{k \in \N \ |\ k \leq n \wedge \gcd(k,n) = 1 \} \big|\big).
\end{equation*}
$$

**Hodnoty $\varphi$ na prvočíslech**

Přirozené číslo $p$  je prvočíslem, právě když platí $\varphi(p)=p-1$.

Nechť $m\in\mathbb{N}, m\geq2$ a $a\in\mathbb {N}$ je číslo nesoudělné s $m$. Potom platí kongruence

$$
\begin{equation*}
a^{\varphi(m)} \equiv 1 \pmod{m} \,,
\end{equation*}
$$

kde $\varphi(m)$ je*Eulerova funkce.*

### Vztah mezi větami MFV a Eulerovo

Eulerova věta je de facto zobecněním Malé Fermatovy, v opačném směru pak lze na MFV nahlížet jako na speciální případ Eulerovy věty.

Skutečně, když se omezíme na prvočíselná modula a vezmeme v úvahu Tvrzení Hodnoty $\varphi$ na prvočíslech, obě věty nám řeknou naprosto totéž (zkuste si do znění EV dosadit prvočíslo, tedy splňující $\varphi(m)=m-1$).

## Lineární kongruence

### Definice

Řešením **lineární kongruence** rozumíme nalezení všech celých čísel   splňujících kongruenci

$$
\begin{equation*}
ax \equiv b \pmod m,
\end{equation*}
$$

kde $a, b, m \in \Z$ a $m \geq 2$.

<u>**Vysvětlení**</u>

Kongruence znamená, že existuje celé číslo $k$ takové, že 

$$
{ax-b=
km} \Leftrightarrow ax-mk=b
$$

> [!info]
>
> To je **lineární diofantická rovnice** s neznámými $x$ a $k$

### Kdy má řešení?

$ax≡b\space(\text{mod} \space m)$  má řešení právě tehdy, když $\text{gcd⁡}(a,m)$ dělí $b$.

Jinak řečeno:

1. Spočítáš nejvetšího společného dělitele $d = \text{gcd}(a,m)$
2. Pokud $d \mid b$ → řešení existuje
3. Pokud $d \nmid b$ → řešení neexistuje

### Jak získat řešení?

Budiž $a,b,m\in\mathbb{Z}$ a $m\geq2$. Lineární kongruence $a\cdot x \equiv b \pmod{m}$.

$x_0\in\mathbb{Z}$ ji řeší právě tehdy, když existuje $y_0\in\mathbb Z$ takové, že dvojice $(x_0,y_0)$ řeší diofantickou rovnici $ax_0+my_0=b$.

Všechna řešení lineární kongruence jsou pak ve tvaru

$$
\begin{equation*}
x \equiv x_0 + k \cdot {m \over \gcd(a,m)} \pmod{m}, \quad k\in\Z.
\end{equation*}
$$

**Řešení kongruence v modulo $\mathbb Z_m$**

Stejná lineární kongruence jako výše má v $\mathbb Z_m$ přesně $\gcd(a,m)$ řešení

Množinu řešení lze získat jako:

$$
\begin{equation*}
\left\{\left(x_0 + k \cdot \frac{m}{\gcd(a,m)}\right) \bmod m \ \bigg|\ k\in\big\{0,1,\dots,\gcd(a,m)-1 \big\}\right\}\,,
\end{equation*}
$$

kde $x_0$ je z dvojice $(x_0,y_0)$, která je nějákým řešením $a\cdot x + m\cdot y = b$.

Za $k$ lze volit libovolných $\gcd(a,m)$ po sobě jdoucích celých čísel (díky $\pmod m$).

### Multiplikativní inverze vs. lineární kongruence

Úlohy nalezení inverze a řešení lineární kongruence spolu těsně souvisí, každou z nich lze vyřešit pomocí druhé.

**(řešení kongruencí $\rightarrow$ hledání inverze): Jak známo, nalézt multiplikativní inverzi k zadanému $a \in \mathbb Z_m$ znamená nalézt jediné $x\in \mathbb Z_m$ (v $\mathbb Z$ jich, pokud existuje nějaké, existuje nekonečně mnoho) splňující kongruenci**

$$
\begin{equation*}
a \cdot x \equiv 1 \pmod{m}.
\end{equation*}
$$

Jde tedy o speciální případ lineární kongruence. Jednak pro pravou stranu $b=1$, a z řešení nás zajímá pouze v $\mathbb Z_m$.

**(znalost inverzí $\rightarrow$  vyřešení kongruence): Mějme zadánu kongruenci $a \cdot x \equiv b \pmod{m}$. Přičtení celočíselného násobku modula k libovolné straně kongruence (například $mx, 2mx, -mx, \ldots$) je ekvivalentní úprava. Proto můžeme kongruenci převést na ekvivalentní**

$$
\begin{equation*}
a' \cdot x \equiv b \pmod{m},
\end{equation*}
$$

kde pro stručnost značíme $a':= a \bmod{m}$. Je-li koeficient $a'$ nesoudělný s modulem $m$, má inverzi. Pokud tuto inverzi známe, nebo ji dokážeme snadno nalézt, vyřešíme kongruenci snadno rozšířením:

$$
\begin{align*}
a \cdot x \equiv b \pmod{m} \Leftrightarrow&\ a' \cdot x \equiv b \pmod{m} \\
        \Leftrightarrow&\ (a')^{-1} \cdot a' \cdot x \equiv (a')^{-1} \cdot b \pmod{m} \\
        \Leftrightarrow&\ x \equiv (a')^{-1} \cdot b \pmod{m}.\end{align*}
$$

### Řešené příklady

![Image](/assets/img/statnice-bi-spol-21-8-15.png)

![Image](/assets/img/statnice-bi-spol-21-8-16.png)

## Čínská věta o zbytcích (ČVOZ, CRT)

> [!tip]
>
> Využívá se pro “poskládání” dílčích řešení soustavy lineárních kongruencí

### Definice

Uvažujme soustavu lineárních kongruencí

$$
\begin{align*}
x \equiv &\ a_1 \pmod{m_1}, \\
    x \equiv &\ a_2 \pmod{m_2}, \\
    \vdots &\ \\
    x \equiv &\ a_N \pmod{m_N},\end{align*}
$$

kde $m_1,m_2,\dots,m_N \geq 2$ jsou navzájem nesoudělná, tedy $\gcd(m_i,m_j)=1$ pro každá $i\neq j$.

Řešení této soustavy vždy existuje a všechna řešení jsou kongruentní modulo $M$(tedy v $\mathbb Z_M$ je řešení určeno jednoznačně), kde

$$
\begin{equation*}
M = \prod_{i=1}^N m_i.
\end{equation*}
$$

### Využití ve výpočtu

Pro soustavu $N$ rovnic:

$$
\begin{align*}
x \equiv &\ a_1 \pmod{m_1}, \\
    x \equiv &\ a_2 \pmod{m_2}, \\
    \vdots &\ \\
    x \equiv &\ a_N \pmod{m_N},\end{align*}
$$

Určíme pro každou rovnici nový modulo $M$ ve kterém se bude počítat

$$
\begin{equation*}
M = \prod_{i=1}^N m_i \quad 
\end{equation*}
$$

Následně vypočteme pro jednotlivé kongruence jejich nový modulo

$$
M_i=M/m_i \quad i\in \langle1,N\rangle
$$

Vypočteme jejich inverze $X_i$  v $m_i$

$$
M_iX_i \equiv 1 \pmod m_i \quad i\in \langle1,N\rangle
$$

A poté vypočítáme výsledek jako

$$
\begin{equation*}
x \equiv \sum_{i}^{N}{a_iX_iM_i}\pmod{M}.
\end{equation*}
$$

fuckass priklad ze skript (NEVIM???):

![Image](/assets/img/statnice-bi-spol-21-8-17.png)

### Zobecněná ČVOZ

Uvažujme soustavu lineárních kongruencí

$$
\begin{align*}
x \equiv &\ a_1 \pmod{m_1}, \\
    x \equiv &\ a_2 \pmod{m_2}, \\
    \vdots &\ \\
    x \equiv &\ a_N \pmod{m_N},\end{align*}
$$

kde $m_1,m_2,\dots,m_N \geq 2$. Tato soustava má řešení právě tehdy, když $\gcd(m_i,m_j)$ dělí $a_i-a_j$ pro všechna $i\neq j$. Pokud řešení existuje je určeno jednoznačně modulo $\text{lcm}(m_1, m_2, \ldots, m_N)$
