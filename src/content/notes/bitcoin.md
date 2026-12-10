---
tags:
- distributed_system
- blockchain
lang: cs
title: "bitcoin"
---
**Masivní decentralizace:** Bitcoin je příkladem systému, kde neexistuje žádná centrální autorita ani "leader" v klasickém smyslu

**Web 3.0:** Představuje posun od centralizovaného webu k distribuovaným protokolům odolným vůči cenzuře.

**[P2P architektura](/notes/peer-to-peer-p2p/):** Využívá distribuované hašovací tabulky (DHT) a sdílení dat napříč celou sítí.

---
## Klíčové technické koncepty
**Blockchain:** Distribuovaná databáze (účetní kniha), která tvoří základní strukturu pro ukládání transakcí.
**Nakamoto konsenzus:** Specifický typ distribuovaného konsenzu, který umožňuje uzlům shodnout se na stavu sítě, i když si navzájem nedůvěřují.

**[proof of work (PoW)](/notes/proof-of-work-pow/):** Mechanismus "důkazu prací", který slouží k dosažení konsenzu a zabezpečení sítě proti útokům.

**UTXO (unspent transaction output):** Model, kde systém nesleduje "zůstatky na účtech", ale "neutracené výstupy transakcí" (každá mince má svou historii).

---
## Rozšíření
- **Multisig:** Vícnásobný podpis, vyžadující potvrzení transakce více stranami pro zvýšení bezpečnosti.
- **Lightning Network:** Příklad tzv. druhé vrstvy, která řeší škálovatelnost distribuovaného systému prováděním transakcí "mimo hlavní blockchain".
- U masivně distribuovaných systémů je vždy problém s rychlostí (Bitcoin zvládne jen pár transakcí za sekundu).

**Související koncepty:** Bitcoin otevřel cestu pro **smart contracts** (chytré smlouvy), **DeFi** (decentralizované finance) a **DAO** (decentralizované autonomní organizace).