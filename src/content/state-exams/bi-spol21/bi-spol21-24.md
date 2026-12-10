---
lang: cs
okruh: BI-SPOL.21
predmet: BI-PSI.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 2
title: "BI-SPOL.21-24"
---
# BI-SPOL.21-24

> ISO/OSI model, enkapsulace a dekapsulace posílaných dat, princip IP adresace. Linková vrstva, podvrstvy LLC. MAC, síťová zařízení, princip přepínání. Virtuální sítě (VLAN). Síťová vrstva, směrovače, princip směrování, protokoly IPv4 a IPv6, statické a dynamické směrování.

## ISO/OSI model

Standard rozdělující síťovou komunikaci do 7 vrstev. Každá vrstva má specifické funkce a komunikuje s vrstvami nad a pod sebou.

Umožňuje interoperabilitu a modularitu.

**protocol data unit (PDU)** - jednotka dat přenášená daným protokolem na dané vrstvě

### Vrstvy

| **Číslo vrstvy** | **Název vrstvy (Česky)** | **Název vrstvy (Anglicky)** | **Primární zodpovědnost** | **Klíčové protokoly/technologie/příklady** | **PDU (Protocol Data Unit)** |
| --- | --- | --- | --- | --- | --- |
| L7 | Aplikační | Application | Rozhraní pro síťové služby aplikacím | HTTP, FTP, SMTP, DNS, Telnet | Data |
| L6 | Prezentační | Presentation | Formátování dat, kódování, šifrování, komprese | JPEG, ASCII, EBCDIC, SSL/TLS (část) | Data |
| L5 | Relační | Session | Navazování, správa a ukončování relací | NetBIOS, NFS, [RPC](/notes/rpc/), L2TP | Data |
| L4 | Transportní | Transport | Spolehlivý/nespolehlivý end-to-end přenos, segmentace | TCP, UDP, RTP | Segment (TCP), Datagram (UDP) |
| L3 | Síťová | Network | Logické adresování, směrování mezi sítěmi | IP (IPv4, IPv6), ICMP, ARP, OSPF, BGP | Paket |
| L2 | Linková (Spojová) | Data Link | Přenos rámců mezi sousedními uzly, fyzické adresování | Ethernet, Wi-Fi, PPP, HDLC, [MAC adresy](/notes/mac-address/), Switche, Bridge | Rámec (Frame) |
| L1 | Fyzická | Physical | Přenos bitů přes médium, elektrické/mechanické spec. | Kabely (měď, optika), rádiové vlny, Huby, Repeatery, Modemy, RS-232, DSL | Bit |

## Enkapsulace a dekapsulace posílaných dat

### **Enkapsulace**

je proces přidávání řídících informaci (hlaviček a patiček) k datům na každé vrstvě při odesílání dat (shora dolů).

např. Data → Segment(TCP header) → Paket (IP header) → Rámec (Ethernet header&footer) → bity

### **Dekapsulace**

je opačný proces na straně příjemce (zdola nahoru) kde každá vrstva odstraňuje své řídící informace. 

### Vizualizace

![Image](/assets/img/statnice-bi-spol-21-24-1.png)

## Princip IP adresace

Jednoznačná identifikace zařízení a jejich umístění v směrované síti.

### Struktura IP adresy

IP adresa se skládá ze dvou částí:

- **Síťová část (Network Part):** Identifikuje síť.
- **Hostitelská část (Host Part):** Identifikuje zařízení v dané síti.

### Protokol IPv4

- 32 bitová adresa, 4 oktety oddělené tečkami (např. 192.168.1.1)

![Image](/assets/img/statnice-bi-spol-21-24-2.png)

- Třídy A,B,C(unicast), D (multicast), E (experimental)
- Dělí se na **privátní a veřejné**
    - **Veřejné IP adresy:** Globálně unikátní, směrovatelné na internetu. Přidělovány organizacemi jako IANA a RIRs.8

    **Privátní IP adresy: Pro použití v lokálních sítích (LAN), nejsou směrovatelné na veřejném internetu. Jejich použití v mnoha sítích současně nevede ke konfliktům. Standard RFC 1918 definuje rozsahy:**

    | **Rozsah privátních IPv4 adres** | **CIDR notace** | **Tradiční třída (přibližně)** | **Počet adres (přibližně)** |
    | --- | --- | --- | --- |
    | 10.0.0.0 - 10.255.255.255 | 10.0.0.0/8 | A | 16,777,216 |
    | 172.16.0.0 - 172.31.255.255 | 172.16.0.0/12 | B | 1,048,576 |
    | 192.168.0.0 - 192.168.255.255 | 192.168.0.0/16 | C | 65,536 |

**Maska sítě**

Maska podsítě rozlišuje síťovou a hostitelskou část IP adresy pomocí bitové operace AND. Zapisuje se také délka prefixu (např. `/24` odpovídá masce `255.255.255.0`).

- Umožňuje **subnetting** – rozdělení větší sítě na menší podsítě.

**Subnetting**

Rozdělení sítě na menší podsítě s relevantní maskou pro lepší organizaci a efektivitu

