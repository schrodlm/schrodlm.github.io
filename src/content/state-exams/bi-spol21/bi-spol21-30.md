---
lang: cs
okruh: BI-SPOL.21
predmet: BI-SAP.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 4
title: "BI-SPOL.21-30"
---
# BI-SPOL.21-30

> Kódy pro zobrazení čísel se znaménkem a realizace aritmetických operací (paralelní sčítačka/odčítačka, realizace aritmetických posuvů, dekodér, multiplexor, čítač). Reprezentace čísel v pohyblivé řádové čárce.

## Kódy pro zobrazení čísel se znaménkem

### Přímý kód

**Princip**

MSB určuje znaménko, zbylé bity udávají absolutní hodnotu čísla.

- Příklad (8 bitů)
    - `$+1010 := 00001010_2$`
    - `$−1010 := 10001010_2$`

**Rozsah pro $l$ bitů**

$\langle-2^{l-1}, 2^{l-1}\rangle$

**Výhody**

Konceptuálně jednoduché, snadná negace čísla

**Nevýhody**

Dvě reprezentace nuly, složité aritmetické operace

![Image](/assets/img/statnice-bi-spol-21-30-1.png)

### Aditivní kód

K pevné konstantě  $K$ se přičítá (resp. odečítá) hodnota, kterou je žádané reprezentovat

Jako konstanta se často volí $K=2^{l-1}$ nebo $K=2^{l-1}-1$

Všechna čísla jsou zobrazena jako kladné hodnoty a znaménko je implicitní.

Při volbě konstanty $K=2^{l-1}$ mají obrazy záporných čísel $\text{MSB} = 0$ a kladné $\text{MSB} = 1$(což je opačné oproti přímému kódu)

Rozsah $l$ bitů: 

- pro $K=2^{l-1}$: $\langle -K, 2^l-K-1\rangle$
- pro $K=2^{l-1}-1$: $\langle -2^{l-1}, 2^{l-1}-1\rangle$

**Výhody**: jednoznačná reprezentace nuly. Porovnání velikosti dvou čísel je triviální - využito pro exponentu čísel v pohyblivé čárce.

**Nevýhody**: Aritmetické operace jsou složitější než u doplňkového kódu protože je nutné pracovat s konstantou.

![Image](/assets/img/statnice-bi-spol-21-30-2.png)

### Inverzní kód (one’s complement)

Inverzní kód se snaží zjednodušit některé aritmetické operace oproti přímému kódu.

- **Princip**
    - Kladná čísla jsou reprezentována stejně jako v přímém kódu
    - Záporné číslo se získá inverzí všech bitů (logickou negací) jeho kladného ekvivalentu.
- Příklad (8-bitů)
    - `$+1010→00001010_2$`
    - `$−1010 \rightarrow 11110101_2$`

**Výhody**

Konceptuálně jednoduché, snadná negace čísla

**Nevýhody**

Dvě reprezentace nuly, stále složitá aritmetika (jednodušší než u přímého kódu)

### Doplňkový kód (two’s complement)

> [!info]
>
> nejpoužívanější metoda pro reprezentaci celých čísel se znaménkem v počítačích

**Princip**

Kladná čísla jsou reprezentována stejně jako v přímém kódu. Znaménkový bit je 0.

