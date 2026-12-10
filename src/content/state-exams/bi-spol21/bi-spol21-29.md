---
lang: cs
okruh: BI-SPOL.21
predmet: BI-SAP.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 4
title: "BI-SPOL.21-29"
---
# BI-SPOL.21-29

> Architektura číslicového počítače, instrukční cyklus počítače, základní třídy souborů instrukcí (ISA). Paměťový subsystém počítače, paměťová hierarchie, skrytá paměť (cache).

## Architektura číslicového počítače

### Typické architektury

### Von Neumannova

- **Princip:** Společná paměť a sběrnice pro data i [instrukce](/notes/machine-instruction/).
- **Důsledek:** "Von Neumannovo úzké hrdlo" – procesor nemůže zároveň číst instrukci a pracovat s daty v paměti, což omezuje výkon.

![Image](/assets/img/statnice-bi-spol-21-29-1.png)

### Harvardská

- **Princip:** Oddělená paměť pro data a instrukce, každá s vlastní sběrnicí.
- **Důsledek:**
    1. Možnost paralelního přístupu – čtení instrukce a dat současně, což zvyšuje rychlost. Používá se hlavně v DSP a jednočipových počítačích.
    2. Složitější implementace a méně flexibilní využití paměti
        
        ![Image](/assets/img/statnice-bi-spol-21-29-2.png)
        
**🚯 Moderní CPU**

Mají hybridní architekturu. Uvnitř procesoru (mezi jádry a L1 cache) fungují na Harvardském principu (oddělená L1 cache pro instrukce a data), ale navenek vůči hlavní paměti RAM se chovají jako Von Neumannova architektura.

### CPU

Výpočetní jednotka zodpovědná za vykonávání instrukcí programu

Skládá se z:

**Řídící jednotka (řadič)**

Interpretuje instrukce načtené z paměti a generuje sekvenci řídících signálů pro ostatní komponenty počítače (ALU, registry, paměť, vstupně výstupní zařízení).

Koordinuje instrukční cyklus a zajišťuje správné načasování operací

**Aritmeticko-Logická jednotka (ALU)**

Provádí aritmetické a logické operace nad daty.

**Registry**

Malé, ale velmi rychlé paměťové jednotky přímo v CPU.

- Klíčové registry
    - Programového čítače (PC) - adresa následující instrukce v paměti, která má být vykonána
    - Instrukční registr (IR) - binární kód aktuálně dekodované instrukce
    - Stavového registru (carry, overflow flags etc.)
    - Stack pointer - adresa vrcholu zásobníku
    - Registr pro návratovou adresu (LR)
    - Pracovní registry

Dočasně ukládají:

- data se kterými ALU pracuje
- adresy paměťových míst
- aktuálně vykonávané instrukce
- řídící a stavové informace

![Image](/assets/img/statnice-bi-spol-21-29-3.png)

Jednoduchý jednocyklový návrh procesoru

### Hlavní paměť

Slouží k ukládání instrukcí programu a dat se kterými programy pracují.

V moderních počítačích je hlavní paměť typicky realizována pomocí Dynamic Random Access Memory (DRAM)

### Sběrnice

Soustava elektrických vodičů propojující hlavní komponenty počítače umožňující výměnu informací.

Základní typy sběrnic:

**Datová**

Přenáší data mezi CPU, pamětí a I/O zařízeními. Její šířka (počet vodičů) určuje kolik bitů lze poslat současně.

**Adresová**

Přenáší adresy paměťových míst nebo I/O portů se kterými chce CPU komunikovat.

Šířka určuje maximální adresovatelný paměťový prostor.

**Řídící**

Přenáší řídící signály a stavové informace mezi komponentami. 

- žádosti o přerušení, signály pro zápis či čtení z paměti, hodinové signály, atd.

### I/O zařízení

Umožňují komunikaci s externími zařízeními

Zařízení připojená na sběrnicích pro USB periferie, pevné disky, síťové karty atd.

## Instrukční cyklus

