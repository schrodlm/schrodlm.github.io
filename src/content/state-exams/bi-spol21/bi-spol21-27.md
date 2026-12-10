---
lang: cs
okruh: BI-SPOL.21
predmet: BI-PST.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 2
title: "BI-SPOL.21-27"
---
# BI-SPOL.21-27

> Základy matematické statistiky, náhodný výběr, bodové odhady pro střední hodnotu a rozptyl, intervalové odhady pro střední hodnotu, testování statistických hypotéz o střední hodnotě.

## Kontext

opacko z predchozi otazky na pst

### **Zákon velkých čísel (ZVČ):**

> **Podstata:**
> 
> 
> Zákon popisuje, jak se průměr velkého počtu nezávislých a stejně rozdělených (i.i.d. – *independent and identically distributed*) náhodných veličin s rostoucím počtem těchto veličin blíží ke skutečné střední hodnotě daných veličin.
> 

**Slabý ZVČ**

Uvádí, že výběrový průměr $\bar X_n$ konverguje k populační střední hodnotě $\mu$ v pravděpodobnosti. Formálně, pro každé $\epsilon>0$ platí, že $P(∣\bar X_n−\mu∣≥ϵ)\to 0\  \text{pro}\  n\to\infty$. **Tento zákon vyžaduje, aby náhodné veličiny měly konečnou střední hodnotu a rozptyl.**

**Silný ZVČ**

Tvrdí, že výběrový průměr $\bar X_n$ konverguje k populační střední hodnotě $\mu$ skoro jistě (tedy s pravděpodobností 1). **Tento zákon vyžaduje pouze existenci střední hodnoty, která nemusí být konečná.**

- **Význam pro statistiku**
    - ZVČ je klíčový, protože zajišťuje **konzistenci** bodových odhadů, jako je například výběrový průměr. To znamená, že s rostoucím počtem pozorování (dat) se odhad stává přesnějším a přibližuje se skutečné hodnotě odhadovaného parametru. Bez ZVČ by neexistovala teoretická jistota, že odhady získané z dat (např. průměrná doba běhu algoritmu z několika testů) se s větším množstvím dat zpřesňují

### **Centrální limitní věta (CLV):**

> **Definice:**
> 
> 
> Pro posloupnost i.i.d. náhodných veličin $X_i$ s konečnou střední hodnotou $\mu$ a konečným kladným rozptylem $\sigma^2$ platí, že rozdělení standardizovaného průměru $\frac{\bar X_n−\mu}{\sigma / \sqrt{n}}$ (nebo ekvivalentně standardizovaného součtu) konverguje k normálnímu rozdělení $N(0,1)$ pro $n \to +\infty$.
> 
> 
> 
- **Význam pro statistiku (--verbose)**
    - CLV ospravedlňuje použití normálního rozdělení (a z něj odvozeného Studentova t-rozdělení) pro konstrukci intervalových odhadů a pro testování statistických hypotéz. Toto platí i v případech, kdy původní rozdělení dat není normální, za předpokladu, že rozsah výběru $n$ je dostatečně velký (často se jako heuristika uvádí $n\geq30$). Bez CLV by bylo nutné znát přesné (a často velmi složité) rozdělení výběrových statistik pro každé podkladové rozdělení dat, což by značně omezilo praktickou použitelnost statistických metod. CLV poskytuje univerzální aproximaci normálním rozdělením, která je robustní a široce aplikovatelná.
    - Umožňuje kvantifikovat nejistotu spojenou s odhady a provádět testy o neznámých parametrech populace.
    - Je důležité si uvědomit, že pojem "dostatečně velké $n$" je relativní. Rychlost konvergence k normálnímu rozdělení závisí na tom, jak moc se původní rozdělení dat liší od normálního. Pokud je původní rozdělení výrazně sešikmené nebo má tzv. těžké chvosty (heavy tails), může být pro dobrou aproximaci potřeba $n$ podstatně větší než 30.
        - Při analýze dat v informatice, například u síťového provozu nebo doby odezvy systémů, která mohou být silně sešikmená, je proto nutné přistupovat k automatickému použití CLV pro malé vzorky s opatrností. Znalost domény a explorativní analýza dat jsou klíčové pro posouzení vhodnosti normální aproximace.

