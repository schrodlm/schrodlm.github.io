---
lang: cs
okruh: BI-SPOL.21
predmet: BI-LA1.21
autor:
- Jan Šamberger
reviewer:
- Matěj Schrodl
priorita: 2
title: "BI-SPOL.21-12"
---
# BI-SPOL.21-12

> Matice: součin matic, regulární matice, inverzní matice a její výpočet, vlastní čísla matice a jejich výpočet, diagonalizace matice.

## Matice, součin, regulární, inverzní

### Matice

![Image](/assets/img/statnice-bi-spol-21-12-1.png)

### **Součin matic**

![Image](/assets/img/statnice-bi-spol-21-12-2.png)

![Image](/assets/img/statnice-bi-spol-21-12-3.png)

#### Vztah s lineární kombinací

![Image](/assets/img/statnice-bi-spol-21-12-4.png)

![Image](/assets/img/statnice-bi-spol-21-12-5.png)

#### Věta o násobení matic a lineárních kombinací

> [!info]
>
> Vlastně říká, že $AB_{ij}$ dostanu vynásobením $i$-tého řádku $A$ $j$-tým sloupcem $B$, ale generalizuje to na celé sloupce nebo řádky.

![Image](/assets/img/statnice-bi-spol-21-12-6.png)

### Další maticové operace

**Násobek matic**

![Image](/assets/img/statnice-bi-spol-21-12-7.png)

**Součet matic**

![Image](/assets/img/statnice-bi-spol-21-12-8.png)

**Transpozice matice**

> [!info]
>
> Není to aritmetická operace, ale spíše přeskládání prvků, používá se velmi často.

![Image](/assets/img/statnice-bi-spol-21-12-9.png)

### Regulární a inverzní matice

#### Jednotková matice (identita) a diagonála

![Image](/assets/img/statnice-bi-spol-21-12-10.png)

![Image](/assets/img/statnice-bi-spol-21-12-11.png)

Jednotková matice

> [!info]
>
> Pomocí neutrálního prvku vůči násobení (jednotkové matici) jsme schopni definovat inverzní matici

![Image](/assets/img/statnice-bi-spol-21-12-12.png)

> [!warning]
>
> Z definice musí být regulární matice vždy čtvercová

#### O jednoznačnosti maticové inverze

![Image](/assets/img/statnice-bi-spol-21-12-13.png)

**Důkaz**

![Image](/assets/img/statnice-bi-spol-21-12-14.png)

### Vlastnosti a vztahy regulární matice

#### Vlastnosti

*Pokud jsou $A$,$B$ regulární:*

- $(A^{−1})^{−1}=A$
- $(A⋅B)^{−1}=B^{−1}⋅A^{−1}$ (pozor na pořadí!)
- $(A^T)^{−1}=(A^{−1})^T$

> [!warning]
>
> Následující věci jsou extrémně důležité, ale tyto pojmy nemáme jako součást otázky, takže asi nejsou třeba.

#### Věta o vztahu regularity a hodnoty matice

![Image](/assets/img/statnice-bi-spol-21-12-15.png)

#### Vztah regulární matice a determinantu

> [!warning]
>
> Často nejrychlejší test regularity

![Image](/assets/img/statnice-bi-spol-21-12-16.png)

### Jak spočítat inverzi

Nejjednodušší algoritmus je Gaussova eliminační metoda (GEM), která spočívá v tom, že upravujete matici $A$ do jednotkového tvaru, vedle této matice si napíšete jednotkovou matici a na tuto matici provádíte stejné úpravy jako na matici $A$.

Na konci výpočetního procesu máte nalevo matici $A$ upravenou na jednotkovou matici a napravo máte **inverzní matici**.

> [!warning]
>
> Důležité je si vždy zjistit, zda vůbec inverzní matice existuje, tedy zda je zpracovávaná matice **regulární**

#### Jednoduchý příklad

Mějme matici 

![Image](/assets/img/statnice-bi-spol-21-12-17.png)

tato matice je ruglární, takže má smysl počítat inverzní matici. Začneme tedy ve tvaru:

![Image](/assets/img/statnice-bi-spol-21-12-18.png)

