---
lang: cs
okruh: BI-SPOL.21
predmet: BI-KAB.21
autor:
- Matěj Schrodl
reviewer:
- Matěj Schrodl
- Štěpán Beran
priorita: 2
title: "BI-SPOL.21-9"
---
# BI-SPOL.21-9

> Asymetrické kryptosystémy (šifra RSA, Diffie-Hellman, RSA digitální podpis), hešovací funkce (SHA-2, HMAC). Digitální podpis. Certifikáty, certifikační autority.

## Kontext

### Šifra

**Šifra** je způsob, jak **převést čitelný text (zprávu)** do takové podoby, **aby mu jiní lidé nerozuměli**, pokud neznají způsob, jak ho „odšifrovat“

### Rozdělení šifer

**Symetrické šifry**

Mají stejný klíč pro šifrování i dešifrování, tento klíč je tajný.

- Odesílatel a příjemce sdílí stejný klíč

Obecně jsou symetrické šifty rychlejší a efektivní (používají jednodušší algoritmy)

**Příklady**

AES, DES, RC4

**Asymetrické šifry**

Šifry používají dva různé klíče:

1. **Veřejný klíč** - slouží k zašifrování
2. **Soukromý klíč** - slouží k dešifrování

Veřejný klíč může mít každý, ale soukromý klíč zná jen majitel.

**Příklady**

RSA, ElGamal

**Kombinované využití asymetrických a symetrických šifer**

V praxi se tyto šifry používají kombinovaně, např. u HTTPS

1. Asymetrickou šifrou si strany vymění symetrický klíč
2. Pak už komunikují rychlou symetrickou šifrou

### Problém diskrétního logaritmu

KABy si nevytáhnem Q.E.D.

## Asymetrické šifry

Asymetrická kryptografie je kryptografie pomocí veřejného a soukromého klíče.

Na rozdíl od symetrické kryptografie (*která používá jediný sdílený klíč pro šifrování i dešifrování)* asymetrické systémy pracují s párem matematicky svázaných klíčů: **veřejným klíčem a soukromým klíčem**.

> [!info]
>
> **Síla asymetrické kryptografie** spočívá v jednosměrných funkcích založených na těžko řešitelných matematických úlohách, jako je faktorizace nebo diskrétní logaritmus.

### **Veřejný a soukromý klíč**

Každý účastník komunikace v asymetrickém systému vlastní unikátní pár klíčů.

- **Soukromý klíč (Private Key):**
    - Držen v tajnosti
    - slouží k dešifrování a vytváření podpisů
- **Veřejný klíč (Public Key):**
    - volně distribuován
    - slouží k šifrování pro majitele klíče a ověřování jeho podpisů

    **z veřejného klíče je výpočetně neproveditelné odvodit soukromý klíč (v rozumném čase)**

    ![Image](/assets/img/statnice-bi-spol-21-9-1.png)
    

### Šifrování a dešifrování

Proces šifrování a dešifrování probíhá následovně: 

- Pokud chce odesílatel (např. Bob) poslat zašifrovanou zprávu příjemci (např. Alici), použije Alicin veřejný klíč k zašifrování zprávy.
- Takto zašifrovanou zprávu může dešifrovat pouze Alice pomocí svého soukromého klíče.
- Ani Bob, který zprávu zašifroval, ji po zašifrování Aliciným veřejným klíčem nemůže sám dešifrovat.

### Výhody oproti symetrické kryptografii

Asymetrická kryptografie nabízí několik klíčových výhod ve srovnání se symetrickými přístupy:

- **Řešení problému distribuce klíčů:** Veřejný klíč lze volně sdílet, není nutné jej chránit (narozdíl od symetrických šifer).
- **Umožnění digitálních podpisů:** Umožňuje podepisování a ověřování zpráv, což symetrická kryptografie sama neumí.

### Nevýhody oproti symetrické kryptografii