## Náhodný výběr

### **Definice náhodného výběru**

Náhodný výběr rozsahu $n$ z daného pravděpodobnostního rozdělení $F$ je definován jako $n$-tice náhodných veličin $X_1,X_2,…,X_n$, které splňují dvě klíčové podmínky :

- **Nezávislost (Independence):** Hodnota kterékoliv náhodné veličiny $X_i$  v rámci výběru neovlivňuje hodnotu žádné jiné náhodné veličiny $X_j$ (pro $i\ne j$).
- **Stejné rozdělení (Identical Distribution):** Všechny náhodné veličiny $X_i$ ve výběru mají stejné pravděpodobnostní rozdělení $F$.

Tento koncept se často zkracuje jako **i.i.d.** (independent and identically distributed).

### **Realizace náhodného výběru**

> Jedná se o konkrétní sadu pozorovaných číselných hodnot $x_1,x_2,…,x_n$, které byly získány měřením nebo pozorováním. Toto jsou skutečná data, se kterými statistika pracuje při analýze.
> 

**Význam (--verbose)**

Definice i.i.d. představuje matematický ideál. V praktických aplikacích, zejména v informatice (např. při sběru systémových logů, měření výkonu softwaru), může být zajištění skutečné nezávislosti a identického rozdělení obtížné.

Například po sobě jdoucí měření výkonu mohou být korelovaná kvůli efektům cachování nebo jiným systémovým vlivům. Podobně se mohou podmínky systému měnit v čase, což porušuje předpoklad identického rozdělení. Ačkoliv teorie vychází z předpokladu i.i.d., je důležité si být vědom potenciálních odchylek od tohoto ideálu a jejich možného dopadu na platnost následných statistických analýz.

## Bodové odhady

### **Statistika**

> Jakákoliv funkce náhodného výběru $T(X_1,…,X_n)$, **která nezávisí na neznámých parametrech distribuční funkce.**
> 
> 
> Jelikož je statistika funkcí náhodných veličin, je sama o sobě také náhodnou veličinou.
> 

### **Bodový odhad parametru** $\theta$

> Konkrétní **statistika**, označená jako $\hat\theta_n(X_1,…,X_n)$, která se používá k aproximaci (odhadu) neznámé hodnoty parametru $\theta$.
> 

> [!tip]
>
> Bodový odhad poskytuje jediné číslo jako "nejlepší možný odhad" daného parametru na základě dostupných dat.

### **Klíčové vlastnosti bodových odhadů**

- **Nestrannost (Unbiasedness)**

    **Odhad $\hat\theta_n$ je nestranný, pokud jeho střední hodnota $E[\hat\theta_n]$ je rovna skutečné hodnotě odhadovaného parametru $\theta$**

    $$
     E[\hat\theta_n]=\theta. 
    $$
    
    > [!tip]
    >
    > Nestrannost znamená, že odhad není zatížen systematickou chybou; v průměru tedy nenadhodnocuje ani nepodhodnocuje skutečnou hodnotu parametru.
    
- **Konzistence (Consistency)**

    **Odhad $\hat\theta_n$ se nazývá konzistentní, pokud s rostoucím rozsahem výběru $n\to \infty$ konverguje v pravděpodobnosti k parametru $\Theta$.**

    
    Formálně,
    

    $$
    (\forall \epsilon,\ \epsilon>0)( P(∣\hat\theta_n−\theta∣≥\epsilon)\stackrel{\infty}{\to}0).  
    $$
    
    > [!tip]
    >
    > Konzistence tedy znamená, že s přibývajícím množstvím dat se odhad stává přesnějším.
    
    - **Postačující podmínka pro konzistenci:**

        **Pokud $E[\hat\theta_n]\stackrel{\infty}\to\theta$ (asymptotická nestrannost) a zároveň $var(\hat\theta_n)\stackrel{\infty}\to0$, pak je odhad $\hat\theta_n$ konzistentní.**