Nyní se snažíme upravit levou matici do jednotkové matice a stejné úpravy provádíme i na přidružené pravé matici:

![Image](/assets/img/statnice-bi-spol-21-12-19.png)

![Image](/assets/img/statnice-bi-spol-21-12-20.png)

Teď musíme na pozici $a_{12}$ dostat nulu. K prvnímu řádku přičteme druhý řádek.

![Image](/assets/img/statnice-bi-spol-21-12-21.png)

A poslední úprava, zbavíme se $-2$ tak, že celý řádek vydělíme $-2$.

![Image](/assets/img/statnice-bi-spol-21-12-22.png)

Inverzní matice je tedy:

![Image](/assets/img/statnice-bi-spol-21-12-23.png)

#### Složitější příklad

![Image](/assets/img/statnice-bi-spol-21-12-24.png)

> [!note]
>
> Pro ověření výsledku stačí vynásobit výslednou inverzní matici s půodní maticí. Výsledek by měl být jednotková matice.

## Vlastní čísla

#### Lineární transformace (zobrazení)

Je to funkce, která bere vektor z jednoho vektorového prostoru a zobrazí ho na vektor do jiného (nebo stejného) vektorového prostoru.

Každá lineární transformace může být jednoznačně popsána maticí. 

**Příklad vytvoření matice $R_{180\degree}$ pro otočení vektoru o 180$\degree$**

Třeba lineární transformace o otočení o 180 stupňů v $\R^2$  pomocí matice. Obecná matice pro rotaci v $\R^2$ o úhel $\theta$ je

![Image](/assets/img/statnice-bi-spol-21-12-25.png)

pro otočení o 180∘ ($\theta = 180)$ máme:

- $\cos(180\degree) = -1$
- $\sin{(180\degree)} = 0$

Dosazením dostaneme matici:

![Image](/assets/img/statnice-bi-spol-21-12-26.png)

**Transformace vektoru pomocí matice $R_{180\degree}$**

Vezměme si libovolný vektor $\R^2$, například $\mathbf{v} = \left( \begin{array}{c}  2 \\ 3 \end{array} \right)$

a aplikujme na tento vektor naší matici $R_{180\degree}$:

![Image](/assets/img/statnice-bi-spol-21-12-27.png)

Provedeme tedy maticové násobení

$$
\begin{align*} 
v'_x &= (-1)\cdot 2 + (0)\cdot 3 = -2 + 0 = -2 \\
v'_y &= (0) \cdot 2 + (-1) \cdot 3 = 0 -3 = -3

\end{align*}
$$

Tedy transformovaný vektor je $\mathbf{v} = \left( \begin{array}{c}  -2 \\ -3 \end{array} \right)$.

**Vlastní číslo matice $R_{180\degree}$**

Vlastní číslo matice $R_{180\degree}$  pro vektor $v$ (a pro jakýkoliv jiný nenulový vektor v $\R^2$) je $-1$.

To znamená, že když aplikujete tuto matici na $v$ tak je to ekvivalentní vynásobení vektoru číslem $-1$

> [!warning]
>
> Tento případ je speciální, protože u otočení o 180 stupňů se opravdu každý vektor chová "vlastně". U většiny rotačních matic (jiných než o 0 nebo 180 stupňů) ale v reálném oboru žádné vlastní vektory neexistují, protože každý vektor změní svůj směr. Vlastní čísla a vektory pak existují pouze v komplexním oboru. Ale matice rotace o 180 stupňů je výjimka, protože otočení o 180 stupňů odpovídá prostému zrcadlení přes počátek (tedy vynásobení vektoru -1).

**Vlastní čísla** nám pomáhají pochopit, jak se **lineární transformace** (například zobrazení dané maticí) chová k určitým vektorům.

Představ si lineární transformaci (matici), která změní vektor (například ho otočí, zvětší nebo zmenší). Většina vektorů po takové transformaci změní svůj směr. Existují ale speciální vektory, kterým se říká **vlastní vektory**, jejichž směr se po aplikaci dané transformace **nemění**. Změní se pouze jejich délka (velikost), a to o určitý násobek.

A tento **násobek** se nazývá **vlastní číslo**.