Opakující se sekvence kroků, které CPU vykonává pro každou instrukci programu. Využívá se k možnosti řetězení instrukcí (zpracovává se více instrukcí najednou)

Jednotlivé fáze konání instrukce lze přímo vidět v architektuře CPU.

> [!info]
>
> Obecně lze vykonání instrukcí rozdělit do libovolného počtu fází
>
> - 5 fází zmíněných zde je industry standard

### Vizualizace

![Image](/assets/img/statnice-bi-spol-21-29-4.png)

![Image](/assets/img/statnice-bi-spol-21-29-5.png)

![Image](/assets/img/statnice-bi-spol-21-29-6.png)

### Fáze cyklu

**1) Načtení instrukce (IF)**

Adresa v programovém čítači (PC) je vyslána na adresovou sběrnici

Paměťová jednotka podle adresy najde instrukci programu a pošle ji po datové sběrnici procesoru

Procesor instrukci uloží do instrukčního registru (IR)

**2) Dekódování instrukce (ID)**

CPU dekóduje instrukci - určí jaká operace má být provedena (sečtení, přesun, skok atd.)

Podle toho určí jaké operandy jsou potřeba.

**3) Načtení operandů (OF)**

Jestliže instrukce vyžaduje operandy které nejsou načteny ve specifických registrech, musí dojít k jejich načtení z paměti nebo pracovních registrů.

Adresy operandů v paměti jsou vyslány na adresovou sběrnici a data jsou načtena přes datovou sběrnici. Způsob určení adresy operandu závisí na [adresovacím módu](/notes/addressing-modes/).

**4) Provedení instrukce (IE)**

ALU provede operaci specifickou instrukcí s načtenými operandy

Výsledek operace je dočasně uložen často přímo v ALU nebo v některém z pracovních registrů.

**5) Uložení výsledku (WB)**

Pokud instrukce generuje výsledek, který má být trvale uložen, výsledek je zapsán zpět do určeného pracovního registru nebo na specifickou adresu v hlavní paměti.

Instrukce jako skok nebo větvení (nebo NOP) tuto fázi nemají, protože výsledek není. 

### ➕ Přerušení

- Přerušení ([interrupt](/notes/interrupt/)) je **asynchronní** nebo **synchronní** událost/požadavek na CPU jádro, aby přerušilo právě vykonávaný program a promptně reagovalo na příčinu této události.
- **Asynchronní**
    - příčína přerušení je <u>**vnější**</u> (periferie, časovač, jiné CPU jádro) a přímo nesouvisí s právě vykonávanou instrukcí
    - právě rozpracovanou instrukci lze dokončit
    - pokud je přerušení <u>**maskovatelné**</u>, může být ignorováno
    - pokud je přerušení <u>**nemaskovatelné**</u>, musí být obslouženo

    **příklady**

    
    <u>**Maskovatelné přerušení:**</u>
    
    - přerušení od periferie
        - disk, klávesnice, myš, tiskárna, joystick, …
    - přerušení od [časovače](/notes/timer-hardware/)
        - preemptivní multitasking - přerušení běžícího programu a zařezení jiného

    **externí softwarově přerušení od jiného programu (z jiného CPU jádra)**

    <u>**Nemaskovatelné přerušení**</u>:
    
    - přerušení v důsledku chyby HW (například vybitá baterie)
    - přerušení jako reakce na reset
    - přerušení při přetečení časovače ([watchdog](/notes/watchdog/))
- **Synchronní**
    - příčina přerušení je **vnitřní** a je důsledkem právě vykonávané instrukce
    - tato instrukce nebude dokončena

    **příklady**

    
    Výjimky v důsledku chyb při provádění instrukcí:
    
    - přetečení při sčítání, dělení nulou
    - nedefinovaná instrukce
    - HW chyba při provádění instrukce (chyba sběrnice - parita, …)
    - přístup na neplatnou adresu (mimo rozsah paměti, [nezarovnaná adresa](/notes/data-alignment/))
    - pokud o prevedení privilegované instrukce v uživetelském režimu