### Protokol IPv6

- Vznik kvůli vyčerpání IPv4
- 128 bitová adresa, 8 skupin po 4 hex číslech, “::” pro vynechání vedoucích nul
    - např. `2001:0db8::8a2e:0370:7334`
- Typy adres
    - Unicast
        - Veřejné (Global)
        - Link-local - pro komunikaci v jednom linku, automaticky konfigurované
        - Unique local - ekvivalent priváních IPV4
        - Loopback, Unspecified (::128)

    **Multicast**

    
    Identifikuje skupinu rozhraní, nahrazuje broadcast
    
    **Anycast**

    
    Identifikuje skupinu, paket doručen nejbližšímu
    

### Srovnání

IPv6 má zjednodušenou hlavní hlavičku pevné délky (40B) vs IPv4(20-60B). Odstraněn checksum headru, fragmentační pole v rozšířujících tabulkách

**IPv4 mohou fragmentovat routery**, **IPv6 pouze odesílatel**. Routery zahazují příliš velké packety a posílají ICMPv6 “Packet too big”

IPsec (šifrování komunikace) je povinnou součástí IPv6

## Linková vrstva

Zajišťuje spolehlivý přenos rámců mezi přímo propojenými uzly.

### **Hlavní funkce**

- Přenos rámců mezi sousedními uzly
- Fyzické adresování (MAC adresy)
- Detekce chyb (CRC)
- Regulace toku dat (LLC)
- Synchronizace rámců

### Rámec (frame)

1. Preambule 
2. Start frame delimiter
3. cíl MAC
4. zdroj MAC
5. EtherType/data length - od 0x0600 požíváno pro identiifkaci protokolu na vyšší vrstvě
6. Data
7. CRC

## Podvrstvy

Linková vrstva se skládá z dvou podvrstev

### Logical link control (LLC)

Logical link control. Rozhraní mezi MAC a síťovou vrstvou

1. Může zajišťovat kontrolu chyb a žádání opětovného odeslání
2. Umožňuje více síťovým protokolům používat jedno fyzické spojení pomocí identifikace kterému protokolu data patří 
3. Zajišťuje flow control - (když je příjemce pomalejší než odesílatel, LLC zajistí, že je komunikace stejně synchronizována)
4. Jako rozhraní funguje pomocí multiplexingu a demultiplexingu mezi jednotlivými nody.

![Image](/assets/img/statnice-bi-spol-21-24-3.png)

1. Vytváří framy

### Media Access Control (MAC)

Funguje jako rozhraní mezi LLC a fyzickou vstvou.

Zodpovědná za doručení dat mezi dvěma přímo připojenými zařízeními.

Řídí kdy může které zařízení vysílat data, aby nedocházelo ke kolizím dat.

Stará se o enkapsulaci dat z vyšších vrstev do rámce

- Metody řízení přístupu
    - CSMA/CD - Zařízení poslouchá zda je médium volné, jakmile dojde ke kolizi, přeruší vysílání a zkouší to později
    - CSMA/CA - Zařízení se snaží kolizím předejít odesláním krátkého signálu oznamujícího záměr vysílat

**MAC Adresa**

Unikátní 48bitový identifikátor síťového rozhraní (NIC), přiřazený výrobcem. 

- každé síťové zařízení má MAC adresu
- Používá se pro identifikaci odesílatele a příjemce rámce

## Síťová zařízení na linkové vrstvě

### Bridge

[Switch](/notes/switch/) - přepínač

Propojuje zařízení v LAN

Přeposílá přijaté rámce na specifický port podle cílové MAC adresy

### Switch (přepínač)

Slouží k **propojení více zařízení** v jedné **místní síti (LAN)**.

→ umožňuje zařízením komunikovat bez kolizí

- **Vlastnosti**
    - odděluje kolizní domény - možná chyba se nerozšíří do celé sítě
        - Využívá tzv. **MAC adresní tabulku**, kterou **automaticky vytváří a aktualizuje** na základě provozu v síti.

## Princip přepínání

Přepínání je proces, při kterém switch rozhoduje, **kam přeposlat přijatý datový rámec** na základě **cílové MAC adresy**.

1. Příjem rámce
    - switch přijme rámec na některým ze svých portů
    - čte zdrojovou a cílovou MAC adresu
2. Učení 

    **switch si uloží MAC adresu odesílatele a port, ze kterého rámec přišel**

    | MAC adresa | Port |
    | --- | --- |
    | 00:1A:2B:3C:4D:5E | 1 |
    | 00:1B:44:11:3A:B7 | 3 |
3. Rozhodnutí o směrování (forwarding vs. flooding)
    1. Forwarding
        - Pokud **switch zná MAC adresu cíle** (je v MAC tabulce), rámec **pošle přímo na daný port**.
    2. Flooding
        - Pokud **MAC adresa cíle není v tabulce**, switch rámec **rozesílá na všechny porty (ARP protokol)**.
        - Když cílové zařízení odpoví, switch si jeho adresu uloží.

## Virtuální sítě (VLAN)