![Image](/assets/img/statnice-bi-spol-21-12-28.png)

### Výpočet (charakteristická rovnice)

Vlastní čísla $\lambda$ matice $A$ se nacházejí řešením charakteristické rovnice:

$$
\det(A-\lambda E) = 0
$$

![Image](/assets/img/statnice-bi-spol-21-12-29.png)

#### **Determinant a jeho výpočet**

Determinant je **skalární hodnota (číslo)**, která je přiřazena **každé čtvercové matici**.

Není to vektor ani jiná matice, je to prostě číslo, které nám popisuje vlastnosti dané matice a lineární transformace, kterou reprezentuje.

> [!info]
>
> Matice $A$ není jen abstraktní sada čísel. Je to **návod k transformaci**, a její determinant nám kvantitativně říká, jak tato transformace ovlivňuje velikost (objem/plochu) prostoru a zda při tom mění jeho orientaci.

**Geometrický význam**

Absolutní hodnota determinantu matice A udává, **jak moc lineární transformace reprezentovaná maticí A změní objem** (nebo plochu v 2D, délku v 1D) geometrického útvaru.

- **V 2D:** Aplikujte na jednotkový čtverec (s vrcholy $(0,0), (1,0), (0,1), (1,1)$) transformaci danou maticí $A$. Čtverec se změní na rovnoběžník. Absolutní hodnota determinantu matice $A$ je **plocha tohoto rovnoběžníku**. Pokud je $\det(A) =$ $0$, rovnoběžník se "zhroutí" na přímku nebo bod (ztratí plochu).
- **V 3D:** Na jednotkovou krychli aplikujte transformaci maticí $A$. Krychle se změní na rovnoběžnostěn. Absolutní hodnota determinantu matice A je **objem tohoto rovnoběžnostěnu**. Pokud je determinant 0, rovnoběžnostěn se "zhroutí" do roviny nebo přímky (ztratí objem).
- **Znaménko determinantu:** Říká nám, zda transformace **zachovává nebo mění orientaci prostoru**.
    - Kladné znaménko: Orientace je zachována (např. rotace, škálování).
    - Záporné znaménko: Orientace je změněna (např. zrcadlení).

![Image](/assets/img/statnice-bi-spol-21-12-30.png)

![Image](/assets/img/statnice-bi-spol-21-12-31.png)

- GEM 1 (prohození dvou řádků) **mění znaménko *det***
- GEM 2 (vynásobení řádku nějakým nenulovým číslem) **vynásobí *det* příslušným číslem**

#### Algebraická a geometrická násobnost vlastních čísel a její výpočet

![Image](/assets/img/statnice-bi-spol-21-12-32.png)

![Image](/assets/img/statnice-bi-spol-21-12-33.png)

## Diagonalizace

### Diagonální matice

![Image](/assets/img/statnice-bi-spol-21-12-34.png)

### Diagonalizovatelná matice a podmínky

![Image](/assets/img/statnice-bi-spol-21-12-35.png)

![Image](/assets/img/statnice-bi-spol-21-12-36.png)

![Image](/assets/img/statnice-bi-spol-21-12-37.png)

### Podobnost a vlastnosti

![Image](/assets/img/statnice-bi-spol-21-12-38.png)

- Vlastnost *podobnost* je reflexivní, symetrická a tranzitivní
- Jsou-li dvě matice podobné, potom mají stejný determinant a tedy mají-li dvě matice různé determinanty, pak si nejsou podobné

![Image](/assets/img/statnice-bi-spol-21-12-39.png)

### Jak to spočítat/rozhodnout, že je matice diagonalizovatelná

- spočítat charakteristický polynom → určit vlastní čísla → určit algebraickou a geometrickou násobnost vlastních čísel → pokud platí Věta 7.10$\implies$ lze diagonalizovat → diagonální matice má na diagonále všechna vlastní čísla
- navíc třeba [tady](https://courses.fit.cvut.cz/BI-LA1/@master/textbook/sec-diagonalizace-priklady.html#priklad-diagonalizovatelnost-matic) chtějí napsat matici, která zadanou matici převede na diagonální, ale ve zkoušce to nechtěli
