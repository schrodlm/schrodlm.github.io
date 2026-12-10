---
lang: cs
okruh: BI-SPOL.21
predmet: BI-OSY.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 2
title: "BI-SPOL.21-18"
---
# BI-SPOL.21-18

> Virtualizace hlavní paměti stránkováním, principy překladu virtuálních adres na fyzické, struktura tabulek stránek, algoritmy pro nahrazování stránek.

## Virtualizace hlavní paměti stránkováním

### Účel

1. Umožňuje procesům pracovat s **větším, spojitým adresovým prostorem**, než kolik fyzické paměti skutečně existuje.
2. Odděluje adresový prostor procesu od fyzické paměti → **každý proces má svou vlastní virtuální paměť**.

### Základní princip

- Paměť je rozdělena na **stránky** (virtuální) a **rámce** (fyzické), obvykle o velikosti **4 KB**
- **Tabulka stránek (Page Table)** mapuje každou virtuální stránku na fyzický rámec.
    - Adresa začátku uložena v specializovaném registru **Page Table Base Register** (PTBR)

    **Ukázka (jednoúrovňové) stránkovací tabulky**

    
    ![Image](/assets/img/statnice-bi-spol-21-18-1.png)
    
- Překlad zajišťuje **MMU (Memory Management Unit) -** *fyzická součást CPU*

### Klíčové mechanismy

- **Page Table Entry (PTE)**: obsahuje adresu rámce + příznaky (např. přístupová práva, platnost).
- **TLB (Translation Lookaside Buffer)**: cache pro urychlení překladů adres
- **Page Fault**: nastává při přístupu na stránku, která není v RAM → OS ji načte ze **swapu** (disku).
- **Swapping**: neaktivní stránky lze uložit na disk, aby RAM byla využita efektivněji.

### Výhody

- **Izolace procesů** – každý má vlastní paměť.
- **Eliminace externí fragmentace**.
- **Lepší správa fyzické paměti** (např. přesun neaktivních dat na disk).
- Umožňuje implementaci **ochrany paměti** – např. zákaz zápisu do cizích stránek.

### Nevýhody

- **Interní fragmentace** – nevyužité části stránek.
- Překlady adres mohou být náročné na výkon → řeší TLB.
- Vyvolání **page faultu** je drahá operace (I/O na disk).

## Struktura stránkovacích tabulek (ST)

> [!info]
>
> Dnešní OS implementují jeden ze dvou prostředků pro mapování a překlad virtuálních adres:
>
> 1. Konvenční stránkovací tabulka (Page table)
>     - každý proces má vlastní stránkovací tabulku (strom stránkovacích tabulek)
>     - Linux, Windows, macOS
> 2. Inverzní stránkovací tabulka (Inverted page table)
>     - všechny procesy sdílejí jedinou inverzní stránkovací tabulku
>     - PowerPC, IBM AIX
>
> 💡 Tato sekce popisuje přístup konvenčních tabulek

### Co je v PTE (**Page Table Entry)**?

Jeden záznam v stránkovací tabulce.

Obsahuje:

- Příznak platnosti stránky P
- Číslo rámce
- Přístupová práva
    - Read/Write
    - User/Supervisor
    - Cache disabled/enabled (disabled pokud jsou periferie namapovány přímo do paměti)
    - Accessed (nastavený při každém přístupu)

### Jednoúrovňová ST

- Jednoduché pole PTE pro každý proces
- Neefektivní pro velké adresové prostory (4GB s 4KB stránkami $\Rightarrow$ 1 milion PTE)
- pro 128 procesů je velikost ST=512MB

![Image](/assets/img/statnice-bi-spol-21-18-2.png)

### Proč existují víceúrovňové ST

Vezměme si následující jednoúrovňovou tabulku.

![Image](/assets/img/statnice-bi-spol-21-18-3.png)

Příklad jednoúrovňové TS

Takováto tabulka:

1. Obsahuje $2^{20}$ řádků (PTE)
2. 1 položka TS má velikost 4 bajty
3. Celková velikost TS je tedy $2^{20} \cdot 4 = 4194304\ \text{B} = 4096\ \text{MB}$

To má tři nepřijemné důsledky:

1. TS nelze fragmentovat a proto se nevejde do 4KB rámce hlavní paměti. Tudíž  OS musí řešit explicitní ukládání TS do hlavní paměti mimo tento systém stránkování (not self sustained)
2. Každý proces potřebuje uchovávat TS o velikosti 4MB, příčemž může běžet několik stovek procesů
3. Princip paměťové lokality způsobí, že každý proces má svoji pracovní množinu stránek mnohem menší než $2^{20}$ a tudíž TS bude obsazena velmi řídce

Proto se v praxi používají víceúrovňové systémy TS.

![Image](/assets/img/statnice-bi-spol-21-18-4.png)

Příklad dvouúrovňové TS

### Víceúrovňová ST

- Hierarchické stránkování
- PN **rozděleno na více indexů** určující indexaci v různých tabulkách.
- Každá kromě poslední tabulky obsahuje v PTE pouze index další tabulky a metadata o validitě.
- Poslední tabulka obsahuje plnohodnotné PTE s číslem rámce použitého pro výpočet fyzické adresy.
- V hlavní paměti je vždy pouze Top level tabulka, ostatní můžou být ve swapu.
- pro 128 procesů velikost ST=2MB

![Image](/assets/img/statnice-bi-spol-21-18-5.png)

### Invertovaná ST

- Pro každý rámec je PTE. Používá hashtable pro mapování virtuálních PN na číslo rámce.
- V PTE je **navíc** i
    - **process ID** - protože ST je společná pro všechny procesy
    - **chain index** - protože může docházet ke kolizím [hashovací funkce](/notes/hashovaci-funkce/) je použit princip otevřené adresace
