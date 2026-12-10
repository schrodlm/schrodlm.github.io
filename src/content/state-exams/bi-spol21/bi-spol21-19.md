---
lang: cs
okruh: BI-SPOL.21
predmet: BI-PA1.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 3
title: "BI-SPOL.21-19"
---
# BI-SPOL.21-19

> Datové typy v programovacích jazycích. Staticky a dynamicky alokované proměnné, spojové seznamy. Modulární programování, procedury a funkce, vstupní a výstupní parametry. Překladač, linker, debugger.

## Datové typy v prog. jazycích

Specifikuje druh resp. význam hodnot, kterých může proměnná nebo konstanta nabývat. 

Specifikuje sadu operací, které lze s hodnotami typu provádět.

Primárním účelem je informovat překladač o tom, jak programátor zamýšlí používat data. Kompilátor podle toho alokuje a interpretuje paměť.

- **Klasifikace**
    - Primitivní - `int`, `short`, `long`, `float`, `double`, `char`, `bool`

    **Složené**

    
    skládají se z nějaké organizované sekvence primitivních typů
    
    - pole - souvislá paměť
    - řetězce - speciální pole typu `char` ukončené `0`
    - struktury - `struct`, abstraktní datový typ
    - pointer - adresa jiných dat
    - Výčtové - `enum` pojmenované konstanty
    - void - používané pro funkce bez návratové hodnoty, v případě pointeru typu void ho lze přetypovat na jiný typ podle potřeby (a kompatibility)
- **Typové systémy**
    - 😇 Statické typování 👼
        - Ke kontrole validity dochází při překladu a typy jsou pevně dané.
        - **Výhody:** brzké odhalení chyb, spolehlivost a výkon (překladač může generovat optimalizovanější kód)
        - **Nevýhody**: “menší flexibilita”
        - **Příklady jazyků:** C, C++, Java, C#, Go, Haskell, Swift.
    - 🤮Dynamické typování😈
        - Typy proměnných jsou kontrolovány až za běhu programu
        - Proěmmná nemá pevný typ → typ je asociován s hodnotou, kterou proměnná drží
        - **Výhody**: “flexibilita”, rychlejší prototypování
        - **Nevýhody**: projevení chyb daleko až za běhu (a možná daleko od místa vzniku)
        - **Příklady jazyků:** Python, JavaScript, Ruby, Lisp, PHP, Perl, Lua.

**➕ Strong vs weak typing**

Kromě rozlišení na statickou a dynamickou kontrolu se typové systémy liší také v tom, jak striktně vynucují typová pravidla.

- **strong typing**
    - Přísná pravidla pro práci s typy.
    - **Nekompatibilní typy → chyba** (při překladu nebo za běhu).
    - **Nepovoluje automatické konverze**, pokud by mohly vést ke ztrátě dat.
    - Vyžaduje **explicitní přetypování**.
    - Přispívá ke spolehlivosti a čitelnosti kódu.
    - např. Python, C#, Java
- **weak typing**
    - Umožňuje **automatické konverze** mezi typy.
    - Pokouší se „uhádnout“ záměr programátora.
    - Může vést k **neočekávaným výsledkům** nebo chybám za běhu.
    - Příklad: `5 + "37"` → `42` nebo `"537"` (podle jazyka).
    - např. C++, JavaScript

## Staticky a dynamicky alokované proměnné

> [!info]
>
> Při statické alokaci je paměť pro proměnné přidělena překladačem již v době překladu programu.

**Výhody** - rychlost alokace a dealokace (často jen aritmetické operace s ukazatelem na vrchol zásobníku) a automatická správa životnosti dat (menší riziko memory leak)

**Nevýhody** - velikost paměti musí být známá před během programu, stack je poměrně malý (může dojít ke stack overflow)

### Statické proměnné

**Stack**

Paměťová oblast spravována při běhu programu, přičemž jeho struktura je navžena překladačem

**Datový segment**

Segment paměti procesu, která obsahuje konstanty, globální proměnné a instrukce programu.

**Lokální** proměnné uložené v paměťové oblasti s fixní velikostí typu stack. 

**Globální** a **statické** proměnné jsou uložené v datovém segmentu 

Lokální jsou dosažitelné pouze ve scopu, kde byly definovány. Jsou dealokovány jakmile program opustí jejich scope (e.g. function return).

### Dynamické proměnné

Dynamická alokace umožňuje alokovat a uvolňovat paměť za běhu programu (buď programátorovi nebo garbage collectoru). Tento přístup je nezbytný pro vytváření datových struktur, jejichž velikost není známa v době překladu, nebo které se potřebují zvětšovat či zmenšovat během provádění programu.

**Výhody** - velká flexibilita ohledně velikosti a doby existence dat

**Nevýhody** - pomalejší alokace, správa paměti → rizika úniků paměti, visících pointerů, dvojitých uvolnění atd.