Virtuální síť (např. VLAN) je **logické rozdělení jedné fyzické sítě na více oddělených částí**, i když jsou všechna zařízení **fyzicky připojena ke stejnému switchi**.

Každá VLAN je samostatná síť

- tedy zařízení na linkové vrstvě nemohou komunikovat s jinou VLAN, pokud mezi nimi není router.
- **Rozdělení portů switche do skupin**
    - Switch má např. 24 portů.

    **Správce sítě rozdělí porty do více VLAN skupin:**

    
    Například:
    
    - VLAN 10 – kancelář (porty 1–8)
    - VLAN 20 – skladiště (porty 9–16)
    - VLAN 30 – hosté (porty 17–24)

## Síťová vrstva

Síťová vrstva má za úkol:

- **Logické adresování (IP adresy).**
- **Fragmentace a znovusestavení paketů.**
- **Směrovat (routovat) data** mezi sítěmi – z jedné LAN do jiné, přes internet apod.
- Rozhodnout **nejlepší cestu (trasu)**, kudy data projdou sítí.

### Práce s daty

1. **Zabaluje data z transportní vrstvy** do paketů.
2. **Přidává IP hlavičku**, která obsahuje:
    - Zdrojovou IP adresu
    - Cílovou IP adresu
3. **Pošle paket dál** na správné zařízení pomocí směrování.

## Routery (směrovače)

Router je **síťové zařízení**, které propojuje **dvě nebo více různých sítí** (např. domácí síť a internet) a **směruje datové pakety** mezi nimi podle **IP adresy cíle**.

- **Význam**
    - **Směrování (routing)** – rozhoduje, **kudy má paket jít**, aby se dostal ke svému cíli.
    - **Bezpečnost** – často obsahuje **firewall**, **NAT**, **ACL (Acess Control List),** apod.
    - **Správa adres** – často přiděluje IP adresy v síti pomocí **DHCP**.
    - Logické segmentace sítě - rozdělují sítě do menších, izolovaných broadcastových domén. Tím se zvyšuje bezpečnost a snižuje se síťový provoz, protože broadcasty se nešíří za router.

## Princip směrování

Router obsahuje směrovací tabulku s cílovou síti (resp. její prefix), masku sítě, další skok (výstupní rozhraní kam data poslat), metriky cesty

Používá se pravidlo nejdelší shody prefixu

Kritéria pro výběr nejlepší cesty (počet skoků, šířka pásma, zpoždění, zátěž, cena, spolehlivost, MTU)

1. **Přečte cílovou IP adresu** z hlavičky paketu.
2. Podívá se do své **směrovací tabulky**. Tato tabulka obsahuje seznam známých síťových adres (nebo skupin adres) a informaci, kterým **rozhraním** a k jakému **dalšímu routeru (next hop)** má paket poslat, aby se k dané síti dostal.
3. Při hledání v tabulce se snaží najít **nejlepší shodu**. Typicky platí pravidlo **nejdelšího shodného prefixu** – pokud cílová adresa odpovídá více záznamům, vybere se ten nejspecifičtější (s nejdelší maskou sítě).
4. Pokud nenajde specifickou shodu, použije **výchozí cestu (default route)**, která určuje, kam poslat pakety s neznámým cílem (obvykle k routeru poskytovatele internetu).
5. Před odesláním paketu **sníží hodnotu TTL (Time To Live)** v IP hlavičce, aby se předešlo zacyklení paketů v síti.
6. Nakonec paket **odešle** vybraným rozhraním.

Směrovací tabulka se plní buď **staticky** (ručně nastavené cesty administrátorem) nebo **dynamicky** (routery si automaticky vyměňují informace o sítích pomocí **směrovacích protokolů** jako OSPF nebo BGP).

## Statické směrování

Cílové sítě na rozhraních ve směrovací tabulce nastavované ručně

Vhodné pro malé sítě, náročná manuální správa ve velkých sítích  

## Dynamické směrování

Routery si kontinuálně při změnách v síti vyměňují informace pomocí směrovacích protokolů a automaticky vyplňují směrovací tabulky pomocí algoritmů počítajících nejkratší cestu.

**Distance-Vector protokoly (např. RIP, [EIGRP](/notes/eigrp/))**

Každý router periodicky posílá celou nebo část své směrovací tabulky sousedním routerům

**Link-State protokoly (např. OSPF, IS-IS)**

Routery si navzájem posílají informace o stavu svých linek (link-state advertisements, LSA). Každý router si pak z těchto informací sestaví kompletní mapu sítě (topologickou databázi) a pomocí algoritmu (např. Dijkstrův) vypočítá nejkratší cesty ke všem cílům.

**Hybridní/Advanced Distance Vector**

Kombinuje vlastnosti předchozích algoritmů

**Path-Vector protokoly (např. BGP)**

Používá se primárně mezi autonomními systémy (AS) na internetu. Rozhoduje se na základě cest (sekvencí AS), politik a atributů cest, nejen na základě jednoduché metriky. BGP je klíčový pro fungování globálního internetu.
