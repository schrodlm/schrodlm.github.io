---
lang: cs
okruh: BI-SI.21
predmet: BI-KOM.21
autor:
- Matěj Schrodl
reviewer:
priorita: 1
naucenost: 60
title: "BI-SI.21-9"
---
# BI-SI.21-9

> Specifikace omezení v modelech, jazyk OCL.

## Omezení v modelech

Při modelování systému (např. pomocí [UML](/notes/uml/), ER nebo [OntoUML](/notes/ontouml/)) často nestačí pouze definovat **strukturu** (třídy, atributy, vztahy). Potřebujeme také **zpřesnit pravidla chování** a platnosti dat v modelu.

Tato pravidla se nazývají **omezení,** neboli **constraints**.

### Cíle

Zajistit, aby model:

- odpovídal doméně
- nebyl nekonzistentní
- umožnil přesnější validaci a generování kódu

## Typy omezení v modelování

| Typ omezení | Popis | Příklad |
| --- | --- | --- |
| **Strukturální** | Omezují atributy, multiplicitu, typy, vyjádřeno přímo v UML | „Každý student má nejvýše jednu kartu“ |
| **Derivační** | Vyjadřují vypočítané vlastnosti | „Celková cena objednávky = součet položek“ |
| **Podmínkové (invarianty)** | Určují pravidla, která musí vždy platit | „Datum narození musí být v minulosti“ |
| **[Pre/post-podmínky](/notes/logical-contracts/)** | Omezují vstupy/výstupy operací | „Nelze smazat zákazníka s aktivními objednávkami“ |

## Jazyk OCL (Object Constraint Language)

**OCL (Object Constraint Language)** je formální jazyk používaný ke **specifikaci omezení** v UML, OntoUML a jiných modelovacích jazycích

- **Deklarativní jazyk bez vedlejších efektů**
- Používá se vedle UML diagramů – doplňuje **[sémantiku](/notes/semantics/)**
- Vhodný pro **invarianty, výrazy, podmínky metod, derivace**

### Syntaxe OCL

OCL výrazy se zapisují v kontextu nějakého modelového prvku

**Invariant**

“Každý student musí mít datum narození v minulosti”

```
context Student
inv: self.datumNarozeni < today()
```

**Derivovaná vlastnost**

“Celková cena objednávky je součet cen všech položek.”

```
context Objednavka
derive: self.polozky->collect(cena)->sum()
```

**Pre-condition a Post-condition**

“Nelze vybrat víc, než je na účtu, a zůstatek se sníží.”

```
context BankovniUcet::vyber(castka: Real)
pre: castka > 0 and castka <= self.zustatek
post: self.zustatek = self.zustatek@pre - castka
```