- Výrazně pomalejší než symetrické algoritmy.
- Omezená velikost dat, která lze přímo šifrovat (často se používá v hybridních systémech).

### Hybridní systémy

Kombinují výhody **asymetrické** a **symetrické** kryptografie:

- **Asymetrická šifra** (např. RSA, ECDH) slouží k **bezpečné výměně symetrického klíče** přes nezabezpečený kanál.
- **Symetrická šifra** (např. AES) pak šifruje vlastní obsah zprávy – je rychlá a efektivní.

Používá se např. v **TLS/SSL** (HTTPS), kde si klient a server nejprve bezpečně dohodnou klíč, a pak komunikují šifrovaně pomocí symetrické šifry.

## RSA (Rivest-Shamir-Adleman)

- jedním z prvních a nejznámějších asymetrických kryptosystémů

**RSA** je kompletní kryptosystém, který lze použít jak pro **šifrování a dešifrování zpráv**, tak pro **vytváření a ověřování digitálních podpisů**.

### Princip

Bezpečnost RSA je založena na výpočetní obtížnosti **faktorizace velkých celých čísel**. 

Zatímco vynásobení dvou velkých prvočísel $p$ a $q$ za účelem získání jejich součinu $n=p\cdot q$ je triviální operace, opačný proces – tedy nalezení $p$ a $q$ na základě znalosti $n$ – je pro dostatečně velká čísla (typicky $2048$ bitů a více) současnými klasickými počítači a známými algoritmy prakticky neproveditelné v rozumném čase.

### Generování klíčů

Proces generování veřejného a soukromého klíče v RSA zahrnuje následující kroky:

- **1) Výběr dvou různých (tajných) prvočísel $p$ a $q$**
    - Tato prvočísla by měla být volena náhodně a měla by být dostatečně velká (např. 1024 bitů každé pro 2048 bitový modul).
    - $p$ a $q$ jsou drženy v tajnosti
- **2) Výpočet veřejného modulu $n = p \cdot q$**
    - Hodnota $n$ je součástí veřejného i soukromého klíče.
    - Délka $n$ definuje délku klíče RSA.

**3) Výpočet Eulerovy funkce $\varphi(n)= (p-1) \cdot (q-1)$**

> [!info]
>
> V praxi se spíše používá Carmichaelova funkce $\lambda(n)$

- **4) Výběr veřejného exponentu $e$**
    - zvolí se celé číslo $e$ tak aby:
        1.  $1 < e < \varphi(n)$ 
        2. $\gcd(e, \varphi(n)) = 1$
    - běžnou a efektivní volbou pro $e$ je $2^{16} + 1 = 65537$ → prvočíslo
    - malé hodnoty $e$ (např. $3$) mohou zrychlit šifrování, ale mohou být méně bezpečné (pokud není správně použito schéma doplňování (*padding*))
- **5) Výpočet soukromého exponentu $d$**

    **Určí se $d$ jako modulární inverze $e\mod{\varphi(n)}$, tedy**

    $$
    d \cdot e ≡ 1 \mod{\varphi(n)}
    $$
    
    Hodnotu $d$ lze spočítat pomocí [REA (rozšířeného Euklidova algoritmu)](/universities/fit-cvut/statnice/bi-spol21/bi-spol21-8/).
    
    - Exponent $d$ je držen v tajnosti
    - Bezpečnost stojí na výpočetní složitosti nalezení $\varphi(n)$ resp. inverze k $e$

### Veřejný a soukromý klíč

- Veřejný klíč je tvořen dvojicí $(n,e)$
- Soukromý klíč je tvořen dvojicí $(n,d)$

### Šifrování a dešifrování

- **Šifrování:** Odesílatel, který chce poslat zprávu $M$ (reprezentovanou jako celé číslo, kde $0≤M<n$), použije veřejný klíč příjemce $(n,e)$ k výpočtu šifrovaného textu $C$