- Zabírá relativně málo místa ve fyzické paměti, ale je významně pomalejší, takže více spoléhá na TLB.
- pro 128 procesů je velikost ST=8MB

![Image](/assets/img/statnice-bi-spol-21-18-6.png)

## Překlad virtuální adresy na fyzickou (pro konvenční stránkovací tabulky)

### Formát adresy

Adresa rozdělena do dvou (a více) částí

1. **Číslo stránky** **(PN)** - udává identifikátor stránky v tabulce stránek umožňující najít adresu fyzického rámce
2. **Offset** - Přímý offset uvnitř jedné stránky, který specifikuje danou buňku adresy jak ve stránce tak v rámci

![Image](/assets/img/statnice-bi-spol-21-18-7.png)

### Překlad

Překlad zabezpečuje MMU (Memory Managment Unit), která je součástí procesoru.

Proces překladu (procházení několika úrovní **page table**) se nazývá **page walk.** 

![Image](/assets/img/statnice-bi-spol-21-18-8.png)

### Page walk

1. **Memory management unit** (MMU) vytáhne z virtuální adresy **PN** a **offset**
2. **Page table base register** (PTBR) specifikuje začátek **tabulky stránek** (page table) daného **procesu**
3. Záznam v page table na **PTBR + PN** obsahuje **page table entry** (PTE) které obsahuje **číslo rámce** (frame number) a metadata o tom, že je PTE validní.
4. Pokud není validní $\Rightarrow$ pravděpodobně tzv. page fault a je nutné paměť načíst z disku
    - u nasich kodu a la PA1 to je casteji *Out of bounds access* (segfault) hehe -🤓
5. $\text{Fyzická adresa} = (\text{číslo rámce} \cdot \text{velikost rámce}) + \text{offset}$ 

![Image](/assets/img/statnice-bi-spol-21-18-9.png)

### Cache (TLB)

Aby nebylo nutné vykonávat page walk (velmi časově náročný proces) při každém překladu VA, každá MMU používá speciální HW překladovou tabulku TLB (Translation Lookaside Buffer)

![Image](/assets/img/statnice-bi-spol-21-18-10.png)

Ukázka principu TLB

## Algoritmy pro nahrazování stránek

### Motivace

Kernel používá techniku memory overcommitment, takže adresní prostor virtuální paměti je mnohem větší než fyzické paměti. To znamená, že **ne všechny stránky mohou být v jednu chvíli ve fyzické paměti.**

Jakmile dojde k zaplnění fyzické paměti je nutné rámce odkládat do swap partition.

Když je odložená stránka poptávaná, tak dojde k page fault = PTE neobsahuje validní záznam hledané stránky. Stránka je načtena ze swapu do fyzické paměti.

### Optimální

Vymění stránku která bude v budoucnosti použita nejpozději.

Pouze teoretický model použitý pro porovnání, protože tyto situace nelze s dostatečnou přesností předpovídat ve stochastických prostředí

### FIFO

Velmi simple

Vymění nejstarší použitou stránku

### V poslední době nepoužité (NRU)

Používá reference a dirty bity, které jsou při načtení do paměti na nule. **R bit je nulován periodicky**.

R bit nastaven na 1 pokud je obsah stránky přistoupeno

D bit nastaven na 1 pokud je do obsahu stránky zapsáno

- Třídy
    - Class 0: R=0, D=0,
    - Class 1: R=0, D=1,
    - Class 2: R=1, D=0,
    - Class 3: R=1, D=1.

Stránka s nejnižší třídou je vyhozena

### CLOCK

Dává šanci použitým stránkám být opětovně použity před vyhozením.

Kruhový list s reference bitem. Stránky kde je reference bit 0 jsou vyměněny. 

Při nahrání do paměti, read nebo write op. je R bit nastaven na 1

Do kolečka je při hledání kandidáta list procházen

- jestliže je R bit 1 je nastaven na 0 a jde se dál
- jestliže je R bit 0 daná stránka je vyhozena

Tímto způsobem mají stránky možnost být opětovně využity mezi cykly vyhledávání kandidáta

**Dvouručičková varianta**

První ručička nastavuje reference bit na 0 a druhá ručička určuje se rozhoduje podle stavu R jestli je stránka na vyhození. 

Postupují stejnou rychlostí takže počet prvků mezi ručičkami se nemění.

Počet prvků mezi ručičkami je nazýván spread a určuje “časové” okno možnosti využití.

### Nejméně použité v poslední době (LRU)

Monitoruje využití a vyhazuje tu, která byla využitá jako poslední

vyžaduje hardwarový čítač a každý záznam v ST obsahuje položku času použití který je nastaven při každém použití paměti

Vhodný kandidát je stránka s nejnižším časem

pro vycerpavajici popis kouknete na vyuziti v linux kernelu - swap demon **kswapd** [https://www.kernel.org/doc/gorman/html/understand/understand013.html#toc66](https://www.kernel.org/doc/gorman/html/understand/understand013.html#toc66)

### Aging algoritmus

SW emulace LRU

Pro každou stránku je ukládán 

- Reference bit **R** - nastaven při přístupu (R/W) ke stránce
- n bitový čítač **C** - nastaven na samé 1 při načtení do paměti

Pro žadou stránku je v určitém cyklu periodicky prováděn

1. Posun **C** **doprava** o jeden bit
2. **Nastavení MSB** na hodnotu **R** bitu
3. Nastavení **R** na **0**

Vhodný kandidát je stránka s nejnižší hodnotou C
