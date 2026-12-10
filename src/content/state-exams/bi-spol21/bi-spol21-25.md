---
lang: cs
okruh: BI-SPOL.21
predmet: BI-PSI.21
autor:
- Matěj Schrodl
reviewer:
- Štěpán Beran
priorita: 2
title: "BI-SPOL.21-25"
---
# BI-SPOL.21-25

> Transportní vrstva, protokol TCP, spolehlivost doručení paketů, zahlcení, srovnání s protokolem UDP. Překlad síťových adres (NAT) na síťové a transportní vrstvě. Systém doménových jmen (DNS).

## Transportní vrstva

Transportní vrstva (4. vrstva modelu ISO/OSI) zajišťuje **spolehlivý přenos dat mezi koncovými zařízeními** v síti.

- zajišťuje, aby se data doručila **správnému procesu (aplikaci)** na cílovém zařízení pomocí **portů** (např. port 80 pro HTTP)

> [!info]
>
> Rozšiřuje službu doručování mezi hostiteli (IP) na službu doručování mezi procesy, což umožňuje datům dorazit ke správné aplikaci (např. webovému prohlížeči) na daném počítači

### Hlavní úkoly

1. **rozdělit data na segmenty**
2. řídit **tok dat**, **detekovat chyby**
3. v případě potřeby **opakovat přenos**

### Využívané protokoly

Používá dva hlavní protokoly:

- **TCP (Transmission Control Protocol)** – zajišťuje spolehlivý, spojovaný přenos (např. pro web, e-mail).
- **UDP (User Datagram Protocol)** – poskytuje rychlý, nespojovaný přenos bez záruky doručení (např. pro video, hry).

### ISO/OSI Model

![Image](/assets/img/statnice-bi-spol-21-25-1.png)

## Protokol TCP **(Transmission Control Protocol)**

TCP je základní protokol pro **spolehlivé, uspořádané a chybově kontrolované doručování dat** mezi aplikacemi. 

Používá se u aplikací, kde je důležitá integrita dat  (např. web, e-mail, přenos souborů).

### Orientace na spojení

 Je to **protokol orientovaný na spojení**, což znamená, že před přenosem dat navazuje a udržuje logické spojení.

- **Třífázový handshake (navázání)**
    1. **SYN:** Klient odešle SYN paket serveru s počátečním sekvenčním číslem (ISN).
    2. **SYN-ACK:** Server odpoví SYN-ACK paketem, potvrzuje SYN klienta a odesílá své vlastní ISN.
    3. **ACK:** Klient odešle závěrečný ACK paket, potvrzuje SYN-ACK serveru. Spojení je navázáno obousměrně.
- **Čtyřfázový handshake (ukončení)**
    1. **FIN:** Jedna strana (např. klient) odešle FIN paket, signalizuje záměr uzavřít svou stranu spojení.
    2. **ACK:** Druhá strana (server) odpoví ACK, potvrzuje příjem FIN.
    3. **FIN:** Server odešle svůj vlastní FIN, indikuje, že také chce uzavřít svou stranu spojení.
    4. **ACK:** Původní odesílatel (klient) odpoví závěrečným ACK. Spojení je plně uzavřeno.4 Asymetrie v ukončení (čtyřfázový handshake) odráží plně duplexní povahu TCP, kde každá strana nezávisle signalizuje dokončení odesílání dat.

### Proces

Rozděluje data na segmenty, které jsou adresovány, odeslány a sledovány pro správné opětovné sestavení v cíli, včetně mechanismů pro kontrolu chyb a retransmise. 

### Řešení zahlcení (congestion control)

Řízení zahlcení TCP dynamicky upravují rychlost odesílání dat podle aktuální situace v síti

