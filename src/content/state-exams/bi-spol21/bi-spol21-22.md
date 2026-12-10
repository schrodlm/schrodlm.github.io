---
lang: cs
okruh: BI-SPOL.21
predmet: BI-PA2.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 3
title: "BI-SPOL.21-22"
---
# BI-SPOL.21-22

> Objektově orientovaného programování v C++, zapouzdření, dědičnost, atributy a metody, statické atributy a metody, virtuální metody, polymorfismus, abstraktní třídy, výjimky, šablony, přetěžování operátorů, mělká a hluboká kopie.

## Objektově orientované programování v C++

### Třídy

C++ podporuje OOP skrze třídy (`class`) resp. struktury (`struct`). Rozdíl mezi nimi pouze v implicitní viditelnosti viz zapouzdření.

Programátor pomocí tříd vytváří nové datové typy.

Třídy mají typicky konstruktor, kterými může programátor vytvářet instance objektů daného typu.

**Objekt**

Konkrétní instance třídy vytvářená za běhu programu.

### RAII

Resource acquisition is initialization

Svázání životního cyklu zdroje s životním cyklem objektu. Zdroj je alokován v konstruktoru a uvolněn v destruktoru.

- Zdroje v RAII
    - Dynamicky alokovaná paměť.
    - Otevřené soubory
    - Síťová spojení
    - [Synchronizační primitiva](/notes/synchronizacni-primitiva/)

**Princip**

Objekt vlastní zdroj, který spravuje. Je na první pohled zřejmé, kdo je zodpovědný za uvolnění zdroje.

- **Získání zdroje v konstruktoru**
- **Uvolnění zdroje v destruktoru**
    - Jakmile objekt vyjde mimo svůj obor platnosti, nebo je explicitně smazán (`delete`), automaticky se volá jeho destruktor a uvolní zdroj.

## Zapouzdření

Spojení dat a metod do jedné logické jednoty - třídy.

Princip skrývání dat - omezení viditelnosti metod mimo implementaci.

Většinou implementováno pomocí specifikátorů přístupu

**Modifikátory přístupu**

`class` má implicitně `private` přístup, `struct` má implicitně public přístup.

**`public`**

Veřejné atributy a metody. 

Veřejné API třídy. 

**`private`**

Přístupné pouze z členských metod a `friend` funkcí/tříd.

**Co je `friend` funkce?**

Třída může deklarovat externí funkci (nebo celou třídu) jako “friend” uvnitř své vlastní definice. Tímto třída explicitně uděluje externí funkci nebo třídě přístup ke svému `private` API.

> [!warning]
>
> Měly by být používány zřídka a jen v odůvodněných případech (např. přetěžování operátorů << a >>).

```cpp
class MojeTrida {
private:
    int soukromyClen;

public:
    MojeTrida(int val) : soukromyClen(val) {}

    // Deklarace friend funkce
    friend void zobrazSoukromyClen(const MojeTrida& obj);
};

// Definice friend funkce (mimo třídu)
void zobrazSoukromyClen(const MojeTrida& obj) {
    // Friend funkce má přístup k soukromému členu 'soukromyClen'
    std::cout << "Soukromy clen: " << obj.soukromyClen << std::endl;
}
```

**`protected`**

Metody a atributy přístupné uvnitř třídy a jejich podtříd. (+ friend funkce/třídy)

## Dědičnost

Mechanismus pro znovupoužití existujícího kódu a vytváření hierarchie tříd

Potomek třídy dědí všechny public a protected metody a atributy předka.

Vyjadřuje vztah “**is-a**” kde je odvozená třída specializací základní třídy, ze které dědí.

- Účel
    - Hierarchie tříd - modelování vztahů mezi obecnými a specializovanými koncepty
    - Znovupoužitelnost
    - Polymorfismus
    - Rozšířitelnost

**Volání konstruktorů, destruktorů a `operator=`**

Samotné konstruktory a destruktory se nedědí. (ani `operator=`)

Při vytváření objektu odvozené třídy se nejprve volá konstruktor základní třídy a poté konstruktor odvozené třídy.

Destruktory jsou v opačném pořadí. Nejprve odvozená třída a poté destruktor základní třídy. Pro korektní volání u polymorfních tříd je důležitý virtuální destruktor v základní třídě.

Pokud není`operator=` definován, kompilátor generuje implicitní, který provede přiřazení po členech a zavolá operátor přiřazení základní třídy pro část objektu patřící základní třídě.

## Atributy a metody

### Atributy

- proměnné deklarované uvnitř třídy
- uchovávají stav instance

### Metody

funkce deklarované uvnitř třídy manipulující se stavem objektu

definují chování objektu

### `const`

U atributů tím programátor deklaruje, že není možné je modifikovat. 

U metod, že nedochází k modifikaci stavu objektu.