**Obsluha přerušení**

![Image](/assets/img/statnice-bi-spol-21-29-7.png)

**Obslužná rutina v paměti**

Ve velmi jednoduchých vestavných systémech všechna přerušení způsobí skok na jedinou předdefinovanou adresu (vstupní bod)

Standardní systémy používají tabulku vektorů přerušení (interrupt vector table), která obsahuje:

- adresy obslužných rutin jednotlivých přerušení (x86, ARM)

nebo

- skokové instrukce na odpovídající rutiny (RISC-V, AVR)

![Image](/assets/img/statnice-bi-spol-21-29-8.png)

## Architektura souboru instrukcí

**Abstraktní rozhraní mezi hardwarem a nízkoúrovňovým softwarem**

- popisuje jak může být CPU řízeno pomocí softwaru.
- specifikuje co je procesor schopen vykonávat a zároveň jak

→ definuje např. datové typy, registry, práci s pamětí, organizaci paměti, vstupy a výstupy…

### Mikroarchitektura

Konkrétní implementace (ne fyzická) specifické [ISA](/notes/isa/)

→ popisuje **detailní interní organizaci procesoru**, včetně **hlavních funkčních jednotek**, jejich propojení a řízení

### Typy operací

- Aritmetické instrukce
    - `ADD`, `SUB`, …
- Logické instrukce
    - `AND`, `OR`, …
- Přesun dat
    - `MOV` pro přesun mezi registry
    - `LD` pro načtení z paměti do registru
    - `ST` uložení z registru do paměti
- Řídící instrukce
    - `JMP` - nepodmíněný skok
    - `JZ` - skok pokud je operand (registr) nula
    - `CALL` - volání podprogramu
    - `RET` - návrat z podprogramu

**I/O instrukce**

`IN`, `OUT` - pro komunikaci s periferiemi (jestliže v ISA nejsou periferie mem-mapped jako např v ARM)

### Formáty instrukcí

kódování jednotlivých instrukcí do binárního kódu.

**Operační kód (opcode)**

specifikuje typ operace

- Pole pro operandy resp. jejich adresy
- Specifikace adresovacích módů
    - Přímé

        **Implicitní**

        
        Operand je implicitně na vrcholu zásobníku (nebo je na vrchol zásobníku uložen). Adresa je dána zásobníkovým ukazatelem (stack pointer).
        
        například `PUSH` a `POP`
        
        `PUSH R1` - ulož obsah R1 na zásobník
        
        **Bezprostřední (immediate)**

        
        Operand je konstanta a přímo součástí instrukce
        
        `ADD R1, 5` - přičti k R1 hodnotu 5.
        
        **Registrové**

        
        Operandem jsou registry, které jsou součástí instrukce
        
        `MOV R1, R2` - přesuň obsah registru R2 do R1
        
        Velmi rychlé 
        
        **Adresové**

        
        Adresa je přímo v instrukci
        
        `LD R1, 1000` načti do R1 data na adrese 1000
        
        Nedostačující pro velké adresy které se nevejdou do instrukce
        

        ![Image](/assets/img/statnice-bi-spol-21-29-9.png)
        
    - Nepřímé

        **Paměťové**

        
        `LD R1, (1000)` - načti do R1 data z adresy která je uložena na adrese 1000
        
        Vyžaduje více přístupu do paměti, takže je pomalejší
        
        Instrukce obsahuje adresu paměťového místa, které teprve obsahuje adresu skutečného operandu
        
        **Registrové**

        
        Registr v instrukci obsahuje adresu operandu v paměti
        
        `LD R1, (R2)` - načti do registru R1 data z adresy která je uložena v R2.
        
        Rychlejší než nepřímé adresování
        
        Flexibilní pro práci se strukturami a poli
        

        ![Image](/assets/img/statnice-bi-spol-21-29-10.png)
        
    **Relativní**

    
    Specifikuje offset a základ, kterým je určena adresa operandu
    
    Základ může být implicitní nebo specifikovaný v instrukci
    
    ![Image](/assets/img/statnice-bi-spol-21-29-11.png)
    
    **Indexová**

    
    Součtem obsahu registrů je získána adresa operandu
    
    `LD R0, [R1, R2]` - do registru R0 ulož obsah adresy který získáš sečtením R1 a R2.
    
    ![Image](/assets/img/statnice-bi-spol-21-29-12.png)
    
    **Autoinkrement/autodekrement**

    
    Operace se získá na adrese podle registru v instrukci (nebo implicitního registru) a je navíc inkrementována nebo dekrementována.
    
    **Příklad:** stack pointer ukazuje na vrchol - první volnou pozici v zásobníku a je vhodné aby se zapsáním resp. odebráním hodnota inkrementovala resp. dekrementovala.
    
    `PUSH R1` - uloží na zásobník R1 a inkrementuje stack pointer.
    
    `POP R1` -  uloží do R1 obsah na vrcholu zásobníku a dekrementuje stack pointer
    
    ![Image](/assets/img/statnice-bi-spol-21-29-13.png)
    