### **Bodový odhad střední hodnoty $\mu$**

- **Výběrový průměr ($X_n$):** Definován jako $\bar X_n=\frac1n\sum_{i=1}^nX_i$
- **Nestrannost:** $E[\bar X_n]=\mu$.

**Konzistence: $X_n\stackrel{\infty}\to\mu$ (což plyne ze ZVČ) a platí, že $var(\bar X_n)=\frac{\sigma^2}{n}$, a tedy $var(\bar X_n)\stackrel{\infty}{\to}0$.**

### **Bodový odhad rozptylu $\sigma^2$**

- **Výběrový rozptyl ($s^2_n$):** Definován jako $s_n^2=\frac{1}{n−1}\sum_{i=1}^{n}(X_i−\bar X_n)^2$.

**Důvod pro $n−1$ ve jmenovateli**

Dělení výrazem ($n−1$) namísto $n$ (známé jako Besselova korekce) zajišťuje, že výběrový rozptyl $s_n^2$ je nestranným odhadem populačního rozptylu $\sigma^2$. Pokud bychom dělili $n$, odhad by byl systematicky vychýlený směrem dolů (podhodnocoval by $\sigma^2$). Toto podhodnocení vzniká, protože při výpočtu odchylek od $\bar X_n$ (což je odhad $\mu$) je součet čtverců odchylek $\sum(X_i−\bar X_n)^2$ minimalizován právě pro $\bar X_n$, a je tedy menší, než by byl součet čtverců odchylek od skutečného (ale neznámého) $\mu$. Dělitel $n−1$ kompenzuje tuto "ztrátu jednoho stupně volnosti", který byl "spotřebován" na odhad $\mu$pomocí $\bar X_n$.

- **Nestrannost:** $E[s_n^2]=\sigma^2$

**Konzistence: $s_n^2\stackrel\infty\to\sigma^2$**

**Relevance nestrannosti**

Při výběru odhadu je třeba zvažovat různé vlastnosti. Nestrannost je sice žádoucí, ale nemusí být jedinou prioritou.

Někdy může existovat **vychýlený odhad**, který má **menší střední kvadratickou chybu** ($\text{MSE}$, Mean Squared Error, definovaná jako $\text{MSE}=\text{variance}+\text{bias}^2$) **než nestranný odhad**, zejména pro malé rozsahy výběru $n$.

Konzistence je asymptotická vlastnost, která zaručuje přesnost pro velká $n$, ale **pro malá $n$ může být i konzistentní odhad stále** **poměrně nepřesný**.

| **Parametr** | **Statistika** | **Vzorec** |
| --- | --- | --- |
| Střední hodnota $E[X]$ | Výběrový průměr $\bar X_n$ | $\frac1n∑_{i=1}^nX_i$ |
| Rozptyl $\text{var}X$ | Výběrový rozptyl $s_n^2$ | $\frac1{n−1}\sum_{i=1}^{n}(X_i−\bar X_n)^2$ |

## Intervalové odhady pro střední hodnotu ($\mu$)

### **Interval spolehlivosti**