### `this`

Ve metodách třídy lze manipulovat se stavem objektu pomocí speciální pointer proměnné`this`, ukazující na aktuální instanci objektu.

### `static`

**U atributů existuje pouze jedna kopie sdílená mezi všemi instancemi objektu.**

ISO C++ zakazuje inicializaci statického atributu uvnitř definice třídy, jestliže nejsou `const` nebo `constexpr`. 

Statické metody lze volat bez instance třídy. Ukazatel `this` v těle není přístupný.

### `virtual`

Členská funkce deklarovaná v základní třídě, která může být předefinovaná v odvozených třídách (`override`).

**Umožňuje dynamický polymorfismus (run-time binding).**

Konkrétní volaná verze metody se určuje za běhu podle skutečného typu objektu na který ukazuje ukazatel/reference základní třídy.

Umožňuje specifickou implementaci třídy definovanou v podtřídě.

**Mechanismus *vtable* a *vptr***

Každá třída s virtuálními funkcemi má virtuální tabulku (vtable), což je pole ukazatelů na konkrétní implementace virtuálních metod.

Každý objekt třídy má interní (skrytý) ukazatel na virtuální tabulku (vptr), který ukazuje na vtable své třídy.

Nutné pro kombinaci polymorfismu, dynamické alokace/dealokace paměti a s tím souvisejících virtuálních destruktorů.

Jestliže je virtuální metoda i abstraktní (`=0`) nazýváme ji čistě virtuální.

## Polymorfismus

Schopnost objektů různých tříd volat stejné rozhraní s různou implementací.

Realizovaný pomocí virtuálních metod v hierarchii dědičnosti. Pracujeme s ukazateli/referencemi na základní třídu.

```cpp
class CElem {
public:
	virtual void print() const = 0; 
};

CInt : public CElem {
public:
	void print() const override { std::cout << "int:" << m_Val; }
};

CChar : public CElem {
public:
	void print() const override { std::cout "char:" << m_Val; }
};

// ...

CElem* elem = stack.pop();
elem->print(std::cout); // Polymorfní volání CElem::print podle typu
```

## Abstraktní třídy

Třída, které nelze vytvářet instance. Slouží jako obecné rozhraní pro odvozené třídy.

Třídu nazýváme abstraktní, jestliže obsahuje alespoň jednu čistě virtuální funkci (`virtual void foo ()=0`)

Lze deklarovat pomocí ukazatele/reference

Základní abstraktní třídy by měli mít virtuální destruktor.

## Výjimky

Výjimky jsou mechanismus pro ošetřování chyb a výjimečných situací za běhu programu. Umožňují oddělit kód detekce chyby od kódu jejího ošetření. Při chybě se vyhodí výjimka a řízení se přenese na nejbližší `catch` blok.

**Příklad syntaxe**

```cpp
try {
    // Kód, který může vyvolat výjimku
    if (delitel == 0) {
        throw std::runtime_error("Dělení nulou!"); // Vyhození výjimky
    }
    //...
} catch (const std::runtime_error& e) { // Chytání specifické výjimky
    std::cerr << "Chyba: " << e.what() << std::endl;
} catch (...) { // Chytání jakékoli jiné výjimky
    std::cerr << "Neznámá výjimka." << std::endl;
}
```

*Využíváno pro signalizaci chyb z hluboko vnořených volání. Umožňuje signalizaci chyb z hluboko vnořených volání.*

Od C++11 existuje `noexcept` specifier pro signalizaci, že funkce “nezamýšlí” volat výjimku. - kontrola za kompilace, že ji opravdu nevyvolá však neexistuje. (stranka na cppreference k tomu je hrozne matouci, nedoporucuju cist jestlize mate *normalni* hygienicke navyky)

Některé jazyky (Java) využívají koncept *checked* exceptions - výjimky jejichž volání vždy musí být buď ošetřeno anebo propagováno dál. Zároveň však obsahují i výjimky, které nejsou kontrolovány za kompilace - typicky `NullPointerException`.

**Souvislost s RAII**