- **Hlavní mechanismy řízení zahlcení**
    - **Slow Start:**
        - Po navázání spojení začíná TCP přenos malým množstvím dat (např. 1 segment).
        - Každé úspěšné potvrzení (ACK) zvyšuje **okno přenosu (congestion window, cwnd)** exponenciálně.
        - Cílem je opatrně zjistit, kolik dat může síť zvládnout.
    - **Congestion Avoidance:**
        - Jakmile se přenosová kapacita blíží hranici, TCP zpomalí nárůst okna přenosu – přechází na **lineární růst**, místo exponenciálního.
    - **Fast Retransmit a Fast Recovery:**
        - Pokud TCP obdrží **3 duplicitní ACK** (znamení, že určitý segment nedorazil), dojde k rychlému opětovnému odeslání ztraceného segmentu bez čekání na timeout.
        - Okno přenosu se zmenší, ale ne tolik jako při úplném zahlcení – TCP se rychle „vzpamatuje“.
    - **Congestion Window (cwnd) a Slow Start Threshold (ssthresh):**
        - **cwnd** – kolik dat může TCP poslat bez potvrzení.
        - **ssthresh** – hranice mezi „pomalým startem“ a „vyhýbáním se zahlcení“.
        - Pokud dojde ke ztrátě paketu, TCP sníží cwnd a přizpůsobí ssthresh, aby se přenos znovu stabilizoval.

## **Srovnání Protokolů TCP a UDP**

| **Funkce** | **TCP** | **UDP** |
| --- | --- | --- |
| **Typ Spojení** | Spojově orientovaný (handshake) | Bezspojový |
| **Spolehlivost** | Zaručená (potvrzení, retransmise) | Není zaručená |
| **Rychlost** | Pomalejší (vyšší režie) | Rychlejší (minimální režie) |
| **Řízení toku** | Ano (posuvné okno) | Ne |
| **Řízení zahlcení** | Ano (Slow Start, Congestion Avoidance) | Ne |
| **Velikost hlavičky** | Min. 20 bajtů | 8 bajtů |
| **Příklady použití** | HTTP, FTP, E-mail | Streamování, online hry, DNS |

## NAT

Network Address Translation (NAT) umožňuje mapovat více soukromých IP adres v lokální síti na jednu veřejnou IP adresu pro přístup k internetu.

- **Úspora veřejných IP adres:** Hlavní účel, zejména pro IPv4, konsoliduje mnoho soukromých IP adres do jedné veřejné.
- **Implicitní zabezpečení:** Skrývá vnitřní síťovou strukturu a soukromé IP adresy před externími entitami, funguje jako bariéra proti přímému přístupu.

> [!info]
>
> NAT běží na zařízení, které odděluje privátní (vnitřní) síť od veřejné (internetové) – typicky na hraničním routeru

### **Typy NAT**

- **Statický NAT:** Mapování 1:1 mezi soukromou a veřejnou IP adresou. Používá se pro servery, které potřebují konzistentní veřejnou IP
- **Dynamický NAT:** Mapuje soukromé IP adresy na veřejné IP adresy, když zařízení zahájí komunikaci
- **PAT (Port Address Translation) / NAT Overload:** Nejběžnější forma. Umožňuje mnoha soukromým IP adresám sdílet jedinou veřejnou IP adresu modifikací čísel portů TCP/UDP v hlavičkách paketů. Router udržuje tabulku překladů

### **Vliv NAT na Síťovou a Transportní Vrstvu**

NAT působí na síťové (L3) a transportní (L4) vrstvě modifikací hlaviček paketů:

- **Síťová vrstva (IP):**
    - Mění zdrojovou IP u odchozích paketů (privátní na veřejnou) a cílovou IP u příchozích (veřejnou na privátní).
- **Transportní vrstva (TCP/UDP):**
    - PAT mění i zdrojové/cílové číslo portu.

## DNS

**DNS (Domain Name System)** je služba, která překládá **čitelné doménové jména** (například www.example.com) na **IP adresy** (např. 93.184.216.34), které počítače používají pro vzájemnou komunikaci v síti.

DNS funguje jako **adresář internetu**, který rychle a efektivně vyhledává odpovídající IP adresu pro zadané doménové jméno

### **Hierarchická Struktura DNS**

Organizace DNS je založena na hierarchické, stromové struktuře nazvané **doménový jmenný prostor**.29

- **Kořenové servery (Root Servers):** Na vrcholu hierarchie, poskytují informace o autoritativních jmenných serverech pro TLD.
- **Domény nejvyšší úrovně (TLD - Top-Level Domains):** Nejvyšší úroveň v hierarchii (např..com,.org,.cz).
- **Autoritativní jmenné servery (Authoritative Name Servers):** Uchovávají původní záznamy pro konkrétní zónu a jsou zodpovědné za poskytování přesných informací.
- **Zóny (Zones):** Doménový jmenný prostor je rozdělen do zón, spravovaných autoritativními servery.
