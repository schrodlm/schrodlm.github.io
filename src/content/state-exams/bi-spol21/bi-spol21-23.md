---
lang: cs
okruh: BI-SPOL.21
predmet: BI-PA2.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 3
title: "BI-SPOL.21-23"
---
# BI-SPOL.21-23

> Abstraktní datový typ, jeho specifikace a implementace. Zásobník, fronta, pole, seznam, tabulka, množina. Implementace pomocí spojových struktur, stromů a pole.

## Abstraktní datový typ (ADT)

Matematický model pro datové typy, který definuje *operace,* **ne**definuje *implementaci*.

Popisuje vstupy a výstupy operací.

Následná implementace má na starosti volbu reprezentace dat a algoritmů, kterým dosáhnout požadovaných vlastností definovaných v ADT.

**V C++**

Můžeme metodu označit jako abstraktní přidáním `=0` místo jejího těla

Abstraktní třída je abstraktní jestliže alespoň jedna metoda je abstraktní

**Nelze je instancovat** - nebylo by možné volat jejich metody.

Pointery a reference mohou být deklarovány, protože musí odkazovat na instancovatelné objekty, které už obsahují implementaci děděných abstraktních metod.

- Význam a výhody
    - **Abstrakce** - umožňuje programátorům pracovat na konceptuální úrovni bez detailů ukládání a manipulací s daty. Snižuje kognitivní zátěž a zjednodušuje návrh
    - **Modularita** - rozklad problémů na menší nezávisle vyvíjené a testovatelné moduly
    - **Zapouzdření** a **Skrytí informací** - Implementační detaily jsou skryty před uživatelem, který pracuje pouze prostřednictvím veřejně definovaného rozhraní. Umožňuje měnit implementaci bez nutnosti měnit kód v případě zachování API.

## Zásobník (stack)

Datová struktura implementující LIFO (poslední přidaný jde první ven)

Obvykle implemenován spojovým seznamem

Operace:

- `push(data)` - vlož na vrchol
- `pop()` - odeber z vrcholu
- `top()` - nahlédni na vrchol
- `isEmpty(), isFull()` -  kontrola kapacity

## Fronta (queue)

Datová struktura implementující FIFO (první přidaný jde první ven).

Obvykle implementován spojovým seznamem.

Operace:

- `enqueue(data)` - zařaď na konec
- `deqeue()` - odeber ze začátku
- `front()` - náhled na začátek
- `isEmpty(), isFull()` - kontrola kapacity

## Pole (array)

Kolekce prvků stejného typu s fixní kapacitou umožňující adresování jednotlivých prvků pomocí indexu.

Operace:

- `get(index)` - získat hodnotu na indexu
- `set(index, data)` - nastavení hodnoty na indexu
- `size()` - velikost

## Seznam (vector)

Uspořádaná sekvence prvků s definovaným adresováním podobně jako pole. Tentokrát však může být [velikost dynamická](/notes/dynamic-array/)

Operace:

- `add(index, data)`
- `add(data)` - přidej na konec
- `remove(index)`
- `remove(data)` - najdi a odstraň
- `get(index)`
- `set(index, data)`
- `size()`
- `isEmpty()`
- `contains(data)`

## Tabulka (map)

Kolekce párů (klíč-hodnota)

Klíče jsou unikátní a umožňují vyhledávání hodnoty podle klíče

Obvykle implementováno pomocí HashTable nebo vyvažovaného BVS

Operace:

- `put(key, value)` - vlož/aktualizuj
- `get(key)` - najdi
- `remove(key)`
- `containsKey(key)`
- `size()`

## Množina (set)

Neuspořádaná kolekce unikátních prvků

Obvykle implementováno pomocí HashTable nebo vyvažovaného BVS

Operace:

- `add(item)` - Přidá prvek do množiny, pokud tam již není.
- `remove(item)` - Odebere prvek z množiny, pokud tam je.
- `contains(item)` (nebo `find(item)`) - Vrátí `true`, pokud množina obsahuje daný prvek, jinak `false`.
- `size()` - Vrátí počet prvků v množině.
- `isEmpty()` - Zjistí, zda je množina prázdná.

Standardní “operátory” mezi dvěma množinami:

- `union(set2)` - Sjednocení dvou množin.
- `intersection(set2)` - Průnik dvou množin.
- `difference(set2)` - Rozdíl dvou množin.
