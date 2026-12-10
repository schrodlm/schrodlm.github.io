---
lang: cs
okruh: BI-SPOL.21
predmet: BI-MA2.21
autor:
- Jan Šamberger
reviewer:
- Štěpán Beran
- Matěj Schrodl
priorita: 1
title: "BI-SPOL.21-15"
---
# BI-SPOL.21-15

> Integrální počet funkce jedné proměnné (neurčitý integrál a Riemannův určitý integrál, metody integrace pomocí substituce a per partes), číselné řady a kritéria jejich konvergence, asymptotické odhady chování posloupností částečných součtů řad pomocí integrálu.

## **Primitivní funkce**

![Image](/assets/img/statnice-bi-spol-21-15-1.png)

**Spojitost primitivní funkce**

funkce $F$ je diferencovatelná v každém bodě intervalu $(a,b)$ a tedy je i spojitá na $(a,b)$

- plyne to z věty o vztahu diferencovatelnosti a spojitosti

**Postačující podmínka pro existenci primitivní funkce**

Nechť je funkce $f$ spojitá na $(a,b)$, pak má funkce $f$ primitivní funkci na $(a,b)$

## Neurčitý integrál

### Definice

![Image](/assets/img/statnice-bi-spol-21-15-2.png)

## Metody integrace neurčitého integrálu

### Metoda per partes (věta o součinu)

Přímo vychází z [věty o derivaci součinu dvou funkcí](/universities/fit-cvut/statnice/bi-spol21/bi-spol21-14/)

![Image](/assets/img/statnice-bi-spol-21-15-3.png)

**Odvození**

Podle věty o derivaci součinu platí

$$
\begin{align*}
  \left(\int fG\right)' &= \int f'G + \int fg \\
  \Leftrightarrow \quad \int fg &= fG - \int f'G
\end{align*}
$$

**Důkaz**