**Pointer**

> [!warning]
>
> Pointer lze samozřejmě použít i na data na stacku či segmentu. Avšak ve většině použítí chceme ukazatel na dynamické proměnné

Pointer je proměnná obsahující adresu paměti. Pro přístup k hodnotě je nutné pointer tzv. dereferencovat. Což znamená načíst hodnotu v paměti na kterou ukazuje, respektive změnit hodnotu v paměti na kterou ukazuje  

**Heap**

Adresní prostor procesu, který se zvětšuje a zmenšuje podle potřeby. 

Dynamicky alokované proměnné jsou alokované na paměti typu heap.

Alokované pomocí funkce `malloc` která přijímá jako parametr velikost souvislého adresního prostoru který požadujeme. Vrací pointer typu void, který je nutné přetypovat podle náležícího typu, který se do adresního prostoru musí vejít. (jestliže se nevejde - undefined behaviour)

Dealokace musí být explicitně deklarována programátorem pomocí volání `free` 

## Spojové seznamy

Dynamická datová struktura uzlů, které nejsou v souvislé paměti, ale jsou propojeny pointery mezi sebou.

Uzel obsahuje datovou část a ukazatel(e) na další (a předchozí) uzel (/uzly). (jednosměrný nebo obousměrný)

- Základní operace pro $n$ prvkový seznam
    - Vložení/smazání $\mathcal{O}(1)$
    - Vložení na konec $\mathcal O(1)$ (s ukazatelem na konec), jinak $\mathcal O(n)$
    - Vyhledávání/přístup k prvku $\mathcal O(n)$

Oproti poli výhoda dynamické velikosti, efektivní vkládání a mazání bez posunů

Nevýhoda pomalého náhodného přístupu a nevyužítí principu prostorové lokality.

## Modulární programování

Rozdělení programu do funkčních celků s definovaným rozhraním

- Dekompozice
- vysoká soudržnost (modul dělá jednu věc)
- nízká provázanost (minimální závislost mezi moduly)
- abstrakce (skrytí implementace)

## Procedury a funkce

Základem strukturovaného a modulárního programování. 

Pojmenované deterministické funkční bloky pro specifický úkol. V případě, že nemají žádné vedlejší efekty, nazýváme je *pure.*

Funkce vrací hodnotu.

V případě, že nic nevrací nazýváme je procedura (vykonává akci a nic nevrací).

Deklarace procedury nebo funkce typicky zahrnuje:

- **Hlavičku:** Specifikuje název, typ návratové hodnoty (u funkcí) a seznam formálních parametrů s jejich typy.
- **Tělo:** Obsahuje samotné příkazy, které se vykonají při volání procedury/funkce.

## Vstupní a výstupní parametry

- **Formální vs skutečné parametry**
    - **Formální parametry:** Jsou proměnné deklarované v hlavičce procedury nebo funkce. Slouží jako zástupné symboly pro hodnoty, které budou předány při volání. Jsou lokální v rámci těla funkce.
    - **Skutečné parametry (argumenty):** Jsou konkrétní hodnoty nebo výrazy, které jsou předány proceduře/funkci při jejím volání. Musí typově odpovídat formálním parametrům.

Formálně definované v hlavičce funkce

- Vstupní - data do funkce
- Výstupní - data z funkce (pomocí pointeru)
- **Mechanismy předávání**
    - Hodnotou (Pass by value) - kopie hodnoty, změna neovlivní originál, který byl funkci předán
    - Ukazatelem (Pass by pointer) - předá se adresa, funkce mění paměť kam pointer ukazuje
    - Odkazem/referencí (C++🤮) - formální parametr aliasem skutečného. Efektivní, umožňuje modifikaci, bezpečnější než pointer, nemůže být NULL

## Překladač

Překládá zdrojový kód do cílového jazyka (strojový kód, java bytecode, webassembly)

Umožňuje programování ve vyšších jazycích a vytváří spustitelný program

Detekuje syntaktické a sémantické chyby a optimalizuje kód

Vázaný k operačnímu systému a ke specifické [ISA](/notes/isa/) architektuře CPU

- **Fáze překladu**
    1. **Lexikální analýza**: Znaky → tokeny
    2. **Syntaktická analýza**: Tokeny → [syntaktický strom](/notes/abstract-syntax-tree/) (AST), kontrola gramatiky
    3. **Sémantická analýza**: Typová kontrola, kontrola deklarací, rozlišení jmen (symbol table) a párování argumentů/parametrů, někdy i kontrola inicializace před prvním použitím
    4. **Generování mezikódu** (IR): generování na platformě nezávislé reprezentace kódu
    5. **Optimalizace kódu**
    6. **Generování cílového kódu**: IR → strojový kód

## Linker