> **Definice:**
> 
> 
> Interval spolehlivosti $(L,U)$ je interval, jehož meze $L$ (dolní mez) a  $U$ (horní mez) jsou statistiky (tj. funkce náhodného výběru). Tento interval je zkonstruován tak, aby s předem danou pravděpodobností $1−\alpha$ pokryl skutečnou, avšak neznámou, hodnotu odhadovaného parametru $\theta$.
> 
- Formálně platí: $P(L<\theta<U)=1−\alpha$.
- Hodnota $1−\alpha$ se nazývá **hladina spolehlivosti** (confidence level).
- Hodnota $\alpha$ představuje riziko, že zkonstruovaný interval nepokryje skutečnou hodnotu parametru $\theta$. Běžně se volí $\alpha=0.05$ (což odpovídá $95\%$ hladině spolehlivosti) nebo $\alpha=0.01$ ($99\%$ hladina spolehlivosti).
- **Interpretace intervalu spolehlivosti**
    - Správná interpretace je klíčová: Pokud bychom proces výběru vzorku a následné konstrukce intervalu spolehlivosti opakovali $n$-krát za stejných podmínek, pak přibližně $(1−\alpha)\cdot n$ takto zkonstruovaných intervalů by obsahovalo skutečnou hodnotu parametru θ.

    **Důležité upozornění: Pro jeden konkrétní, již zkonstruovaný interval $(l,u)$ (kde $l$ a $u$ jsou konkrétní čísla) neříkáme, že parametr $\theta$ leží v tomto intervalu s pravděpodobností $1−\alpha$.**

    
    Parametr $\theta$ je neznámá konstanta a buď v daném konkrétním intervalu leží, nebo neleží. Pravděpodobnost $1−\alpha$ se vztahuje k metodě (procesu) konstrukce intervalu, nikoliv ke konkrétnímu výslednému intervalu.
    

### **Konstrukce intervalu spolehlivosti pro $\mu$ při známém populačním rozptylu $\sigma^2$ (Z-interval)**

**Předpoklady**

- Populační rozptyl $\sigma^2$ (a tedy i směrodatná odchylka $\sigma$) je znám.
- Náhodný výběr pochází z normálního rozdělení $\mathcal{N}(\mu,\sigma^2),$ **NEBO** je rozsah výběru $n$ dostatečně velký, aby platila Centrální limitní věta (takže pro statistiku $Z$ platí $Z=\frac{\bar X_n-\mu}{\sigma/\sqrt{n}} \sim N(0,1)$).

**Vzorec: $(\bar X_n−z_{\alpha/2}\frac{\sigma}{\sqrt{n}},\bar X_n+z_{\alpha/2}\frac{\sigma}{\sqrt{n}})$.**

**Kritická hodnota $z_{\alpha/2}$**

Jedná se o ($\alpha/2$)-kvantil standardního normálního rozdělení $N(0,1)$. Je to hodnota, pro kterou platí $P(Z>z_{\alpha/2})=\alpha/2$, kde $Z\sim N(0,1)$. Například pro 95% hladinu spolehlivosti ($\alpha=0.05$) je $α/2=0.025$ a $z_{0.025}\approx1.96$.

### **Konstrukce intervalu spolehlivosti pro $\mu$ při neznámém populačním rozptylu $\sigma^2$ (t-interval)**

**Předpoklady**

- Náhodný výběr pochází z normálního rozdělení $N(\mu,\sigma^2)$.
    - Tento předpoklad je zvláště důležitý pro malé $n$.
- Populační rozptyl $\sigma^2$ je neznámý a odhaduje se pomocí výběrového rozptylu $s_n^2$.
    - Pro velké $n$, díky CLV, je metoda robustnější vůči porušení předpokladu normality.

**Vzorec: $(\bar X_n−t_{\alpha/2,n−1}\frac{s_n}{\sqrt n},\bar X_n+t_{\alpha/2,n−1}\frac{s_n}{\sqrt n}) \text{, kde } s_n=\sqrt{s_n^2}$.**

**Kritická hodnota  $t_{\alpha/2,n−1}$**

$(\alpha/2)$-kvantil Studentova $t$-rozdělení s $n−1$ **stupni volnosti**.

**Stupně volnosti (degrees of freedom) $df=n−1$**

Počet stupňů volnosti souvisí s použitím odhadu $s_n$ namísto známého $\sigma$. 

Jeden stupeň volnosti je "ztracen" nebo "spotřebován" při odhadu populační střední hodnoty $\mu$ pomocí výběrového průměru $\bar X_n$, který je následně použit ve výpočtu $s_n$