$$
C=M^e \mod{n}
$$

**Dešifrování: Příjemce použije svůj soukromý klíč $(n,d)$  k dešifrování šifrovaného textu $C$ a získání původní zprávy $M$**

$$
M=C^d\mod{n}
$$

- Protože $e$ a $d$ jsou zvoleny tak, že platí:

$$
M^{ed} \equiv M \mod{n}
$$

## Diffie-Hellman

**Diffie-Hellman** je protokol určený výhradně pro **bezpečnou výměnu (společné odvození) klíčů**. Sám o sobě nešifruje data ani neposkytuje podpisy.

- Byl to jeden z prvních praktických příkladů kryptografie s veřejným klíčem

### **Účel: bezpečná výměna klíčů**

Hlavním účelem DH protokolu je umožnit dvěma stranám (např. Alice a Bob), které nemají žádné předchozí sdílené tajemství, aby si s*polečně odvodily* sdílený tajný klíč.

Tento sdílený tajný klíč může být následně použit pro symetrické šifrování jejich další komunikace, například pomocí AES nebo ChaCha20.

### Princip

Algoritmus je založen na problému diskrétního logaritmu

- 1) Obě strany se veřejně dohodnou na $p$ a $g$
    - velkém prvočísle $p$
    - generátoru $g$, kde $g < p$
- 2) Každá strana si zvolí **soukromé číslo $a$**  a **$b$**
    - Alice: $a \in \N$
    - Bob:  $b$ $\in \N$
- 3) Každá strana spočítá svůj **veřejný klíč (**např. **$A = g^a\pmod p$** pro Alici**)**
    - Alice: $A = g^a \pmod{p}$
    - Bob:  $B = g^b\pmod{p}$
- 4) Veřejné hodnoty $A$ a $B$ si vymění přes síť
- 5) Každá strana spočítá **sdílený klíč** (např. $K = B^a \pmod{p}$ pro Alici)
    - Alice: $K = B^a \pmod{p} \Leftrightarrow g^{ba} \pmod p$
    - Bob:  $K = A^b \pmod{p} \Leftrightarrow  g^{ab} \pmod{p}$

Obě strany znají společný tajný klíč $K = g^{ab} \mod{p}$, ale útočník zná pouze $g,p,A,B$ a nedokáže snadno dopočítat $a$ ani $b$ (problém diskrétního logaritmu)

## Hashovací funkce

Hashovací funkce jsou základním nástrojem v moderní kryptografii. Slouží k transformaci vstupních dat na zdánlivě náhodný řetězec pevné délky.

### Definice

Hashovací funkce je matematická funkce:

$$
h:\{0,1\}^∗→\{0,1\}^n
$$

kde $h(x)$ je tvz. hash (otisk) vstupu $x$

Hashovací funkce jako <u>**[náhodné orákulum](/notes/plne-nahodna-hashovaci-funkce/)**</u>

- <u>orákulum</u> je libovolný stroj, který na základě vstupu odpovídá nějakým výstupem
- <u>náhodné orákulum</u> - orákulum, které na nový vstup odpovídá náhodným výběrem výstupu z množiny výstupů

### Vlastnosti

- **Deterministická** - pro stejný vstup musí hashovací funkce vždy vygenerovat stejný hash
- **Efektivní výpočet** - výpočet pro jakákoliv vstupní data by měl být rychlý a výpočetně nenáročný
- **Avalanche effect** - malá změna vstupních dat (např. změna jednoho bitu) by měla vést k výrazné a nepředvídatelné změně

### Kryptografické požadavky

Aby byla hashovací funkce považována za kryptograficky bezpečnou musí splňovat tyto požadavky

- **1) Jednosměrnost**
    - pro výstup $y = h(x)$ musí být výpočetně neproveditelné najít zpětně najít původní $x$