Spojuje objektové soubory a knihovny do spustitelného programu nebo sdílené knihovny

Spojuje moduly, hledá definice v externích referencích, upravuje relativní adresy na finální (při top down průchodu neví kompilátor kam skočit po neplatnosti podmínky for loopu), připojení knihoven

### **Hlavní úkoly**

1. **Rezoluce symbolů (Symbol Resolution):** Linker prochází všechny objektové soubory a knihovny a snaží se najít definice pro všechny referencované symboly. 
    - Pokud definici nenajde, ohlásí chybu (např. "undefined reference to 'foo'"). Naopak, pokud najde více definic stejného globálního symbolu, může ohlásit chybu "duplicate definition"
2. **Relokace (Relocation):** Objektové soubory obsahují kód a data s relativními adresami. Linker přiřazuje finální (absolutní nebo relativní vůči počátku programu) adresy všem částem kódu

### Linkování knihoven

- **Staticky**
    1. kód knihovny se stane přímou součástí spustitelného souboru
    2. soběstačné, ale větší spustitelné soubory kvůli duplikaci kódu
- **Dynamicky**
    1. spustitelný soubor obsahuje pouze odkazy na sdílenou knihovnu, která se načte do paměti až za běhu programu
    2. finální spustitelný program je menší, ale spoléhá se na přítomnost knihoven v systému

## Debugger

Nástroj pro sledování a kontrolu běhu programu, analýzu stavu (proměnných a paměti).

Pro ladění je nutné aby kompilátor generoval ladící příznaky.

Účel je nalezení a oprava chyb

Mezi základní funkce patří

- Breakpointy - zastavení programu na určitém místě
- Krokování - Provádění kódu řádek po řádku. (step over, step into, step out)
- Inspekce proměnných
- Zásobník volání - hierarchie aktivních volání funkcí
- ➕ **Jak debugger funguje**

    **Mapování mezi strojovým a zdrojovým kódem**

    
    Kompilátor překládá kód do strojového kódu. Standardně tento strojový kód neobsahuje žádné informace o původním zdrojovém kódu – zmizí názvy proměnných, funkce jsou jen adresy v paměti a struktura kódu je pryč.
    
    Když ale kompilátoru předáte **ladící příznak** (například `-g` u kompilátorů GCC/Clang), přikážete mu, aby do výsledného spustitelného souboru nebo knihovny vložil dodatečné informace, tzv. **ladící symboly**.
    
    Tyto symboly jsou v podstatě **mapa mezi vaším zdrojovým kódem a strojovým kódem**. Obsahují:
    
    - **Spojení mezi řádky zdrojového kódu a adresami instrukcí** ve strojovém kódu.
    - **Názvy proměnných**, jejich datové typy a informace o tom, kde v paměti (na zásobníku, v registru) je v daný moment najít.
    - **Názvy funkcí**, jejich vstupní parametry a návratové typy.
    - Definice struktur a tříd.

    **Zastavení debuggeru na breakpointu**

    
    Schopnost zastavit program na konkrétní řádce je základní funkcí debuggeru a nazývá se **breakpoint** (bod přerušení). Technicky to funguje takto:
    
    1. **Nastavení breakpointu:** V editoru kódu kliknete na okraj u konkrétní řádky. Debugger si díky ladícím symbolům zjistí, na jaké adrese v paměti začínají [strojové instrukce](/notes/machine-instruction/) odpovídající této řádce.
    2. **Vložení "pasti":** Debugger na tuto adresu v paměti programu **dočasně zapíše speciální instrukci**. Na procesorech architektury x86/x64 se k tomu typicky používá jednobajtová instrukce `INT 3`. Tato instrukce se nazývá **[softwarové přerušení](/notes/interrupt/)**. Původní instrukci, která na daném místě byla, si debugger uloží stranou.
    
    Schopnost dynamicky nastavovat, mazat nebo dočasně vypínat breakpointy během běhu programu funguje na stejném principu, jen s jedním krokem navíc.
    
    Mechanismus je následující:
    
    1. **Program Běží pod Dohledem:** Váš program normálně vykonává svůj kód, ale debugger jako nadřazený proces ho neustále sleduje.
    2. **Programátor Vydá Pokyn:** V okně vašeho IDE kliknete na nový řádek a tím dáte debuggeru pokyn: "Chci nastavit nový breakpoint právě zde."
    3. **Debugger Dočasně Pozastaví Program:** Toto je ten klíčový krok navíc. Debugger prostřednictvím volání operačního systému okamžitě **pozastaví vykonávání všech vláken** laděného programu. Program je v tu chvíli "zmrazený" – nevykonává žádné další instrukce.
    4. **Modifikace Paměti (stejný princip jako dříve):** Nyní, když je program bezpečně pozastaven, debugger provede přesně to, co jsme popsali dříve.