$$
\begin{align*}
  \left(fG - \int f'G\right)'
  = (fG)'-f'G = fg+f'G-f'G = fg \quad \square
\end{align*}
$$

**Příklad**

![Image](/assets/img/statnice-bi-spol-21-15-4.png)

### Metoda substituce neurčitého integrálu

Věta o substituci vychází z [věty o derivaci složené funkce](/universities/fit-cvut/statnice/bi-spol21/bi-spol21-14/)

![Image](/assets/img/statnice-bi-spol-21-15-5.png)

**Důkaz**

![Image](/assets/img/statnice-bi-spol-21-15-6.png)

**Příklad**

![Image](/assets/img/statnice-bi-spol-21-15-7.png)

## Integrační pravidla

![Image](/assets/img/statnice-bi-spol-21-15-8.png)

## Riemannův určitý integrál

### Simplified

**Riemannův integrál** měří celkovou plochu pod křivkou funkce nad nějakým intervalem. Tuto plochu přibližujeme pomocí součtu obsahů úzkých obdélníků, které pod křivkou „naskládáme“. Čím více těchto obdélníků (a čím užší jsou), tím přesnější výsledek dostaneme.

![Image](/assets/img/statnice-bi-spol-21-15-9.png)

![Image](/assets/img/statnice-bi-spol-21-15-10.png)

Jednoduše:

- Rozdělíme interval na malé části.
- V každé části vezmeme výšku podle hodnoty funkce (např. v levém bodě podintervalu).
- Vypočítáme obsah každého obdélníku (výška × šířka).
- Sečteme všechny obsahy.
- A nakonec bereme limitu, když se šířka obdélníků blíží nule.

Tak získáme přesný integrál, tedy přesnou plochu pod křivkou.

> [!info]
>
> **limita těchto součtů je definice integrálu v Riemannově pojetí**.

### Konstrukce Riemannova integrálu

### Dělení intervalu

![Image](/assets/img/statnice-bi-spol-21-15-11.png)

### Dolní a horní součet funkce

![Image](/assets/img/statnice-bi-spol-21-15-12.png)

**Příklad dolních a horních součtů**

![Image](/assets/img/statnice-bi-spol-21-15-13.png)

### Dolní a horní integrál

- Dolní součet je **příliš málo**, horní součet **příliš moc**.
- Ale když děláš dělení čím dál jemnější, **oba součty se začnou blížit skutečné ploše**.

Dolní a horní integrály popisují hodnoty, ke kterým se tyto přibližné součty dostávají v limitě, tedy při nejjemnějším možném dělení — když se velikost intervalu limitně blíží k $0$ (tedy $\lim_{n\to \infty} \nu(\sigma_n) = 0$)

![Image](/assets/img/statnice-bi-spol-21-15-14.png)

### Formální definice

![Image](/assets/img/statnice-bi-spol-21-15-15.png)

**Postačující podmínka pro existenci Riemannova integrálu**

Buď $f$ spojitá funkce na intervalu $\langle a,b \rangle$. Potom existuje její Riemannův integrál na intervalu $\langle a,b \rangle$.

### Výpočet (Newtonova formule)

![Image](/assets/img/statnice-bi-spol-21-15-16.png)

**Důkaz**

![Image](/assets/img/statnice-bi-spol-21-15-17.png)

## Číselné řady

### Definice číselné řady

Formální výraz tvaru

$$
\begin{equation*}
\sum_{k=n_0}^\infty a_k = a_{n_0} + a_{n_0 + 1} + a_{n_0 + 2} + \cdots,
\end{equation*}
$$

kde $(a_k)_{k=n_0}^\infty$ je zadaná číselná posloupnost, nazýváme číselnou řadou.

### Částečný součet číselné řady

Částečných součet číselné řady $(a_k)_{k=n_0}^\infty$ je definován jako:

$$
\begin{equation*}
s_n := \sum_{k=n_0}^n a_k, \quad n\in\mathbb{N}_0, n \geq n_0,
\end{equation*}
$$

## Konvergence číselné řady

### Definice

Pokud je posloupnost částečných součtů $(s_n)_{n=n_0}^\infty$ konvergentní, nazýváme příslušnou řadu také **konvergentní.**

V opačném případě je řada **divergentní**.

### **Součet konvergentní řady**

Součtem konvergentní řady $\sum_{k=n_0}^\infty a_k$ nazýváme hodnotu limity $\displaystyle\lim_{n\to\infty} s_n$.

### Nutná podmínka konvergence

> [!info]
>
> intuitivně by mělo být jasné, že k tomu, aby bylo možné řadu sečíst, tak posloupnost sčítaných čísel musí mít nulovou limitu.

Pokud řada $\sum_{k=0}^\infty a_k$ konverguje, potom pro limitu jejích sčítanců platí $\displaystyle \lim_{k\to\infty} a_k = 0$.

## Kritéria konvergence

### Bolzano-Cauchy věta

V podstatě jenom říká, že když jsou přírůstky s dalšími členy posloupnosti dostatečně malé, řada konverguje.

![Image](/assets/img/statnice-bi-spol-21-15-18.png)

### Absolutní konvergence

Má-li řada $\sum_{k=0}^\infty a_k$ nezáporné členy, pak je posloupnost jejích částečných součtů monotónní ([věta o limitě monotónní posloupnosti](/universities/fit-cvut/statnice/bi-spol21/bi-spol21-13/)).

Víme tedy, že řada buď konverguje, nebo je její limita částečných součtů rovna $+\infty$.

Máme-li řadu $\sum_{k=0}^\infty a_k$ s členy různých znamének, v jakém vztahu je její konvergence k řadě $\sum_{k=0}^\infty |a_k|$?

**Definice**

Číselnou řadu $\sum_{k=0}^\infty a_k$ nazýváme absolutně konvergentní, pokud číselná řada $\sum_{k=0}^\infty |a_k|$ konverguje.

**Věta o vztahu absolutní konvergence a konvergence**

Pokud řada absolutně konverguje, *potom* tato řada konverguje.

### Leibnizovo kritérium

> [!info]
>
> Používá se pro řady jejichž členy střídají znaménko.

Řada monotónní posloupnosti konvergující k nule konverguje, i když se hodnotám střídá znaménko.

![Image](/assets/img/statnice-bi-spol-21-15-19.png)

**Důkaz (není potřeba vědět)**

![Image](/assets/img/statnice-bi-spol-21-15-20.png)

### Srovnávací kritérium

Umožňuje nám určit konvergenci resp. divergenci za pomoci odhadů a známých/jednodušších řad.

![Image](/assets/img/statnice-bi-spol-21-15-21.png)

**Důkaz bodu $a$ (není potřeba vědět)**

![Image](/assets/img/statnice-bi-spol-21-15-22.png)

**Důkaz bodu $b$ (není potřeba vědět)**

![Image](/assets/img/statnice-bi-spol-21-15-23.png)

### d’Alembertovo kritérium

Použitelné pouze pro kladné posloupnosti.

Porovnává míru poklesu resp. nárůstu jednotlivých prvků posloupnosti, a přímočaře určuje konvergenci resp. divergenci.

![Image](/assets/img/statnice-bi-spol-21-15-24.png)

**Důkaz prvního tvrzení (není potřeba vědět)**

![Image](/assets/img/statnice-bi-spol-21-15-25.png)

**Důkaz druhého tvrzení (není potřeba vědět)**

![Image](/assets/img/statnice-bi-spol-21-15-26.png)

## Asymptotické odhady součtů

Asymptotický odhad znamená, že **nepočítáme přesný součet**, ale místo toho hledáme **přibližný tvar** toho, **jak se součet chová.**

Divergenci nebo konvergenci je složité prokázat zkoumáním částečných součtů $(s_n)_{n=1}^\infty$, vezměme si ale například řadu 
$\sum_{k=1}^\infty \frac{1}{k}$
, její částečný součet definujeme jako 
$s_n = \sum_{k=1}^n \frac{1}{k}$, tento součet nelze vyjádřit explicitně, nelze ho sečíst a zbavit se symbolu sumy.

Můžeme ale tento součet geometricky interpretovat jako jistou plochu a její obsah porovnat s obsahem plochy pod jistou křivkou → to umíme vypočítat pomocí integrálu.

### Věta o odhadu posloupnosti částečných součtů

**Definice**

![Image](/assets/img/statnice-bi-spol-21-15-27.png)

**Geometrická interpretace pro rostoucí $f$**

Součet $\sum_{k=1}^n a_k$ lze interpretovat jako obsah $n$ obdélníků šířky $1$ a výšky $a_k$

![Image](/assets/img/statnice-bi-spol-21-15-28.png)

**Příklad**

![Image](/assets/img/statnice-bi-spol-21-15-29.png)

### **Integrální kritérium**

Věta o odhadu posloupnosti částečných součtů nám dává nástroj na odhadování částečných součtů některých číselných řad a lze ji proto i využít k vyšetřování konvergence číselných řad.

**Definice**

![Image](/assets/img/statnice-bi-spol-21-15-30.png)

**Příklad**

![Image](/assets/img/statnice-bi-spol-21-15-31.png)

- Ve [skriptech](https://courses.fit.cvut.cz/BI-MA2/@master/textbook/sec_odhadovani_rustu.html) je u toho celkem dost příkladů