- **Proč Studentovo $t$-rozdělení?**
    - Použití Studentova  $t$-rozdělení při neznámém $\sigma^2$ je nutné, protože nahrazení $\sigma$ jeho odhadem $s_n$ vnáší do statistiky $\frac{\bar X_n-\mu}{s_n/\sqrt n}$ dodatečnou variabilitu. $s_n$ je totiž samo o sobě náhodná veličina (odhad), na rozdíl od konstanty $\sigma$.
    - Studentovo $t$-rozdělení má "těžší chvosty" ve srovnání se standardním normálním rozdělením, což přesně reflektuje tuto zvýšenou nejistotu. Pro velké $n$ se $s_n$ stává velmi přesným odhadem $\sigma$ a Studentovo $t$-rozdělení se proto blíží standardnímu normálnímu rozdělení N(0,1).

    **Praktickým důsledkem je, že $t$-intervaly jsou (při stejném $n$ a $\alpha$) širší než $Z$-intervaly, což je logické, protože máme méně informací (neznáme $\sigma$).**

    
    
    
- **Co ovlivňuje šířku intervalu spolehlivosti?**
    1. **Hladina spolehlivosti ($1−\alpha$):** Vyšší požadovaná spolehlivost (tj. menší $\alpha$) vede k větší kritické hodnotě ($Z_{α/2}$ nebo $t_{α/2,n−1}$), a tím k širšímu intervalu.
    2. **Variabilita dat (směrodatná odchylka $\sigma$ nebo její odhad $s_n$):** Větší variabilita v datech přirozeně vede k širšímu intervalu, protože odhad je méně jistý.
    3. **Rozsah výběru ($n$):** Větší rozsah výběru $n$ zmenšuje standardní chybu průměru ($\frac{\sigma}{\sqrt n}$ nebo $\frac{s_n}{\sqrt n}$), což vede k užšímu intervalu a tedy přesnějšímu odhadu. Toto ukazuje na kompromis mezi spolehlivostí a přesností odhadu. Zvětšení rozsahu výběru $n$ je jediným způsobem, jak současně zlepšit jak spolehlivost (udržením $\alpha$), tak přesnost (zúžením intervalu). Pro praktické aplikace v informatice, například při plánování experimentů jako jsou softwarové benchmarky, je důležité zvážit, jaký rozsah výběru $n$ je nutný pro dosažení požadované přesnosti odhadu.
        
        
        
        
        

| Podmínka | Vzorec | Rozdělení pro krit. hodnotu | Klíčové předpoklady |
| --- | --- | --- | --- |
| σ2 **známé** | $\bar X_n\pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$ | N(0,1) | Normalita populace nebo velké n (pro CLV). |
| σ2 **neznámé** | $\bar X_n\pm t_{\alpha/2,n−1}\frac{s_n}{\sqrt n}$ | $t_{n−1}$ (Studentovo $t$ s $n−1$ st. volnosti) | Normalita populace (zvláště pro malé n); pro velké n je t-test robustnější vůči porušení normality. |

## Testování statistických hypotéz o střední hodnotě ($\mu$)

### **Základní pojmy**

**Nulová hypotéza ($H_0$)**

Tvrzení o parametru (nebo parametrech) populace, které chceme statisticky potvrdit nebo testovat.

Obvykle reprezentuje "status quo", absenci efektu, nebo žádný rozdíl.

Například $H_0:\mu=\mu_0$, kde $\mu_0$ je specifická hodnota.

**Alternativní hypotéza ($H_A$ nebo $H_1$)**

Opačné tvrzení, které stavíme proti $H_0$.

**Tvrzení, které přijmeme, pokud zamítneme** **nulovou hypotézu** $H_0$.

Alternativní hypotéza může být oboustranná (např. $H_A:\mu\ne\mu_0$) nebo jednostranná (např. $H_A:\mu>\mu_0$ nebo $HA:\mu<\mu_0$).