- **2) Odolnost proti nalezení druhého vzoru**
    - pro daný vstup $x$ je výpočetně neproveditelné najít jiný vstup $x' \neq x$ takový, že $h(x) = h(x')$
- **3) Odolnost proti kolizím**
    - musí být výpočetně neproveditelné najít **libovolné** dva různé vstupy $x_1$  a $x_2$ takové, že $h(x) = h(x')$

### Použití

**Ověření integrity dat**

Porovnáním heše souboru nebo zprávy před přenosem/uložením a po něm lze detekovat, zda nedošlo k jakékoli (i nepatrné) změně.

**Ukládání hesel**

Systémy ukládají hashe hesel (často s použitím tzv. “salt” – náhodných dat přidaných k heslu před hashováním)

**Digitální podpisy**

Místo podepisování celé (potenciálně velmi dlouhé) zprávy se podepisuje pouze její heš. To je efektivnější a bezpečnější

### Birthday paradox

- faktor ovlivňujícím odolnost hešovací funkce proti kolizním útokům hrubou silou

Tento paradox říká, že v relativně malé skupině lidí je **pravděpodobnost výskytu dvou se stejným datem narození překvapivě vysoká** – například ve skupině 23 lidí je pravděpodobnost shody už přes 50 %.

Podobný princip platí i u hashovacích funkcí. Pokud má hashovací funkce **n-bitový výstup**, existuje $2^n$ možných různých hashů. Přesto lze **očekávat nalezení kolize** (tj. dvou různých vstupů se stejným hashem) **už po přibližně $2^{n/2}$ pokusech**, nikoli až po $2^n$, jak by se mohlo zdát.

**Důsledek**

Abychom dosáhli například **128bitové bezpečnosti vůči kolizím**, musí mít hashovací funkce **výstup alespoň 256 bitů**. Proto se v praxi používají funkce jako **SHA-256**

## SHA-2

SHA-2 (Secure Hash Algorithm 2) je rodina kryptografických hešovacích funkcí

### Přehled

Rodina SHA-2 zahrnuje několik variant, které se liší především délkou výsledného heše a některými interními parametry. Hlavní varianty jsou:

- **SHA-224:** Produkuje 224bitový heš.
- **SHA-256:** Produkuje 256bitový heš.
- **SHA-384:** Produkuje 384bitový heš.
- **SHA-512:** Produkuje 512bitový heš.

### Princip

Všechny funkce SHA-2 jsou založeny na **Merkle-Damgårdově konstrukci**. Tato konstrukce zpracovává vstupní zprávu po blocích pevné délky pomocí kompresní funkce

**Merkle-Damgårdova konstrukce**

Vezmeš libovolně dlouhou zprávu a **rozsekáš ji na bloky pevné délky**.

Pak je postupně „proženeš“ skrz **kompresní funkci**, která vždy bere vstup z předchozího kroku a další blok zprávy.

1. Zprávu zarovnáš (padding) - aby měla správnou délku (násobek velikosti bloku)
2. Rozdělíš zprávu na bloky $M_1, M_2, ..., M_n$
3. Začneš počátečním stavem - tzv. $IV$  (např. 256bitové číslo)
4. Postupně zpracuješ každý blok

$$
\begin{align*}
H_0 &= \text{IV} \\
H_1 &= f(H_0, M_1) \\
H_2 &= f(H_1, M_2) \\
& \vdots\\
H_n &= f(H_{n-1}, M_n)
\end{align*}
$$

1. Výstupní hash je poslední stav: $H_n$

## HMAC

HMAC (Hash-based Message Authentication Code) je specifický typ kódu pro autentizaci zpráv (MAC), který využívá kryptografickou hešovací funkci v kombinaci s tajným klíčem. Jeho účelem je současně ověřit jak integritu dat, tak autenticitu zprávy.

![Image](/assets/img/statnice-bi-spol-21-9-2.png)

### Princip a účel

Zatímco samotná hešovací funkce (jako SHA-256) dokáže zajistit, že data nebyla po vytvoření hashe změněna (integrita), neposkytuje informaci o tom, kdo hash (a tedy zprávu) vytvořil, ani zda je odesílatel legitimní. HMAC tento nedostatek řeší začleněním tajného sdíleného klíče do procesu výpočtu heše.

**Integrita dat**

Stejně jako u standardního heše, jakákoli změna ve zprávě povede k jinému HMAC kódu.

**Autenticita zprávy**

Jelikož pro výpočet HMAC je nutná znalost tajného klíče, který sdílí pouze odesílatel a příjemce, úspěšné ověření HMAC kódu příjemcem potvrzuje, že zpráva musela pocházet od někoho, kdo tento klíč zná (tj. od předpokládaného odesílatele).

### Použití s hashovacími funkcemi

HMAC je generická konstrukce a může být použita s různými iterativními kryptografickými hešovacími funkcemi. Běžně se používají:

- **HMAC-SHA256** (HMAC s SHA-256)
- **HMAC-SHA512** (HMAC s SHA-512)
- **HMAC-SHA1** (HMAC s SHA-1, použití se již nedoporučuje kvůli slabinám SHA-1)
- **HMAC-MD5** (HMAC s MD5, silně nedoporučeno kvůli prolomení MD5)

## Digitální podpis

Digitální podpis je kryptografický mechanismus, který slouží k ověření autenticity, integrity a nepopiratelnosti digitálních dat (zpráv, dokumentů, softwaru). Je ekvivalentem vlastnoručního podpisu v elektronickém světě, ale poskytuje mnohem silnější záruky.

> [!info]
>
> **Digitální podpis** funguje opačně od asymetrické kryptografie: **hash (nebo zprávu) "šifruješ" (vytváříš podpis) soukromým klíčem** a ověřuješ jej **veřejným klíčem**.

### **Principy: autenticita, integrita, nepopiratelnost**

Digitální podpis poskytuje tři základní bezpečnostní služby:

- **Autenticitu:** Ověřuje, kdo zprávu podepsal.
- **Integritu:** Odhalí jakoukoli změnu zprávy po podepsání.
- **Nepopiratelnost:** Podepisující nemůže popřít, že zprávu podepsal.

### Proces vytvoření a ověření

1. **Vytvoření podpisu**
    - Podepisující vezme zprávu, spočítá její hash (např. „abc123“).
    - Tento hash zašifruje svým **soukromým klíčem** → vznikne digitální podpis.
2. **Ověření podpisu**
    - Příjemce dostane zprávu a podpis
    - Spočítá hash zprávy (např. „abc123“)
    - Dešifruje podpis **veřejným klíčem** podepisujícího, získá hash (např. „abc123“)
    - Pokud se oba hashe shodují, podpis je platný a zpráva nebyla změněna.

## **Digitální certifikát**

Digitální certifikát je elektronický dokument, který obsahuje veřejný klíč spolu s identifikačními údaji jeho vlastníka (například jméno, doménu, organizaci). Certifikát slouží k ověření, že veřejný klíč skutečně patří deklarované entitě.

Důvěra postavena na řetězci důvěry až po certifikační autoritu.

### Obsah certifikátu

- Verze (X.509v3 atd.)
- Serial number - číslo předané certifikační autoritou
- Identifikátor algoritmu podpisu
- Vydavatel - certifikační autorita ve formátu distinguished name
- Doba platnosti
- Subjekt
- Použitý kryptografický algoritmus
- Veřejný klíč subjektu

## Certifikační autorita (CA)

Certifikační autorita je důvěryhodná organizace, která vydává a podepisuje digitální certifikáty. Svým podpisem CA zaručuje pravost certifikátu a propojení veřejného klíče s identitou vlastníka. Důvěra v certifikační autoritu je klíčová pro bezpečné fungování infrastruktury veřejných klíčů (PKI).