- Délka **variabilní** (CISC - x86) anebo **fixní** (RISC - ARM, RISC-V)

**Datové typy**

Specifikuje datové typy které procesor dokáže zpracovat

Velikost (8 bitové byty, 16 bitová slova, 32 bitové dvojslova) a jejich reprezentaci v paměti (např two’s complement, nebo znaménko) 

**Registry**

Specifikuje dostupné registry CPU a jejich typy

Zároveň specifikuje jakým způsobem je může využívat

### Základní třídy ISA (přímo v otázce)

- **Střadačově (akumulátorově) orientované**
    - Využívá jeden (implicitní) registr nazývaný akumulátor. Většina aritmetických a logických operací používá střadač jako zdrojových operandů a zároveň jako cíl pro uložení výsledku
    - Například: instrukce `ADD adresa` by znamenala `ACC ← ACC + paměť[adresa]`.
    - Jednodušší HW implementace řídící jednotky a kratší instrukce protože akumulátor nemusí být kódován
    - **Akumulátor je úzkým hrdlem**, protože jím musí procházet veškerá data. Omezuje tím možnosti paralelismu.
    - Využívané ranými mikroprocesory jako Intel 8080 nebo Motorola 6800
- **Zásobníkově (stack) orientované**
    - Operandy pro ALU operace jsou brány z vrcholu HW zásobníku kam ukládá i výsledek operace.
    - Instrukce často nemají explicitně specifikované operandy, např `ADD` by sečetlo dvě vrchní hodnoty zásobníku a nahradila je výsledkem
    - Výhodou je relativně jednoduché generování kódu pro vyhodnocení aritmetických výrazů
    - **Zásobník je úzkým hrdlem** - přístup k datům hlouběji než na vrcholu je velmi neefektivní.
    - Konceptuálně stále využívána ve virtuálních strojích jako JVM nebo .NET CLR
- **Všeobecně využitelné registry (GPR = register-register, register-memory)**
    - CPU disponuje sadou pracovních registrů, které mohou být využity pro různé účely
    - Např ukládání operandů, adres paměti nebo mezivýsledků výpočtů
    - Instrukce explicitně specifikují, které registry se mají použity jako zdrojové operandy
    - Instrukce mohou mít operandy v registrech i v paměti např. `ADD R1, <adresa>`
    - ALU pracuje pouze s operandy v registrech - pro práci s pamětí je nutné nejprve data uložit do registru pomocí specifických instrukcí. (typické pro RISC architektury)
    - Rychlý přístup k operandům v registrech výrazně snižuje zpomalení způsobené přístupem do hlavní paměti.
    - Formát instrukcí je delší = HW složitější
    - Přepínání kontextu může trvat déle kvůli nutnosti ukládání a obnově více registrů
    - Většina moderních architektur ARM, RISC-V, x86-64