**Chyba I. druhu (Type I Error)**

Zamítneme $H_0$, ačkoli platí.

Pravděpodobnost této chyby je označována $\alpha$ a nazývá se hladina významnosti testu.

**Chyba II. druhu (Type II Error)**

Nezamítneme $H_0$, ačkoli neplatí (platí $H_A$).

Za $H_0$ volíme tu hypotézu, jejíž neoprávněné zamítnutí by bylo závažnější.

**Síla testu (Power of the test)**

Je definována jako $1−\beta$. 

Představuje pravděpodobnost správného zamítnutí nulové hypotézy $H_0$, když $H_0$ skutečně neplatí (a tedy platí $H_A$).

### **Obecný postup testování hypotéz**

1. Formulace nulové ($H_0$) a alternativní ($H_A$) hypotézy.
2. Volba hladiny významnosti $\alpha$.
3. Konstrukce konfidenčního intervalu se spolehlivostí $1-\alpha$ (odpovídající alternativní hypotéze $H_A$).
4. Zamítnete $H_0$, pokud testovaná hodnota $\theta_0$ neleží v tomto intervalu spolehlivosti.

### **$p$-hodnota**

- $p$-hodnota je minimální hladina významnosti, na které lze hypotézu $H_0$ při dané realizaci náhodného výběru zamítnout.
- Pokud je $p$-hodnota menší než Vaše požadovaná hladina významnosti $\alpha$, zamítáte $H_0$.
- Čím menší je $p$-hodnota, tím významnější je zamítnutí $H_0$.

### **Testy o střední hodnotě $\mu$**

Testujeme $H_0: \mu = \mu_0$ proti alternativě $H_A: \mu \neq \mu_0$ (oboustranný), $H_A: \mu > \mu_0$ (jednostranný vpravo) nebo $H_A: \mu < \mu_0$ (jednostranný vlevo) na hladině významnosti $\alpha$.

- **Při známém populačním rozptylu $\sigma^2$ (Z-test)**
    - $H_0$ zamítneme, pokud $\mu_0$  neleží v intervalu $(\bar{X}n \mp z_{\alpha/2} \frac{\sigma}{\sqrt{n}})$ pro oboustranný test.
    - Pro jednostranný test $H_A: \mu > \mu_0$, zamítneme $H_0$, pokud $\mu_0$ neleží v intervalu $(\bar{X}n - z_{\alpha} \frac{\sigma}{\sqrt{n}}, +\infty)$
    - Pro jednostranný test $H_A: \mu < \mu_0$, zamítneme $H_0$, pokud $\mu_0$ neleží v intervalu $(-\infty, \bar{X}n + z_{\alpha} \frac{\sigma}{\sqrt{n}})$.
- **Při neznámém populačním rozptylu σ2 (t-test)**
    - $H_0$ zamítneme, pokud $\mu_0$ neleží v intervalu $(\bar{X}n \mp t_{\alpha/2, n-1} \frac{s_n}{\sqrt{n}})$ pro oboustranný test
    - Pro jednostranný test $H_A: \mu > \mu_0$, zamítneme $H_0$, pokud $\mu_0$ neleží v intervalu $(\bar{X}n - t_{\alpha, n-1} \frac{s_n}{\sqrt{n}}, +\infty)$.
    - Pro jednostranný test $H_A: \mu < \mu_0$, zamítneme $H_0$, pokud $\mu_0$ neleží v intervalu $(-\infty, \bar{X}n + t_{\alpha, n-1} \frac{s_n}{\sqrt{n}})$.

**O testech založených na CLV**

Pokud náhodný výběr nepochází z normálního rozdělení, ale je tvořen dostatečně velkým množstvím náhodných veličin, můžeme použít stejné přibližné konfidenční intervaly a testy jako pro normální rozdělení. Tyto testy pak mají asymptotickou hladinu významnosti $\alpha$.
