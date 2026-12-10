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
title: "BI-SPOL.21-10"
---
# BI-SPOL.21-10

> Symetrické šifry blokové a proudové, základní parametry, operační módy blokových šifer, jejich základní popis a slabiny.

## Symetrické šifry

Šifry, které pro šifrování i dešifrování používají **stejný tajný klíč**.

- Rychlé a efektivní (vhodné pro velké objemy dat)
- Bezpečnost závisí na **důvěrnosti klíče**

### Tajný klíč

Sdílený tajný klíč je základním kamenem symetrického šifrování. Jeho bezpečná distribuce a správa jsou naprosto zásadní.

### Problém distribuce klíčů

Klíč je nutné bezpečně předat, aby mohla probíhat zabezpečená komunikace. To je obtížný a lehce paradoxní problém.

**Řešení**

- Osobní předání klíče
- Asymetrická výměna (např. [Diffie-Hellman](/universities/fit-cvut/statnice/bi-spol21/bi-spol21-9/))
- Klíčová infrastruktura (např. Kerberos)

### Hybridní systémy

Kombinují výhody **asymetrické** a **symetrické** kryptografie:

- **Asymetrická šifra** (např. RSA, ECDH) slouží k **bezpečné výměně symetrického klíče** přes nezabezpečený kanál.
- **Symetrická šifra** (např. AES) pak šifruje vlastní obsah zprávy – je rychlá a efektivní.

Používá se např. v **TLS/SSL** (HTTPS), kde si klient a server nejprve bezpečně dohodnou klíč, a pak komunikují šifrovaně pomocí symetrické šifry.

### Rozdělení symetrických šifer

Algoritmy symetrického klíče se primárně dělí na dva typy:

1. blokové šifry
2. proudové šifry

Toto rozlišení je založeno na tom, jak zpracovávají OT (otevřený text).

## Proudové šifry

**Proudové šifry** jsou typy symetrických šifer, které šifrují data **bit po bitu** nebo **byte po bytu**, místo toho aby zpracovávaly celé bloky jako **blokové šifry**.

Proudová šifra generuje **pseudonáhodný šifrovací proud** (*keystream*), který se **XORuje s otevřeným textem (plaintext)**, aby vznikl **šifrovaný text (ciphertext)**.

### Základní rovnice

**Šifrování**

$$
C_i = P_i ⊕ K_i
$$

**Dešifrování**

$$
P_i = C_i ⊕ K_i
$$

$C_i$ - i-tý bit šifrovaného textu

$P_i$ - i-tý bit otevřeného textu

$K_i$ - i-tý bit pseudonáhodného klíčového proudu

## Blokové šifry

Šifrují data po blocích pevné velikosti (např. 64 nebo 128 bitů) pomocí tajného klíče. Větší zprávy se zpracovávají po blocích v operačním módu (např. ECB, CBC, GCM).

### Blok

Blok je základní jednotka dat, která se šifruje naráz.

- Má **pevně danou velikost** – např. 64 bitů (DES) nebo 128 bitů (AES).
- Vstupní zpráva se rozdělí do bloků této velikosti.
- Pokud délka zprávy není násobkem velikosti bloku, použije se **padding** (doplnění).
- **Význam**: malá velikost bloku → větší riziko opakování vzorů (např. ECB mód), což zvyšuje zranitelnost.

### Velikost klíče

Udává, kolik bitů má tajný klíč použitý pro šifrování a dešifrování.

- AES: 128, 192, nebo 256 bitů
- DES: 56 bitů (zastaralý – snadno prolomitelný)
- **Větší klíč** znamená větší klíčový prostor → **vyšší odolnost vůči brute-force** útokům (hledání klíče zkoušením všech možností).
- Bezpečnost exponenciálně roste s délkou klíče (např. 128bitový klíč má $2^{128}$ možností).

### Runda

Jedna iterace šifrovacího algoritmu nad datovým blokem.

- V každé rundě se na blok aplikuje řada operací:
    - **Substituce** (nahrazení bitů nebo bajtů podle S-boxu)
    - **Permutace** (přeskupení bitů nebo bajtů)
    - **XOR s klíčem** (přidání části klíče)
- Každá runda používá tzv. **rundový klíč** (odvozený z hlavního klíče).
- Počet rund určuje míru bezpečnosti:
    - AES: 10 (128bit klíč), 12 (192bit), 14 (256bit)
    - DES: 16
- **Cíl**: vytvořit důkladné zamíchání (confusion) a rozptýlení (diffusion) vztahu mezi vstupem a výstupem.

