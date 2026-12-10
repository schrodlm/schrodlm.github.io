---
lang: cs
okruh: BI-SI.21
predmet: BI-IDO.21
autor:
- Matěj Schrodl
reviewer:
priorita: 2
naucenost: 80
title: "BI-SI.21-5"
---
# BI-SI.21-5

> Nástroje pro podporu tvorby softwarových produktů: Sledování chyb a správa úkolů (používané nástroje, typický životní cyklus úkolu/chyby), správa a sdílení zdrojových kódů (principy řešení spolupráce, hlavní přínosy, používané nástroje).

## Sledování chyb a správa úkolů

### **Používané nástroje (klíčové rozdíly)**

- **Jira:** Standard pro agilní vývoj softwaru (podporuje Scrum i Kanban). Je velmi mocná, konfigurovatelná a má skvělé reportovací schopnosti. Ideální pro komplexní projekty a větší týmy. Její síla je zároveň slabinou – může být složitá na nastavení.
- **Trello:** Vizuální a jednoduchý nástroj založený na principu Kanban nástěnky. Ideální pro menší týmy, osobní produktivitu nebo méně komplexní projekty, kde je klíčová jednoduchost a přehlednost.
- **GitHub/GitLab Issues:** Integrované přímo do platformy pro správu kódu. Hlavní výhodou je těsné propojení s kódem – úkol, diskuze, pull request a CI/CD pipeline jsou na jednom místě. Ideální pro týmy, které chtějí mít vše v jednom nástroji.

### Typický životní cyklus úkolu/chyby

Toto je klíčový koncept, který popisuje cestu úkolu od nahlášení po dokončení. Fáze se mohou lišit, ale typický cyklus vypadá takto:

1. **V analýze / Vybráno k vývoji (In Analysis / Selected for Development):** Úkol byl schválen, je analyzován a specifikován.
2. **V práci (In Progress):** Vývojář na úkolu aktivně pracuje (píše kód).
3. **V revizi (In Review / Code Review):** Kód je dokončen a čeká na kontrolu od jiného člena týmu. Toto je fáze spojená s *Pull Requestem*.
4. **K testování (Ready for QA):** Kód prošel revizí a je připraven pro testovací tým (Quality Assurance), aby ověřil jeho funkčnost.
5. **Hotovo (Done):** Úkol je plně implementován, otestován a schválen. Je připraven k nasazení do produkce.
6. **Uzavřeno (Closed):** Úkol byl nasazen do produkce a finálně uzavřen.

## Správa a sdílení zdrojových kódů

K efektivní práci na sdíleném kódu se využívá verzovací systém (GIT, SVN).

Spolupráce je možná díky těmto konceptům:

**Větvení nebo forking (Branching/Fork)**

Základní princip pro paralelní práci. Každá nová funkce, oprava nebo experiment se vyvíjí v samostatné, izolované **větvi** (branch). Tím je zajištěno, že hlavní větev (typicky `main` nebo `develop`) zůstává vždy stabilní a funkční.

**Pull Request (nebo Merge Request)**

Formální žádost o sloučení změn z vaší větve (např. `feature/novy-login`) do cílové větve (např. `main`). Pull Request není jen o sloučení kódu, jeho hlavní účel je **Code Review** (revize kódu). Ostatní členové týmu zde mohou:

- Prohlédnout si navrhované změny.
- Napsat komentáře a diskutovat o implementaci.
- Požadovat úpravy.
- Nakonec změny **schválit (Approve)**.

**Slučování (Merging)**

Poté, co je Pull Request schválen a projde automatickými testy (CI), jsou změny sloučeny do cílové větve. Tím se nová funkce stává oficiální součástí projektu.

### **Hlavní přínosy verzování**

- **Historie a auditovatelnost:** Možnost kdykoliv se vrátit k jakékoliv předchozí verzi kódu.
- **Paralelní vývoj a izolace změn:** Tým může bezpečně pracovat na desítkách úkolů současně díky větvím.
- **Jediný zdroj pravdy (Single Source of Truth):** Centrální repozitář na serveru slouží jako jediné oficiální místo pro kód

## Používané nástroje

**Technologie:** **Git** je globální standard pro verzování.

- **Platformy (Hosting):**
    - **GitHub:** Nejpopulárnější platforma, obrovská komunita, skvělé pro open-source i soukromé projekty.
    - **GitLab:** Konkurent GitHubu, který se profiluje jako kompletní **DevSecOps platforma**. Jeho hlavní výhodou je robustní, integrované CI/CD (Continuous Integration/Continuous Deployment) a bezpečnostní nástroje.