Záporné číslo $X$ definováno vztahem $D(X)=M+X$, kde $M$ je modul (pro $l$ bitovou.  Tedy se získá tak, že se nejprve invertují všechny bity jeho kladného ekvivalentu (vytvoří se jedničkový doplněk) a poté se k výsledku přičte jednička.

**Rozsah pro $l$-bitů**

$\langle-2^{l-1}, 2^{l-1}-1\rangle$

- **Výhody**:
    - Jediná reprezentace nuly ($00000000_2$).
    - Aritmetická operace sčítání a odčítání je prováděna stejným způsobem pro kladná i záporná čísla, což znamená, že pro obě operace je využit stejný HW obvod, což významně zjednoduššuje návrh ALU.

**Nevýhody**

Mírně složitější negace čísla (inverze + přičtení 1) ve srovnání s přímým kódem

![Image](/assets/img/statnice-bi-spol-21-30-3.png)

## Realizace aritmetických operací

### Paralelní sčítačka/odčítačka

**Poloviční sčítačka**

Poloviční sčítačka sčítá dva jednobitové vstupy (A,B) a generuje jednobitový součet (S) a jednobitový přenos do vyššího řádu (Cout).

Používá se pro sčítání nejméně významných bitů

**Úplná sčítačka**

Úplná sčítačka sčítá tři jednobitové vstupy: dva sčítance (A,B) a přenos z nižšího řádu (Cin).

Generuje jednobitový součet (S) a jednobitový přenos do vyššího řádu (Cout).

Lze ji sestavit ze dvou polovičních sčítaček a jednoho hradla OR.

![Image](/assets/img/statnice-bi-spol-21-30-4.png)

Pro sečtení dvou $l$-bitových čísel $A=(a_{l-1}\dots a_0)$ a $B=(b_{l-1}\dots b_0)$ se používá zřetězení $l$ jednobitových úplných sčítaček zapojených paralelně. Každá $i$-tá úplná sčítačka přijímá na vstupy bity $a_i, b_i$ a *carry* z předchozího $i-1$ nižšího řádu a generuje bit součtu $s_i$ a *carry* $q_i$ do následujícího $i+1$, vyššího řádu.

**Realizace v doplňkovém kódu**

Operace $A-B$ se realizuje jako součet $A+D(-B)$, kde $D(-B)$ je obraz čísla $-B$ v doplňkovém kódu.

Bity operandu jsou přivedeny na vstupy XOR hradel, druhý vstup XORu je signál odečítání. Současně signál odečítání nastavuje počáteční *carry* do nejnižšího řádu, což dokončí tvorbu dvojkového doplňku.

Výsledkem je, že se stejná sčítačka může použít pro součet i odečtení.

**Detekce přetečení (overflow) u doplňkového kódu**

Přetečení signalizuje, že operace překročila rozsah zobrazitelných čísel pro daný počet bitů. Je důležité rozlišovat mezi přetečením a koncovým *carry*. **Koncový carry** u doplňkového kódu **neindikuje** přetečení.

K přetečení dochází když **XOR** výsledků **carry** $q_{l-1}$ a $q_{l-2}$ vrací 1.

- Jinými slovy - jestliže součet kladných čísel záporný (MSB je 1), nebo součet dvou záporných čísel kladný (MSB je 0).
    - **Sčítáme dvě kladná čísla ($a_{n−1}=0,b_{n−1}=0$) a výsledek je záporný ($s_{n−1}=1$) - PŘETEČENÍ.**
        - Aby $s_{n−1}$ bylo $1$, když $a_{n−1}=0$ a $b_{n−1}=0$, musel přenos *do* MSB sčítačky ($p_{n−1}$ neboli $q_{n−2}$) být 1. (Protože $0+0+1=s_1$ s přenosem $q_0$).
        - V tomto případě bude přenos *z* MSB sčítačky $q_{n−1}$ roven 0.
        - Tedy $p_{n−1}=1$ a $q_{n−1}=0$. Jsou různé, takže došlo k přetečení.
    - **Sčítáme dvě záporná čísla ($a_{n−1}=1,b_{n−1}=1$) a výsledek je kladný ($s_{n−1}=0$) - PŘETEČENÍ.**
        - Aby $s_{n−1}$ bylo 0, když $a_{n−1}=1$ a $b_{n−1}=1$, musel přenos *do* MSB sčítačky ($p_{n−1}$ neboli $q_{n−2}$) být 0. (Protože $1+1+0=s_0$ s přenosem $q_1$).
        - V tomto případě bude přenos *z* MSB sčítačky ($q_{n−1}$) roven 1.
        - Tedy $p_{n−1}=0$ a $q_{n−1}=1$. Jsou různé, takže došlo k přetečení.

![Image](/assets/img/statnice-bi-spol-21-30-5.png)

### Aritmetické posuvy

Aritmetický posuv slouží k efektivnímu násobení nebo dělení čísla mocninou dvou.

Realizace závisí na využitém kódování čísel.

**Logický posuv**

Při logickém posuvu se na uvolněné místo vždy vkládají nuly. Bity které se “vysunou” z řádové mřížky jsou ztraceny. 

Používáno pro neznaménková čísla nebo obecné bitové manipulace, kde se neinterpretuje hodnota jako číslo se znaménkem.

**Aritmetický posuv**

Stejný jako logický posuv, ale zachovává znaménko

**Vlevo**

Chová se stejně jako logický posuv vlevo. Na LSB se vkládá 0.

**Vpravo**

Bity se posouvají doprava. Klíčovým rozdílem oproti logickému posuvu vpravo je zachování znaménkového bitu. Původní znaménkový bit (MSB) se kopíruje na nově vzniklou pozici MSB a zároveň se posouvá s ostatními bity. Tím je zajištěno, že znaménko čísla (v doplňkovém kódu) zůstane po operaci zachováno.

- **Realizace pro čísla v doplňkovém kódu**
    - **Posuv vlevo (ASL):** Ekvivalentní násobení dvěma. Na volné místo (LSB) se vkládá 0. Je třeba dávat pozor na přetečení. K přetečení dojde, pokud se změní znaménkový bit v důsledku posunu, aniž by to odpovídalo korektnímu zdvojnásobení hodnoty (např. posunem jedničky do znaménkového bitu u původně kladného čísla, nebo pokud se bity MSB a MSB−1 lišily před posunem).
    - **Posuv vpravo (ASR):** Ekvivalentní celočíselnému dělení dvěma, přičemž výsledek se zaokrouhluje směrem k zápornému nekonečnu (floor division). Na volné místo (MSB) se pro:
        1. aritmetický posuv - kopíruje původní znaménkový bit.
        2. logický posuv - vkládá 0
    
    Aritmetické posuvy jsou hardwarově velmi efektivní operace, realizovatelné jednoduchým propojením bitových pozic, a jsou mnohem rychlejší než obecné násobičky a děličky.
    

### Dekodér

Kombinační obvod, který převádí binární kód ze vstupu na aktivaci jednoho z více výstupů.

Standardně $n$ vstupních linek a $2^n$ výstupních linek (např dekodéry 2-na-4, 3-na-8 atd.)

Pro každou unikátní kombinaci vstupů je aktivován právě jeden z $2^n$ výstupů. (one-hot encoding)

**Realizace**

Každý z $2^n$ výstupů je realizován jedním hradlem  $\text{AND}$ jehož vstupy jsou připojeny k $n$ vstupním linkám, resp. jejich inverzi podle platnosti u dané hodnoty.

![Image](/assets/img/statnice-bi-spol-21-30-6.png)

Využíváno např. pro:

**Dekódování adresy paměti**

Adresní bity procesoru jsou přivedeny na vstupy dekodéru a výstup aktivuje konkrétní řádek nebo blok paměťových buněk (chip select signál)

**Dekódování instrukcí**

Operační kód instrukce je dekódován k aktivaci příslušných řídících signálů v procesoru.

### Multiplexor

Kombinační logický obvod, který vybírá data z jednoho z vstupních kanálů a směruje na jediný výstupní kanál. V principu jde o elektronicky řízený přepínač.

$2^n$ datových vstupů, $n$ adresových vstupů a jeden datový výstup. Hodnota na adresových vstupech určuje, který z $2^n$ datových vstupů bude propojen s výstupem.

**Realizace**

Multiplexor lze realizovat pomocí dekodéru a sady hradel AND a jednoho OR.

Adresní vstupy $c$ řídí dekodér, který aktivuje jeden z výstupů. Každý výstup dekodéru je spojen s AND hradlem. Druhý vstup AND hradla je příslušný datový vstup $i$.

Využíváno pro

**výběr datové cesty**

CPU vybírá data z různých zdrojů (registr, paměť, výsledek ALU) a směřuje je na vstup jiné jednotky nebo společnou sběrnici podle současné potřeby.

**převod paralelních dat na sériová**

Postupným přiváděním různých adres na adresní vstupy lze paralelní data na vstupech multiplexoru postupně vysílat na jeho jediný výstup v sériové formě.

![Image](/assets/img/statnice-bi-spol-21-30-7.png)

### Čítač

Sekvenční logický obvod, který prochází předem definovanou posloupnost stavů v reakci na vstupní impulsy. Primární funkcí je počítání impulzů.

**Realizace**

Automat který přechází do dalšího stavu podle vstupních hodnot. Pro každou hodnotu čítače nový stav.

![Image](/assets/img/statnice-bi-spol-21-30-8.png)

## Reprezentace čísel v pohyblivé řádkové čárce

Využíváno pro reprezentaci podmnožiny reálných čísel.

Nelze reprezentovat všechna racionální čísla s plnou přesností (např $0,1_{10}$).

### Reprezentace čísla

Číslo $N$ reprezentováno v plovoucí řádce jako $N=(-1)^S\cdot M \cdot 2^E$  , kde

- **$S$ znaménko**
    - bit určující znaménko - 0 pro kladné, 1 pro záporné
- $M$ **mantisa (přesnost čísla)**
    - kladné číslo reprezentující platné číslice daného čísla v normalizovném tvaru bez úvodní jedničky
    - Počet bitů určuje přesnost
    - V IEEE 754 má 23 bitů, ale díky normalizaci a implicitní hodnotě vedoucího bitu ukládáme informaci o 24 bitech.
        - V případě, že exponent ≠ 0 víme, že je leading bit 1.
        - Jestliže je exponent 0, je leading bit 0. (jedná se o denormalizované číslo)
- $E$ **exponent (řád čísla)**
    - celé číslo určující pozici řádkové čárky

    **Biased exponent**

    
    Skutečný exponent může být kladný i záporný, aby se nemusel ukládat se znamínkem, přičte se k němu konstanta (pro `float` je to 127)
    
    - V IEEE 754:
        - Uloženo v 8 bitech v aditivním kódu s posunem $K=127$.
        - Pro normalizovaná čísla jsou validní exponenty -126 až 127.

### Proces normalizace

Cíl normalizace je maximalizovat počet platných číslic v mantise, čímž se zvyšuje přesnost zobrazení, a zajistit jednoznačnou reprezentaci každého čísla (kromě nuly).

Posouvání mantisy doleva nebo doprava tak, aby nejvýznamnější platný bit byl co nejvíce vlevo. 

Obvykle normalizujeme tak, aby pro mantisu platilo $1_{10}\le M\lt2_{10}$ tedy tvaru $1.\text{xxxxx}_{2}$. Toto umožňuje jeden bit ponechat implicitní (MSB mantisy vždy 1) a využít o jeden bit více pro vyšší přesnost. 

Exponent je podle počtu posunů zvýšen/snížen, aby reprezentace stále odpovídala původní hodnotě $N$.

### ➕ **Příklad**

**Cíl:** Uložit číslo **-11,75** do 32bitového formátu `float`.

Struktura `float`u je: **1 bit znaménko | 8 bitů exponent | 23 bitů mantisa**

**Krok 1: Znaménko (Sign)**

Číslo je záporné, takže znaménkový bit je **1**.

**Krok 2: Převod na binární soustavu**

Převedeme absolutní hodnotu čísla (11,75) na binární tvar.

- **Celá část:** 11 (desítkově) = **1011** (binárně)
- **Desetinná část:** 0,75 = 0,5 + 0,25 = 2−1+2−2 = **,11** (binárně)

Celé číslo v binární soustavě je tedy **1011,11**.

**Krok 3: Normalizace**

Binární číslo posuneme tak, aby před desetinnou čárkou byla pouze jedna jednička (tvar `1,xxxx...`). Počet posunů určí exponent.

`1011,11` -> posuneme čárku o **3 místa doleva** -> `1,01111`

Normalizovaný tvar je **`1,01111 × 2³`**.

- **Krok 4: Výpočet exponentu**
    - Skutečný exponent je **3**.
    - Pro `float` je konstanta BIAS rovna **127**.
    - Uložený exponent = Skutečný exponent + BIAS = 3 + 127 = **130**.
    - Převedeme 130 na 8bitové binární číslo: **10000010**.
- **Krok 5: Sestavení mantisy**
    - Mantisa je část normalizovaného čísla za desetinnou čárkou: **01111**.
    - První jednička (`1,`...) je tzv. **skrytý bit** (implicitní) a neukládá se.
    - Mantisa má 23 bitů, takže zbytek doplníme nulami: **01111000000000000000000**.

**Krok 6: Spojení všech částí**

Nyní složíme všechny tři části dohromady:

| Znaménko (1 bit) | Exponent (8 bitů) | Mantisa (23 bitů) |
| --- | --- | --- |
| **1** | **10000010** | **01111000000000000000000** |

**Výsledná 32bitová reprezentace čísla -11,75 je:**

```
11000001001111000000000000000000
```