| Třída ISA | Klíčová Charakteristika | Přístup k paměti | Výhody | Nevýhody |
| --- | --- | --- | --- | --- |
| Akumulátor
Intel 8080 | Jeden implicitní registr (akumulátor) pro operace. | Přímo v instrukcích | Jednoduchý HW, krátké instrukce. | Omezený paralelismus. |
| Zásobníková
(JVM, Forth) | Operandy na vrcholu hardwarového zásobníku. | Implicitní (operandy se nacházejí na vrcholu stacku) | Velmi krátké instrukce, snadná evaluace výrazů. | Zásobník jako bottleneck, obtížný náhodný přístup. |
| Register-memory
(x86-64) | Sada víceúčelových registrů. | Přístup k paměti je volný | Flexibilita a méně `LOAD` instrukcí | Složitost a obtížný pipelining |
| Register-register
(RISC-V, ARM) | Sada víceúčelových registrů | Přístup k paměti paměti povolen  pouze instrukcemi `LOAD`, `STORE` | Vysoký výkon a snadný pipelining | Větší počet instrukcí |

## Paměťový subsystém počítače

### Klíčové parametry paměti

**Kapacita**

Množství uložitelných dat. Dnes typicky v KiB, MiB, GiB

**Přístupová doba (Access time)**

Doba od okamžiku vydání požadavku na čtení/zápis do okamžiku kdy jsou data dostupná/uložená

**Šířka pásma/propustnost**

Množství dat, které lze přenést za jednotku času (MiB/s, GiB/s)

**Cena za bit**

Náklady na uložení jednoho bitu informace

### Paměťová hierarchie

**Důvod pro paměťovou hierarchii**

![Image](/assets/img/statnice-bi-spol-21-29-14.png)

Na grafu můžeme vidět, že výkonost CPU roste mnohem rychleji než rychlost DRAM paměti (způsob realizace RAM) - **memory wall**, nastává tedy potřeba tyto rozdíly nějakám způsobem vyrovnat.

Řešením je hierarchická paměť.

Paměťová hierarchie se snaží snížit latenci mezi hlavní paměti a CPU.

![Image](/assets/img/statnice-bi-spol-21-29-15.png)

- Založena na **principech lokality dat**:
    - Časová lokalita

        **data, ke kterým se přistupovalo nedávno, budou zapotřebí brzy znovu**

        Příklad: opakované procházení dat v cyklu
        
    - Prostorová lokalita

        **data poblíž právě používaných budou brzy zapotřebí také**

        Příklady: sekvenční přístup k prvkům v poli (datová paměť), nebo k instrukcím programu (instrukční paměť)
        
        Data se mezi jednotlivými úrovněmi hierarchie nepřenášejí po jednotlivých bytech či slovech, ale v blocích (tzv. cache line o velikosti 32, 64 nebo 128 bytů)
        
**Registry CPU**

Používáno pro data, se kterými CPU bezprostředně pracuje.

Obsah spravován překladačem při generování kódu a CPU

Nejmenší a nejrychlejší paměť přímo na CPU.

Nejdražší z hlediska ceny za bit.

**Cache**

Mezipaměť mezi CPU a hlavní pamětí

Relativně malá, ale velmi rychlá paměť, 

Relativně drahá - typicky realizovaná pomocí technologie SRAM (klopné obvody - 4-6 tranzistorů).

Ukládá kopie používaných dat s předpokladem, že budou využity znovu v budoucnu s rychlejší odezvou než načítání z hlavní paměti.

**L1**

primární cache - obvykle velmi malá, řádově desítky KiB, ale extrémně nízká latence, srovnatelná s několika takty CPU

Rozdělena na oddělenou cache pro instrukce (I-cache) a cache pro data (D-cache) (Harvardská architektura na úrovni cache)

Je integrována přímo na čipu CPU

**L2**

Sekundární cache řádově větší (stovky KiB až jednotky MiB), ale o něco pomalejší.