### Konfůze a difůze

**Konfúze (Confusion)**

Cílem je **skrýt vztah mezi šifrovaným textem a klíčem** – útočník by z výstupu neměl poznat nic o použitém klíči.

- Využívá se **nelineární transformace**, typicky **S-boxy** (např. v DES nebo AES), které nahrazují vstupní hodnoty jinými podle pevně dané tabulky.
- Každá změna v klíči má **nepředvídatelný dopad** na výstup

**Difúze (Diffusion)**

Cílem je **rozprostřít vliv jednotlivých bitů** – změna jednoho bitu ve vstupu **ovlivní mnoho bitů ve výstupu**.

- Využívají se operace jako **permutace**, **rotace**, nebo **MixColumns** (v AES), které „míchají“ data mezi bity či bajty.
- Výsledkem je **lavinový efekt** – malá změna na vstupu → velká změna na výstupu.

## Proudové vs blokové šifry

| Vlastnost | Proudové šifry | Blokové šifry |
| --- | --- | --- |
| Zpracování dat | Po bitech/bytech | Po blocích (např. 128 bitů) |
| Rychlost | Velmi rychlé | Pomalejší (ale bezpečnější) |
| Vhodné pro | Streamy, hlas, video | Soubory, disky, VPN |
| Klíčový proud | Ano (keystream) | Ne |
| Citlivost na chyby | Chyba ovlivní jen jeden bajt | Může ovlivnit celý blok |

## Základní struktury blokových šifer

### **Feistelova síť** (Feistel network) (rundy)

- používá ji např. DES, 3DES, Blowfish

Feistelova šifra je konstrukce blokových šifer, která spočívá v tom, že se OT šifrovaného bloku nejprve rozdělí na dvě poloviny $(L_0, R_0)$(předpokládá se tedy jeho sudá délka) a následně se opakuje několik *rund*, při kterých se vždy provede stejná operace:

$$
\begin{align*}
L_{i+1} &= R_i \\
R_{i+1} &=L_i \oplus f(R_i, K_i)
\end{align*}
$$

kde $f$ je rundová funkce, $K_i$ je subklíč pro $i$-tou rundu (odvozený z klíče celé šifry). Výsledným šifrovým textem je pak výstup poslední rundy, avšak v opačném pořadí $(R_k, L_k)$

![Image](/assets/img/statnice-bi-spol-21-10-1.png)

**Výhoda**

Základní výhodou Feistelovy šifry je fakt, že funkce rundy nemusí být invertibilní:
 pro dešifrování se používá naprosto identická struktura se stejnou 
rundovou funkcí, pouze se otočí plán klíčů – subklíče se používají v 
opačném pořadí.

### Substitučně-permutační síť (SPN)

- využívá např. AES

**SP síť** je typ šifrovací struktury, která se skládá z opakovaného použití dvou hlavních operací:

1. **Substituce (S-boxy)**
    
    Nahrazení vstupních bitů podle pevně dané nelineární tabulky (S-box) 
    
    → zajišťuje konfuzi 
    
    ![Image](/assets/img/statnice-bi-spol-21-10-2.png)
    
2. **Permutace (P-boxy)**
    
    Přeskupení (prohození) bitů mezi pozicemi.
    
    → zajišťuje difůzi - změna jednoho bitu se rozšíří po celém bloku
    
- **Opakování v rundách**
    - SP síť aplikuje **několik rund**, z nichž každá provádí:
        1. Přidání klíče (XOR s rundovým klíčem)
        2. Substituci (S-box)
        3. Permutaci (P-box)
    - Rundové klíče jsou odvozeny z hlavního tajného klíče pomocí **key schedule**.

![Image](/assets/img/statnice-bi-spol-21-10-3.png)

## DES

DES (Standard pro šifrování dat) je **symetrický blokový šifrovací algoritmus**, který byl dlouho považován za standard pro šifrování dat.

- **Velikost bloku:** 64 bitů
- **Velikost klíče:** 64 bitů, ale 8 bitů slouží pro kontrolu parity ⇒ efektivní klíč má 56 bitů.
- **Počet rund:** 16 šifrovacích rund pro každý blok (opakující se operace).

### Princip

1. **Počáteční permutace (IP):**
    - 64bitový blok OT se přeuspořádá podle pevně dané tabulky.
