---
lang: cs
okruh: BI-SI.21
predmet: BI-KOM.21
autor:
- Matěj Schrodl
reviewer:
priorita: 1
naucenost: 45
title: "BI-SI.21-8"
---
# BI-SI.21-8

> Konceptuální modelování, jeho význam, základní pojmy a způsoby modelování reálného světa. OntoUML a jeho konstrukty, transformace do objektového modelu.

## **Konceptuální modelování**

[Konceptuální modelování](/notes/conceptual-modelling/) je proces vytváření abstraktního modelu reálného světa pomocí entit, jejich vlastností a vztahů mezi nimi.

### Cíle

- **Pochopení a přesné zachycení domény**, na které bude založen informační systém
- Slouží jako základ pro návrh databáze, tříd v OOP nebo business logiky

### Význam

- Umožňuje komunikaci mezi vývojáři a zadavateli (nezávisle na technologiích)
- Pomáhá najít nekonzistence, nejasnosti a chyby v doméně
- Je základem pro transformaci do logického modelu (databáze, třídy atd.)

## Způsoby konceptuálního modelování

| Notace | Popis |
| --- | --- |
| **ER diagram (Entity-Relationship)** | Popisuje datovou strukturu (často v databázích) |
| **[UML](/notes/uml/) Class Diagram** | Používá se hlavně v OOP (třídy, dědičnost, asociace) |
| **[OntoUML](/notes/ontouml/)** | Rozšíření UML pro **sémanticky přesné modelování domény** |

## OntoUML

OntoUML je jazyk, který obohacuje UML o [formální sémantiku](/notes/semantics/) založenou [UFO](/notes/ufo/) (Unified Foundational Ontology)

> [!info]
>
> *[Ontologie](/notes/ontology/) - filosofická disciplína, která se zabývá jsoucnem, bytím jako takovým a základními pojmy těchto konceptů*.

### Klíčová terminologie

**Rozdělení typů podle principu identity**

**Sortál**: má nějaký princip identity (Osoba, jablko, student)

**Non-sortál**: nemá princip identity (Červená, pojistitelný majetek)

**Rozdělení podle schopnosti změny**

**[Rigidní](/notes/ontouml-rigidity/):** instance musí být v každém možném světě tímto typem (Pepa bude navždy člověk)

**Anti-rigidní:** instance nemusí být v každém světě tímto typem (Pepa nebude navždy student) 

### Klíčové třídní stereotypy (Class Stereotypes)

Stereotypy v OntoUML klasifikují povahu entit na základě filozofických principů, jako je identita, rigidita a existenční závislost.

| Stereotyp | Popis | Příklad |
| --- | --- | --- |
| `<<Kind>>` | Základní rigidní typ, který svým instancím poskytuje princip identity | Osoba, Organizace |
| `<<Subkind>>` | Rigidní specializace jiného typu, který poskytuje identitu. Instance nemůže přestat být tohoto typu. | Muž, Žena (jako podtypy `<<Kind>>` Osoba) |
| `<<Role>>` | Anti-rigidní specializace. | Student, Zaměstnanec (role `<<Kind>>` Osoba) |
| `<<Phase>>` | Anti-rigidní specializace. Entita prochází fázi na základě změny instrinsických (vnitřních) vlastností | Dítě, Dospělý (fáze `<<Kind>>` Osoba) |
| `<<Category>>` | Rigidní typ, který sdružuje entity s různými principy identity. | Zákazník (může být `<<Kind>>` Osoba i `<<Kind>>` Organizace) |
| `<<Mixin>>` | Semi-rigidní non-sortál, který sdružuje vlastnosti, různých druhů | Pojistitelný majetek (může se jím stát automobil, dům i osoba) |
| `<<Relator>>` | Anti-rigidní sortál, který je “pečetidlem” pro materiální relace | Pracovní smlouva (pečetí vztah mezi Osobou a Organizací) |

### Asociace

Vztah mezi jednotlivými stereotypy. Může mít multiplicity 1:1, 1:N, M:N.

**Complete, disjoint**

### Relační stereotypy (Relation Stereotypes)

**`«Material»`**

Představuje vztah, který má v reálném světě vlastní strukturu a je zprostředkován tzv. relátorem (např. *Manželství*, *Pracovní úvazek*, *Zápis do kurzu*).

**`«Formal»`**

Reprezentuje čistě formální, odvoditelný vztah, typicky založený na porovnání hodnot atributů (např. vztah *starší než* mezi dvěma osobami je odvozen z jejich data narození).

### Vizualizace

![Image](/assets/img/statnice-bi-si-21-8-1.png)

## Transformace do objektového modelu

> [!info]
>
> Objektový model obsahuje méně konstruktů než OntoUML, OntoUML model tedy bude při transformaci *degenerovat*

Různé typy entit OntoUML («Kind», «Role», «Mixin», ...) se transformují na třídy.

**Transformace atributů**

Transformace atributů je 1:1 s tím, že:

- Typy můžeme namapovat již na konkrétní OO jazyk, nebo ponechat na konceptuální úrovni.
- Multiplicity atributů `0..1` vedou na instanční proměnné.
- Multiplicity atributů `0..*` vedou na typ kolekce.
- U multiplicit atributů `1..1` je nutno zajistit neprázdnou hodnotu instanční proměnné.
- U multiplicit atributů `1..*` je nutno zajistit neprázdnost kolekce.

Zajistit neprázdnost můžeme konstruktorem (hard metoda), nebo runtime checky (soft metoda).

**Asociace**

Asociace je vztah **obousměrný**, který má název a **multiplicity na obou stranách, tj. 4 charakteristiky**

> [!warning]
>
> Skládání/dědění je však vztah **jednosměrný**...

Mezi třídami $A$ a $B$ můžeme rozlišit 3 typy asociací:

- **1:1** – každá instance třídy $A$ má přiřazenu (maximálně) jednu instanci třídy $B$.
- **1:N** – instance třídy $A$ může mít přiřazeno i více instancí třídy $B$. Každá instance třídy $B$ má však přiřazenu max. jednu instanci třídy $A$.
- **M:N** – instance třídy $A$ může mít přiřazeno více instancí třídy $B$ a instance třídy $B$ může mít přiřazeno více instancí třídy $A$.

Transformace ale **není mechanická** – je třeba:

- skládání vs asociace
- Zachovat sémantiku (např. závislosti, rolové identity)
- Převést podmínky a kontexty (např. role závisí na vztahu)

**Non-disjoint u M:N asociací**

Metaatribut `disjoint` znamená, že instance třídy bude instancí nejvíce jedné z podtříd, toto je standardní chování objektového systému.

Ovšem v případě, že metaatribut `disjoint` není přítomen (je *non-disjoint*), potřebujeme zavést instanci, jež je instancí vícero tříd.

![Image](/assets/img/statnice-bi-si-21-8-2.png)

Instance mohou být libovolnou kombinací `Being`, `Human` a `Animal`

Řešení pomocí dědění + skládání

![Image](/assets/img/statnice-bi-si-21-8-3.png)

Reálně mi přijde, že neexistuje optimální řešení.

<u>**Příklad**</u>

Mějme takovouto asociaci mezi dvěma stereotypy:

![Image](/assets/img/statnice-bi-si-21-8-4.png)

Volba implementace závisí na budoucím použití:

- Databáze osob, u nichž nás zajímají pasy: `Person` → `Passport`
- Databáze pasů, k nimž nás zajímají osoby: `Person` ← `Passport`