Může být také na čipu CPU, ale v minulosti byla v blízkosti CPU na základní desce

**L3**

Třetí úroveň - opět větší, řádově MiB, ale pomalejší než L2.

Často sdílena mezi několika CPU v moderních vícejádrových procesorech

**Hlavní paměť (RAM)**

Podstatně větší kapacita než cache (řádově KiB, MiB (pro embedded) a GiB pro PC)

Typicky realizována pomocí DRAM (”parazitní” kapacita tranzistoru)

Hlavní pracovní prostor pro běžící programy a jejich data.

Obsah spravován kernelem ve spolupráci s HW jednotkou memory management unit (MMU)

**Sekundární úložiště**

Využíváno pro trvalé uložení dat jako pevné disky (HDD, SSD) případně optická média (CD, DVD, BlueRay) a magnetické pásky (velmi nízká cena - stále velmi relevantní v archivaci).

Velmi vysoká kapacita řádově TiB až PiB, ale velmi dlouhou přístupovou dobu.

Slouží k ukládání operačního systému, aplikací a uživatelských souborů.

Spravována operačním systémem prostřednictvím filesystemu a mechanismů virtuální paměti.

## Cache

“Skrytá paměť”

Relativně malá a drahá, ale velmi rychlá - typicky pomocí SRAM (klopné obvody)

Většinou se o ni stará HW. Kompilátor a programátor pouze optimalizuje pro optimální využití. 

### Klíčové metriky

**Cache hit**

Nastane, když CPU požaduje data, která jsou přítomna v cache

**Hit rate**

poměr počtu *cache hit* oproti celkovému počtu přístupu do paměti. Vyšší hit rate znamená efektivnější cache. 

**Cache miss**

CPU požaduje data, která nejsou v cache - data jsou načtena z pomalejší paměti vyšší úrovně do cache a poté vráceny CPU.

**Miss rate**

Poměr počtu minutí k celkovému počtu přístupů (missrate = 1 - hitrate)

**Miss penalty**

Čas který je potřeba k obsloužení minutí. Zahrnuje čas přístupu k paměti nižší úrovně, přenos bloku dat do cache a odeslání k CPU.

### Techniky mapování adres

Určují jak je adresa generována CPU použita k nalezení dat v cache, resp. kam může být blok dat z hlavní paměti uložen.

- Adresa se dělí na tři části
    - **Tag** - Nejvyšší bity adresy, jednoznačně identifikují blok v paměti. ukládány v cache spolu s daty
    - **Index** - prostřední bity adresy, určují do kterého řádku nebo množiny řádků se blok mapuje
    - **Offset** - nejnižší bity adresy, určují pozici konkrétních bytů nebo slova v rámci datového bloku
- Přímé mapování
    - Každý blok paměti má jednoznačně určený řádek v cache, kde může být zobrazen.
    - Místo určeno indexovou částí adresy
        - Pokud má cache $2^k$ řádků, pak $k$ bitů adresy určuje řádek
    - Výhody: jednoduchá HW implementace, rychlé určení místa v cache
    - Nevýhody: může docházet k vysoké míře konfliktních minutí.
        - Pokud program často přistupuje k různým blokům dat v hlavní paměti, které se kvůli svému indexu mapují na stejný řádek cache, budou se tyto bloky navzájem přepisovat, i když by v cache byl jinak dostatek volného místa.

**Plně asociativní**

Blok z paměti může být uložen na libovolný řádek v cache, neexistuje mapování podle indexu

Při vyhledávání je *tag* požadované adresy porovnán se všemi řádky cache současně.

Vyžaduje asociativní paměti (Content Addressable Memory - CAM), nebo velký počet komparátorů

Výhody: nejlepší možné využití kapacity cache a minimální výskyty konfliktních minutí

Nevýhody: Velmi složitý a drahý HW. Vyhledávání může být pomalejší než u přímého mapování.

Využíváno primárně pro malé cache (např. TLB pro překlad virtu. adres na fyzické) 