2. **16 kol šifrování (tzv. Feistelova síť):**
    - Vstup je rozdělen na dvě poloviny: levá (L) a pravá (R).
    - V každém kole:
        - Na pravou část (R) se aplikuje tzv. funkce **F**, která využívá podklíč.
        - Výsledek se **XORuje** s levou částí (L).
        - Následuje prohození stran (kromě posledního kola).
    - Každé kolo používá jiný **48bitový podklíč**, který je odvozen z hlavního klíče.
3. **Závěrečná permutace (FP):**
    - Po 16 kolech je výstup opět přeuspořádán pomocí tabulky (inverzní k počáteční).
4. **Výstup:**
    - Výsledkem je 64bitový šifrovaný blok (tzv. ciphertext).

### Bezpečnost

- **Krátký klíč:** 56 bitů je dnes velmi snadno prolomitelných pomocí výpočetní síly (brute-force).
- V roce 1998 byl DES prolomen za méně než 24 hodin pomocí speciálního stroje.
- **Náhrady:**
    - **Triple DES (3DES):** DES aplikovaný 3× s různými klíči (delší a bezpečnější).
    - **AES (Advanced Encryption Standard):** Moderní a bezpečnější nástupce DES (s 128-, 192- nebo 256bitovými klíči).

## Operační módy blokových šifer

Operační módy blokových šifer ****určují, jak se bloková šifra (např. DES nebo AES) používá k šifrování větších dat, než je jeden blok (např. víc než 64 nebo 128 bitů).

### Legenda

| Symbol | Význam |
| --- | --- |
| $P_i$ | **Plaintext (otevřený text)** – i-tý blok původních dat, které chceme zašifrovat. |
| $C_i$ | **Ciphertext (šifrovaný text)** – i-tý blok šifrovaných dat (výsledek šifrování). |
| $E_K(x)$ | **Šifrovací funkce s klíčem K** – použije šifru (např. DES, AES) na vstup x s klíčem K. |
| $D_K(x)$ | **Dešifrovací funkce s klíčem K** – dešifruje x pomocí klíče K. |
| $⊕$ | **XOR (exclusive OR)** – logická operace mezi dvěma binárními řetězci. |
| $IV$ | **Initial Vector (počáteční vektor)** – náhodná hodnota používaná na začátku některých módů pro zvýšení bezpečnosti. |

### ECB (Electronic Codebook)

**Popis:** Každý blok je šifrován **samostatně** pomocí stejného klíče.

$$
\begin{align*}
C_i &= E_K(P_i) \\
P_i &= D_K(C_i)
\end{align*}
$$

![Image](/assets/img/statnice-bi-spol-21-10-4.png)

- **Princip:** Každý blok je šifrován samostatně.
- **Výhoda:** Jednoduchý, rychlý, paralelizovatelný.
- **Nevýhoda:** Stejné vstupní bloky vedou ke stejným výstupům → nebezpečné pro data s opakováním.
- **Použití:** Nedoporučuje se pro šifrování větších nebo strukturovaných dat (např. obrázky).

### **CBC (Cipher Block Chaining)**

- **Princip:** Každý blok se před šifrováním XORuje s předchozím šifrovaným blokem. První blok se XORuje s IV (initialization vector).

$$
C_i = E_K(P_i ⊕ C_{i-1}) ; C_0 = IV
$$

![Image](/assets/img/statnice-bi-spol-21-10-5.png)

- **Výhoda:** Skryje opakování, bezpečnější než ECB.
- **Nevýhoda:** Nelze paralelizovat šifrování; náchylný na chybu v jednom bloku (ta ovlivní i další blok).
- **Použití:** Běžně používaný pro soubory a síťovou komunikaci.

### **OFB (Output Feedback)**

$R_i$ is not the plaintext or ciphertext — it's just an intermediate value (the keystream)

$$
\begin{align*}
R_0 &= IV \\
R_i &= E_K(R_{i-1}) \\
C_i &= P_i ⊕ R_i \\
\end{align*}
$$

![Image](/assets/img/statnice-bi-spol-21-10-6.png)

- **Výhoda:** Není citlivý na chyby v přenosu.
- **Nevýhoda:** Nezaručuje integritu dat.

### CTR (Counter Mode)

$$
C_i = P_i ⊕ E_K(nonce || counter_i)
$$

![Image](/assets/img/statnice-bi-spol-21-10-7.png)

- **Nevýhoda:** Nutné zabezpečit, aby se čítače neopakovaly (opakování = katastrofa).
- **Výhoda:** Rychlý, snadno paralelizovatelný, vhodný pro stream i bloky.