Jestliže je výjimka neošetřena (propagována dál), jsou volány destruktory všech proměnných, které byly inicializovány v dané funkci. Jestliže ve funkci není využíván návrhový princip RAII, například dynamicky alokovaná paměť přímo do raw-pointeru, **vzniká memory leak**, protože destruktor raw-pointeru nedealokuje paměť. V případě využití smart-pointerů typu např. [`shared_ptr`](https://en.cppreference.com/w/cpp/memory/shared_ptr.html) a [`unique_ptr`](https://en.cppreference.com/w/cpp/memory/unique_ptr.html) tento problém nehrozí.

## Šablony

Umožňují psát obecný kód nezávislý na určitém typu.

Definice šablony negeneruje kód, ten se generuje až při použití s konkrétními parametry.

```cpp
template <typename T> // T je typový parametr
T max(const T& a, const T& b) {
    return (a < b)? b : a; // Vyžaduje operator< pro typ T
}

max(1, 15); // T se odvodí jako int
max<double>(1.0, 5); // Explicitní specifikace
```

Od C++20 lze použít 

- zkrácenou syntax`auto plus(const auto& a, const auto& b) { return a + b; }`
- netypové parametry `template <typename T, int X> T constant() { return X; }`

**Specializace šablon a `constexpr`**

Dovoluje změnit implementaci šablony pro konkrétní parametry.

Dovoleny pro:

- třídy a proměnné (částečné i úplné) a
- funkce (jen úplné)

Typicky [specializace](/notes/c-template-specialization/) `std::vector<bool>`, která hodnoty ukládá efektivněji než v klasickém poli.

```cpp
// šablona proměnné IsInt, která je true, pokud je
// typový parametr int
template < typename > constexpr bool IsInt = false;
template <> constexpr bool IsInt<int> = true;
```

**Co je `constexpr`?**

Featura pro C++11 a novější (pravidla použití se s novějšími verzemi C++ mění)

blok, který je možné vyhodnotit už při překladu a jeho výsledek lze použít na místech, kde je potřeba compile-time konstanta:

```cpp
constexpr unsigned factorial(unsigned n) {
	return n > 1 ? n * factorial(n - 1) : 1;
}
// size computed at compile-time
char array[factorial(5)];
```

Lze využít pro podmíněné přeložení u šablon:

```cpp
template < int p >
int int_pow(int x) {
	if constexpr(p <= 0) return 1;
	else return x * int_pow<p - 1>(x);
}
```

## Přetěžování operátorů

Umožňuje definovat vlastní chování pro existující C++ operátory pro uživatelsky definované typy.

Nelze vytvářet nové operátory, měnit aritu, prioritu, asociativitu. Pouze přetěžovat jejich definici.

Cílem je intuitivnější kód (např. c=a+b místo c=a.add(b)). 

Přetížený operátor je funkce se speciálním názvem `operator<symbol(s)>`.

Unární operátory mají pouze implicitní parametr `this`

```cpp
class Komplex { 
	double re, im; 
public:
 Komplex operator+(const Komplex& o) const; 
};
// ...
Komplex c = a + b; // překládá se jako c = a.operator+(b);
```

Nelze přetížit `.` `.*` `::` `sizeof` `typeid` `?:`.

## Mělká a hluboká kopie

Mělká kopie kopíruje hodnoty členů. Pokud je člen ukazatel, kopíruje se adresa, nikoli data. Výchozí chování pro copy-construktor a `operator=` generovaný kompilátorem.

Hluboká kopie kopíruje hodnoty členů. Pro ukazatele se alokuje nová paměť a kopírují se i data, na která ukazovaly.

**Rule of three**

V případě, že je nutné některý z následujících, doporučuje se implementovat všechny tři:

- destruktor,
- copy konstruktor,
- copy assignment operator

**Proč?**

Jestliže implementujeme pouze destruktor protože třída používá dynamicky alokovanou paměť, tak kompilátorem vytvořený copy konstruktor vytvoří mělkou kopii a zkopírovaný objekt se bude snažit uvolnit paměť, která už byla uvolněna.

Jestliže implementujeme pouze copy konstruktor, je vhodné implementovat copy assignment operator pro konzistenci např. pomocí copy and swap.

viz [cpp reference](https://en.cppreference.com/w/cpp/language/rule_of_three.html):

```cpp
class rule_of_three
{
    char* cstring; // raw pointer used as a handle to a
                   // dynamically-allocated memory block
 
public:
    explicit rule_of_three(const char* s = "") : cstring(nullptr)
    {   
        if (s)
        {   
            cstring = new char[std::strlen(s) + 1]; // allocate
            std::strcpy(cstring, s); // populate
        }
    }
 
    ~rule_of_three() // I. destructor
    {
        delete[] cstring; // deallocate
    }
 
    rule_of_three(const rule_of_three& other) // II. copy constructor
        : rule_of_three(other.cstring) {}
 
    rule_of_three& operator=(const rule_of_three& other) // III. copy assignment
    {
        // implemented through copy-and-swap for brevity
        // note that this prevents potential storage reuse
        rule_of_three temp(other);
        std::swap(cstring, temp.cstring);
        return *this;
    }
 
    const char* c_str() const // accessor
    {
        return cstring;
    }
};
```

**Copy and swap**

Elegantní implementace `operator=`, kdy předáme parametr hodnotou (kopií pomocí copy-constructoru) a prohodíme jejich obsah. Spoléháme na korektní implementaci copy-constructoru.

```cpp
class Array {...
public:
	Array(const Array& o); // copy-constructor
  Array& operator=(Array o) { // !Předání pravé strany hodnotou!
      // dealokace vlastních zdrojů
      swap(*this, o);
      return *this;
  }
  friend void swap(Array& a, Array& b); // Musí být friend pro přístup k private členům
};
void swap(Array& a, Array& b) { /* prohodí a.size_, a.cap_, a.data_ s b.* */ } [1]
```

- **Move semantics**

    **Kontext**

    
    Každý výraz má value category. Základní jsou *lvalue* a *rvalue*
    
    **lvalue (Locator value)**

    
    lvalue představuje výraz, který odkazuje na objekt s trvalou identitou a paměťovým umístěním. Přetrvává i po vyhodnocení výrazu.
    
    Lze si to představit tak, že lvalue má adresu v paměti, kterou lze získat pomocí operátoru `&`.
    
    - `int x; x = 5;` kde `x` je lvalue
    - `int& ref = x; ref = 10;` kde `ref` je lvalue
    - `int* ptr = &x; *ptr = 20;` kde `ptr*` je lvalue
    - [`obj.data](http://obj.data) = 100;` kde `obj.data` je lvalue
    - `int& getValue() { static int val = 0; return val; } getValue() = 5;` kde `getValue()` je lvalue. (🤮🤮)

    **rvalue (Right value/Read value)**

    
    rvalue představuje výraz, který je dočasný a jeho životnost končí po vyhodnocení výrazu.
    
    rvalue typicky nemá trvalou adresu v paměti. (i když pro ně kompilátor po dobu vyhodnocení paměť alokuje)
    
    - `42`, `3.14`, `“hello”,` `true` - literály.
    - `int getNum() { return 5; } int = getNum()`, kde `getNum()` je rvalue
    - `int z = x + y;`, kde výraz `x + y` je rvalue (a `z` je lvalue)
    - `auto trida = MojeTrida();`, kde `MojeTrida()` je rvalue

    **rvalue reference (`Typ&&`)**

    
    rvalue reference umožňuje dočasnou identifikaci dočasných objektů, se kterými pracuje speciálním způsobem
    
    rvalue reference může být vázána pouze na rvalue
    
    ```cpp
    int&& rr_val = 42; // OK, 42 je rvalue
    int&& rr_func_ret = getNum(); // OK, getNum() vrací rvalue
    // int&& rr_x = x; // CHYBA: x je lvalue
    ```
    
    **lvalue reference (`Typ&`)**

    
    Běžná (lvalue) reference (např. `int&`) se nemůže vázat na rvalue (pokud není `const int&`, která se může vázat na lvalue i rvalue). 
    

    Při přetěžování kde je `const Typ&` a `Typ&&` má přednost rvalue reference `Typ&&`.
    
    > [!note]
    >
    > Fun důsledek: Když deklarujete proměnnou jako rvalue referenci, tato **pojmenovaná rvalue reference je sama o sobě lvalue**.
    

    Pro optimalizaci kopírování, kdy zdrojový objekt už nebude potřeba (dočasné objekty).
    
    Místo kopírování se zdroje přesunou (ukradnou).
    
    *rvalue* reference (`&&`) označuje objekty, jejichž obsah lze přesunout
    
    **`std::move()`: přetypuje *lvalue* na *rvalue* referenci, čímž označí objekt jako přesunutelný.**

    
    Jakmile je objekt označen jako přesunutelný, následný přístup je označován jako undefined behaviour a kompilátor může dělat cokoliv (ale pravděpodobně dojde k segfaultu).
    
    **Přesunový konstruktor `NazevTridy(NazevTridy &&other) noexcept;`**

    
    Převezme zdroje z rvalue reference `other`.
    
    `other` zanechá v platném, ale vyprázdněném stavu.
    
    **Přesunový operátor přiřazení `NazevTridy& operator=(NazevTridy&& other) noexcept;`**

    
    Uvolní vlastní zdroje, převezme zdroje z other, other vyprázdní.
    
    **Pravidlo pěti**

    
    Jestliže třída definuje některou z pěti (destruktor, kop. konstruktor/operátor=, přesunový konstruktor/operátor=), měla by zvážit definici všech pěti (nebo explicitně `=delete`/`=default`).
    
**Pravidlo nuly**

Třídy by buď neměly spravovat zdroje přímo (nepotřebují žádnou z pěti funkcí zmíněných v pravidle pěti), NEBO by se měly zabývat výhradně správou zdrojů a pak dodržovat pravidlo pěti.

Klíčem je delegovat správu zdrojů na RAII třídách. U dynamicky alokované paměti například pomocí `std::shared_ptr` a `std::unique_ptr`.

**Copy on write**

Optimalizační technika. Mělká kopie při kopírování, hluboká kopie až při potřebě modifikace.
