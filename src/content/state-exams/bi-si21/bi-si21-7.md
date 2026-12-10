---
lang: cs
okruh: BI-SI.21
predmet: BI-IDO.21
autor:
- Matěj Schrodl
reviewer:
priorita: 2
naucenost: 70
title: "BI-SI.21-7"
---
# BI-SI.21-7

> Kontinuální integrace, nástroje pro sestavení aplikace, definice pipeline, release management, sémantické verzování, nasazení aplikace, správa prostředí, přínosy kontejnerizace a používané nástroje.

## Kontinuální integrace, sestavení, nasazení a správa verzí

Tato oblast se zabývá automatizací vývoje, testováním a nasazováním aplikací, s cílem zvýšit kvalitu, rychlost a spolehlivost dodávání softwaru.

## **Kontinuální integrace (CI)**

**Kontinuální integrace (Continuous Integration)** je proces, kdy vývojáři pravidelně (např. několikrát denně) integrují svůj kód do hlavní větve (např. `main`/`master`).

### Cíle

- Automaticky **sestavit (buildnout)** aplikaci
- Spustit **testy** (unit/integration)
- **Detekovat chyby včas** (např. konflikty nebo nefunkční build)

### Nástroje CI:

- **GitHub Actions**
- **GitLab CI**
- **Jenkins**
- **CircleCI**
- **Azure DevOps Pipelines**

## Nástroje pro sestavení aplikace (build tools)

Build tool je nástroj, který **automatizuje kompilaci, závislosti, balení a další kroky před nasazením**.

| Platforma | Nástroj | Popis |
| --- | --- | --- |
| Java | Maven, Gradle | Řízení závislostí, build, testy |
| JS/TS | Webpack, npm, yarn | Bundling, skriptování |
| Python | setuptools, pip, poetry | Instalace a balení knihoven |
| .NET | MSBuild, dotnet CLI | Kompilace a deployment |

## Pipeline (CI/CD pipeline)

**Pipeline** je **automatizovaný sled kroků**, které vedou od kódu k nasazené aplikaci.

### Typická struktura pipeline

1. **Build** – kompilace, kontrola závislostí
2. **Test** – spuštění automatických testů
3. **Lint / analýza** – statická analýza, kontrola stylu
4. **Package** – vytvoření artefaktu (např. .jar, .zip, image)
5. **Deploy** – nasazení na test/stage/prod

## Release management (správa verzí a vydávání)

### Stará se o

- Plánování, testování a řízení vydání nové verze softwaru
- Koordinaci mezi vývojem, testy a provozem
- Vedení **release notes**, správa changelogů

### Využívané nástroje

- **Tagy v Gitu**
- **Release branches** (`release/x.y.z`)
- **Automatizované release pipeliny**

## Sémantické verzování (Semantic Versioning)

Standard pro značení verzí: `MAJOR.MINOR.PATCH`

Např.: `2.3.1`

| Část | Kdy se mění |
| --- | --- |
| **MAJOR** | Zpětně nekompatibilní změna |
| **MINOR** | Nová funkce, ale zpětně kompatibilní |
| **PATCH** | Oprava chyby (bugfix) |

## Nasazení aplikace (deployment)

Proces **doručení sestavené aplikace do cílového prostředí**, např. na server, do cloudu nebo do kontejneru.

### Typy nasazení

- **Manual deployment** – ruční (rizikové, pomalé)
- **Automatizované** – pomocí CI/CD pipeline
- **Rolling update** – postupné nahrazování instancí
- **Blue-Green deployment** – paralelní prostředí (přepnutí provozu)
- **Canary release** – nasazení pro část uživatelů

## Správa prostředí

Prostředí pomáhá udržovat odděleně verze aplikace, určené k různým účelům.

| Prostředí | Účel |
| --- | --- |
| **Development** | Pracovní vývojové prostředí |
| **Test/Stage** | Testování, validace |
| **Production** | Živé prostředí pro uživatele |

## Přínosy kontejnerizace a nástroje

### Kontejnerizace

Balení aplikace a jejích závislostí do přenositelného a izolovaného prostředí (kontejneru), které běží stejným způsobem kdekoli.

### Výhody

- **Konzistentní prostředí** napříč vývojem, testem a produkcí
- **Snadné nasazení a škálování**
- **Izolace** mezi aplikacemi
- **Rychlejší starty než [VM](/notes/virtualizace/)**

### Nástroje

| Nástroj | Účel |
| --- | --- |
| **Docker** | Vytváření a spouštění kontejnerů |
| **Docker Compose** | Správa vícekontejnerových aplikací |
| **Kubernetes** | Orchestrace a správa kontejnerů |
| **Helm** | Balíčkování aplikací pro Kubernetes |
| **Podman** | Alternativa k Dockeru (bez daemonu) |