**N-cestně množinově asociativní**

*Kompromis mezi přímým mapováním a plnou asociativitou*

Cache rozdělena do množin o $N$ řádcích (cestách)

Blok hlavní paměti mapován na konkrétní množinu podle indexové části adresy (jako u přímého mapování). 

Uvnitř množiny už může být blok umístěn na libovolný z dostupných řádků (jako u plně asociativní)

Při hledání se **pomocí indexu** vybere **množina** a **podle tagu** dochází k **porovnání** pouze s $N$ tagy v ****jednotlivých **řádcích množiny**

**Výhody:** Výrazné snížení pravděpodobnosti konfliktních minutí a nižší HW složitost než u plně asociativní paměti

**Nevýhody:** Složitější než přímé mapování. Pokud je množina plná, je nutné použít nahrazovací algoritmus k výběru který z N bloků bude přepsán

 

| Technika Mapování | Umístění Bloku v Cache | Složitost HW | Cena HW | Konfliktní Minutí | Nahrazovací Alg. |
| --- | --- | --- | --- | --- | --- |
| Přímé Mapování | Jedno pevné místo (řádek). | Nízká | Nízká | Vysoké | Není potřeba |
| Plně Asociativní | Libovolné volné místo (řádek). | Velmi vysoká | Vysoká | Minimální | Potřeba (glob.) |
| N-cestně Množ. Asociativní | Libovolné z N míst v jedné pevné množině (setu). | Střední | Střední | Střední | Potřeba (v setu) |

### Politika zápisu do cache

**Průběžný zápis (write-through)**

Při zápisu dat se data zapíší současně jak do cache, tak do hlavní paměti (resp. nižší úrovně hierarchie)

**Výhody:** snazší implementace, Hlavní paměť vždy konzistentní s cache

**Nevýhody**: každý zápis je relativně pomalý, protože čeká na zápis do hlavní paměti 

- **Zpětný zápis (write-back)**
    - Při zápisu dat do cache (cache hit) se data zapisují pouze do cache.
    - Upravený blok v cache je označen jako **dirty** (dirty bit=1) což signalizuje že se jeho obsah liší od obsahu v hlavní paměti
    - Skutečný zápis do paměti proveden až když je **dirty** blok nahrazován jiným.
    - **Výhody**: zápis velmi rychlý, několikanásobný zápis do stejného blokou vyžaduje pouze jeden finální zápis do hlavní paměti, což snižuje provoz na paměťové sběrnici
    - **Nevýhody**: Složitější implementace dirty bitů a jejich správy. Hlavní paměť není vždy aktuální, což způsobuje problémy s koherencí dat v multiprocesorových systémech - nutný systém udržování koherence dat v cache jednotlivých jader.

Nahrazovací algoritmy obdobné jako v otázce na [OSY](/universities/fit-cvut/statnice/bi-spol21/bi-spol21-18/)

### Nahrazovací algoritmy

<u>**Pseudonáhodná**</u>

- vybere se libovolný blok, jednoduchá implementace

<u>**LRU (Least Recently Used)**</u>

- musíme znát informace o posledním použití tohoto bloku
- Implementace LRU pro SP o asociativitě A > 4 je HW náročná

<u>**LFU (Least Frequently Used)**</u>

- ke každému bloku si pamatujeme informace o tom, jak často byl požadován

<u>**ARC (Adaptive Replacement Cache)**</u>

- kombinuje LRU a LFU

### 🚯Skrytá paměť z pohledu programátora

- využití principů časové a prostorové lokality může vést k významnému urychlení programu

<u>**Instrukční SP**</u>

- výběr algoritmů, vhodné uspořádání kódu, skoky v programech
- profilace pomáhá odhalit slabá místa v programu

<u>**Datová SP**</u>

- vhodné uspořádání dat - data, která plánujeme používat sekvenčně, řadit sekvenčně v paměti atd.
- sloučení polí nebo souvisejících datových struktur
- správné pořadí iterace ve vnočených cyklech
