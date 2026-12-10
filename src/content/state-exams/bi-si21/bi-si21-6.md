---
lang: cs
okruh: BI-SI.21
predmet: BI-IDO.21
autor:
- Matěj Schrodl
reviewer:
priorita: 2
naucenost: 80
title: "BI-SI.21-6"
---
# BI-SI.21-6

> Zajištění kvality software: Typologie testů, black vs. white box, automatizace testů, statická analýza kódu, code review, zranitelnosti aplikací.

## Typologie testů

| Typ testu | Popis |
| --- | --- |
| **Jednotkové (unit)** | Testují jednotlivé funkce, metody, třídy izolovaně. |
| **Integrační** | Testují komunikaci mezi moduly nebo komponentami. |
| **Systémové** | Testují celý systém jako celek vůči specifikaci. |
| **Akceptační (UAT)** | Testy prováděné koncovými uživateli – ověřují, zda je software použitelný a správný. |
| **Regresní** | Ověřují, že nové změny nerozbily stávající funkcionalitu. |
| **Výkonové (load/stress)** | Testování zátěže a chování systému při velké zátěži. |
| **Bezpečnostní** | Testování zabezpečení aplikace vůči útokům. |
| **Smoke testy** | Rychlé základní ověření, že aplikace „funguje natolik, že má smysl testovat dál“. |

## Black box vs. White box testování

| Typ testování | Popis | Přístup |
| --- | --- | --- |
| **Black box** | Testování podle specifikace – **bez znalosti vnitřní struktury** kódu | Testují se vstupy a výstupy |
| **White box** | Testování **se znalostí vnitřní logiky a kódu** | Kontrola větvení, cyklů, cest v kódu |
| **Gray box** | Kombinace – částečná znalost implementace | Např. integrace mezi moduly |

## Automatizace testů

### **Účel automatizace**

- **rychlému spouštění testů** (např. při každém commitu),
- **opakovatelnému testování**, bez zásahu člověka,
- **regresním testům**, které se spouští často.

### Nástroje

- **JUnit, NUnit, PyTest** – jednotkové testy
- **Selenium, Cypress** – testování UI
- **Postman, REST-assured** – testování API
- **CI nástroje** – GitHub Actions, Jenkins, GitLab CI

## Statická analýza kódu

Statická analýza znamená **kontrolu kódu bez jeho spuštění**.

### Zjišťuje

- potenciální chyby (např. nedefinované proměnné),
- porušení stylu a konvencí,
- bezpečnostní slabiny.

## **Code review**

Manuální kontrola zdrojového kódu jiným vývojářem před začleněním do hlavní větve.

### Cíle

- najít chyby, zlepšit kvalitu kódu,
- sdílení znalostí mezi členy týmu,
- udržení konzistence stylu a architektury.

### Formy

- **Peer review (kolega kontroluje kód)**
- **Pull request review** – v Gitu

## **Zranitelnosti aplikací**

Zranitelnosti jsou chyby v návrhu nebo implementaci, které mohou být **zneužity útočníkem**.

| Typ zranitelnosti | Popis |
| --- | --- |
| **SQL injection** | Vkládání škodlivých SQL dotazů |
| **XSS (Cross-site scripting)** | Vkládání škodlivého skriptu do stránky |
| **CSRF** | Zneužití autentizace uživatele pro škodlivé akce |
| **Broken authentication** | Slabé hesla, špatné session řízení |
| **Insecure Direct Object References (IDOR)** | Přístup k cizím datům změnou ID |
