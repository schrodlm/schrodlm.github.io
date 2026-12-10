---
lang: cs
okruh: BI-SPOL.21
predmet: BI-OSY.21
autor:
- Štěpán Beran
reviewer:
- Matěj Schrodl
priorita: 2
title: "BI-SPOL.21-17"
---
# BI-SPOL.21-17

> Procesy a vlákna, jejich implementace, nástroje pro synchronizaci vláken. Klasické synchronizační úlohy. Uváznutí (deadlock) vláken (alokace prostředků, Coffmanovy podmínky, strategie pro řešení uváznutí).

## Proces

> Instance spuštěného programu s vlastním
> 
> - adresním prostorem
>     - zásobník
>     - heap
>     - datový segment
>     - text segment
> - tabulkou otevřených souborů
> - programovým čítačem
> 
> Vytváření a přepínání je náročné oproti vláknům.
> 
- **Stavy procesu**
    - **Nový (New):** Proces se vytváří.
    - **Připravený (Ready):** Proces čeká na přidělení procesoru. Je připraven běžet, jakmile mu to plánovač (scheduler) umožní.
    - **Běžící (Running):** Instrukce procesu jsou vykonávány procesorem.
    - **Čekající/Blokovaný (Waiting/Blocked):** Proces čeká na dokončení nějaké události (např. dokončení I/O operace, uvolnění zámku, signál od jiného procesu).
    - **Ukončený (Terminated):** Proces dokončil své vykonávání nebo byl ukončen.
- **Poskytování času procesům**
    - **Preemptivní systémy**
        - Operační systém (OS) má plnou kontrolu nad přidělováním času procesoru. Může **přerušit (preemptovat)** běžící proces a přidělit CPU jinému procesu, i když původní proces dobrovolně neuvolnil procesor.
        - Většina moderních OS využívá tento systém

    **Kooperativní systémy**

    
    Proces běží, dokud sám dobrovolně neuvolní CPU nebo nečeká na I/O. Mohou vést k "zamrznutí" systému, pokud se proces chová nekorektně.
    

### Implementace

Kernel udržuje tabulku procesů (PCB seznam). 

Pro vytváření procesů jsou v UNIX-like kernelu systémová volání (syscall) např.

- `fork()` - vytvoření potomka kopií rodiče
- `exec()` - nahrazení obrazu procesu novým programem

### Nástroje pro synchronizaci (není v otázce)

Jelikož jsou procesy v odděleném adresním prostoru, jsou možnosti pro jejich synchronizaci omezené a úzce spjaté s nástroji pro meziprocesovou komunikaci (IPC).

Základní typy:

**Signály**

Primárně slouží k asynchronímu oznamování události procesu (chyba nebo ukončení potomka)

Proces může čekat na signály od potomka `sigwait()` nebo `pause()`.

- Roury (pipes)
    - Typy
        - Anonymní

        **Pojmenované (FIFO)**

    Komunikační kanál mezi různými procesy. Existence nemusí být vázána na proces.
    
    Data zapisována na jednom konci a čtena na druhém.
    
    **Synchronizace je implicitní -** jestliže proces čte z prázdné roury (na jejím konci je otevřený alespoň jeden [deskriptor](/notes/file-descriptor/) - někdo může zapisovat), je blokován dokud nejsou data k dispozici.
    
    **Příklad kódu**

    
    ```c
    // init roury a následný fork na parent a child procesy
    int filedes[2];
    pipe (filedes);
    pid_t child = fork();
    
    // parent proces čeká na informace z roury
    if (child > 0) {
        char buffer[80];
        int bytesread = read(filedes[0], buffer, sizeof(buffer));
        // dělání něčeho s přečtenými daty
    }
    
    // child proces posílá data do roury
    if (child == 0) {
    	write(filedes[1], "done", 4);
    }
    ```
    
- POSIX semafory
    - Varianty
        - **Nepojmenovanný** -  využívá objektu sdílené paměti získaného syscallem `shm_open()`.
        - **Pojmenovaný** - Využívá unikátního identifikátoru
    - sdílené mezi (nepříbuznými) procesy.
    - relevantní syscalls:`sem_open()`, `sem_wait()`, `sem_post()`, `sem_close()`, `sem_unlink()`, `sem_destroy()`
    - Lze specifikovat access control (userid, groupid, etc.)

**Sdílená paměť - `pthread_` [mutex](/notes/mutex/) a condvars**

Procesy navzájem mohou sdílet informace pomocí objektů alokovaných ve sdílené paměti.

Pro synchronizaci je možné do sdílené paměti ukládat podmíněné proměnné nebo zámky.

Nutné inicializovat s atributem `PTHREAD_PROCESS_SHARED`

**`mmap()`**

syscall který vrací virtuální adresu která může být sdílená mezi procesy

Místo toho aby byla virt. adresa spojená s fyzickým rámcem je spojená s něčím jiným (např. souborem, iGPU paměť, nebo jakékoliv jiné mem-mapped možnosti)

Jakmile více procesů mapuje paměť do jednoho místa, kernel vytvoří vlastně jen jeden mapping se sdílenými virtuálními adresami, který všem procesům vrací. (optimalizace kernelu)

```c
mmap (void addr[.length],  // adresa
			size_t length,       // velikost
      int prot,            // mem protection flag
      int flags,           // misc flags see manpages 
      int fd,              // file descriptor
													 // fd=-1 <=> flag=AP_ANON && bez souboru
      off_t offset);       // offset ve fd
```

**Příklad kódu**

```c
pthread_mutex_t * mutex = NULL;
pthread_mutexattr_t attr;

void write_string(const char *data) {
    pthread_mutex_lock(mutex);
    int fd = open("my_file.txt", O_WRONLY);
    int bytes_to_write = strlen(data), written = 0;
    while(written < bytes_to_write) {
        written += write(fd, data + written, bytes_to_write - written);
    }
    close(fd);
    pthread_mutex_unlock(mutex);
}

int main() {
    pthread_mutexattr_init(&attr);
    pthread_mutexattr_setpshared(&attr, PTHREAD_PROCESS_SHARED);
    pmutex = mmap (NULL, sizeof(pthread_mutex_t), 
                PROT_READ|PROT_WRITE, MAP_SHARED|MAP_ANON, -1, 0);
    pthread_mutex_init(pmutex, &attrmutex);
    if(!fork()) {
        write_string("key1: value1");
        wait(NULL);
        pthread_mutex_destroy(pmutex);
        pthread_mutexattr_destroy(&attrmutex); 
        munmap((void *)pmutex, sizeof(*pmutex));
    } else {
        write_string("key2: value2");
    }
    return 0;
}
```

## Vlákno

> Proud instrukcí zpracovávaných CPU
> 
> 
> Proces obsahuje jedno a více vláken které mají vlastní programový čítač, zásobník a sadu registrů.
> 
> Vytváření a přepínání je relativně levné
> 

### Typy vláken

- User-level threads (ULT)
    - Spravováno knihovnou v userspace - **kernel je neřeší**
        - Příklad: Java green threads, go gorutine
    - Vlastní plánovač uvnitř knihovny
        - Plánovač určuje které ULT dostate časový úsek přidělený danému procesu.
    - Rychlá tvorba a správa
    - Voláním userspace syscallu uvnitř ULT se blokuje celý proces.
    - ULT neumožňuje paralelismus, protože časové kvantum na CPU je přidělováno procesu
- Kernel-level threads (KLT)
    - Vlákna spravovaná v kernelspace
    - Vytvářeno pomocí systémových volání (see `linux/kthread.h`)
    - Plánování KLT procesů provádí kernel
    - Plánování je typicky preemptivní - jádro KLTs přiděluje časová kvanta
    - Syscall neblokuje jiná KLT daného procesu

### Nástroje pro synchronizaci

**Kontext - Kritická sekce**

Kritická sekce je část kódu, která přistupuje ke sdíleným zdrojům a kde nesmí běžet více vláken současně.

- Mutex - zámek
    1. Jakmile chce vlákno vstoupit do kritické sekce pokusí se uzamknout zámek.
    2. Jestliže je volný, zamkne ho a vstoupí. Jestliže je zamklý, čeká. 
    3. Po opuštění kritické sekce ho odemkne.

**Semafor**

Celočíselná proměnná, kterou lze pouze zvýšit nebo snížit

- `sem_wait()`
    - Pokud je hodnota semaforu > 0, dekrementuje ji.
    - Pokud je 0, vlákno je blokováno, dokud není > 0.
- `sem_post()`
    - Inkrementuje hodnotu semaforu.
    - Pokud bylo nějaké z vláken blokováno na tomto semaforu, jedno z nich je probuzeno.

**Příklad kódu**

```c
#define QUEUE_MAX 42

sem_t filled_slots; 
sem_t empty_slots;

void* q;
pthread_mutex_t queue_mutex = PTHREAD_MUTEX_INITIALIZER;

int main(){
  sem_init(&filled_slots, 0, 0);
  sem_init(&empty_slots, 0, QUEUE_MAX);
  
  // hypoteticka factory funkce fronty
  q = queue_init(QUEUE_MAX);
}

// volano z vlakna A
void thread_producer(void* arg){
    // zkontroluj že lze něco přidat
    sem_wait(&empty_slots);
    
    pthread_mutex_lock(&queue_mutex);
    enqueue(q, arg)
    pthread_mutex_unlock(&queue_mutex);
    
    // přidej úroveň zaplnění
    sem_post(&filled_slots);
}

// volano z vlakna B
void* thread_consumer(void* arg){
		// zkontroluj že je co odebírat
		sem_wait(&filled_slots);
		
		pthread_mutex_lock(&queue_mutex);
		void* consumed = deque(q);
		pthread_mutex_unlock(&queue_mutex);
		
		// zvyšte počet volných míst
    sem_post(&empty_slots);
		return consumed;
}
```

**Condition variable (CV) - Podmíněná proměnná**

Umožňuje atomicky kontrolovat podmínku pomocí mutexu, čímž umožňuje vláknu čekat na splnění určité je manipulována z jiného vlákna.

Vlákno zamkne mutex, zkontroluje podmínku, pokud není splněna, zavolá `wait()` na CV, čímž atomicky odemkne mutex a uspí se.

Jiné vlákno změní stav tak, že podmínka je splněna, zavolá `signal()`, nebo `broadcast()` na podmínkové proměnné (po zamčení stejného mutexu) a probudí jedno nebo všechna čekající vlákna. Probuzené vlákno se pokusí znovu zamknout mutex a znovu zkontroluje podmínku.

**Příklad kódu**

```c
pthread_cond_t cond = PTHREAD_COND_INITIALIZER;
pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

int done = 1;

// voláno ve vlákně A
void foo(){
	// zamknutí mutexu
	pthread_mutex_lock(&lock);
	while (done == 1) {
	    // čekání na CV, odemknutí mutexu
	    pthread_cond_wait(&cond, &lock);
	    // po signalizaci na CV opět zamkne mutex
	    // anebo čeká na jeho odemčení
	}
	// odemknutí mutexu
	pthread_mutex_unlock(&lock)
}

// voláno ve vlákně B
void bar(){
	pthread_mutex_lock(&lock);
	done = 2;
	// signalizace aby došlo k opětovné kontrole
	// splnění podmínky na CV
	pthread_cond_signal(&cond);
	pthread_mutex_unlock(&lock)
}
```

**Bariéra**

Bod programu kde musí vlákna čekat dokud všechna vlákna nedosáhnou tohoto bodu.

## Klasické synchronizační úlohy

### Producer-Consumer

Jeden nebo více producentů vkládá data do sdíleného bufferu omezené velikosti. Jeden nebo více konzumentů z bufferu data odebírá.

Řešení pomocí dvou semaforů, které počítají počet volných a zaplněných míst a mutexu pro přístup k bufferu.

Příklad kódu

### Readers-Writers

Některá vlákna pouze čtou, některá vlákna data modifikují.

Cílem je povolit souběžný přístup více readers, ale writer musí mít exkluzivní přístup. (Když zapisuje writer žádný jiný writer nemůže zapisovat a nikdo nemůže číst)

Lze (naivně) řešit pomocí čítače čtenářů ošetřeného s mutexem a semaforem pro omezení přístupu ke zdroji. Řešení “nadržuje” čtenářům dokud někdo čte, nemůže zapisovat. Pro fér řešení je nutné udržovat frontu žádosti o přístup.

**Příklad řešení (spis pseudokod)**

```c
// Semafor pro řízení přístupu ke sdílenému zdroji
// Písaři ho používají jako exkluzivní zámek.
// První čtenář ho zamkne, poslední čtenář odemkne.
sem_t resource_access_sem;     
                             
// Počet aktivních čtenářů
int readers_count;
// Mutex pro ochranu proměnné 'readers_count'
pthread_mutex_t count_mutex;

void initialize_readers_writers_sync() {
    readers_count = 0;
    pthread_mutex_init(&count_mutex, NULL);
    // Semafor je inicializován na 1, protože ke zdroji může přistupovat
    // buď jeden písař, nebo skupina čtenářů.
    sem_init(&resource_access_sem, 0, 1);
}

void* reader_thread(void* arg) {
    
    pthread_mutex_lock(&count_mutex);
    readers_count++;
    if (readers_count == 1) {
        // Pokud je toto první čtenář, pokusí se zamknout zdroj
        // pro čtenářskou skupinu (tj. zablokuje písaře).
        sem_wait(&resource_access_sem);
    }
    pthread_mutex_unlock(&count_mutex);

   
    read_shared_resource()
    

    // Výstupní protokol pro čtenáře
    pthread_mutex_lock(&count_mutex);
    readers_count--;
    if (readers_count == 0) {
        // Pokud je toto poslední čtenář, uvolní zdroj,
        // aby k němu mohli přistoupit písaři.
        sem_post(&resource_access_sem);
    }
    pthread_mutex_unlock(&count_mutex);

    return NULL;
}

void* writer_thread(void* arg) {

    // Písař čeká, dokud žádný čtenář nečte a žádný jiný písař nepíše.
    sem_wait(&resource_access_sem);

    write_shared_resource(writer_id);

    // Písař uvolní přístup ke zdroji
    sem_post(&resource_access_sem);

    return NULL;
}

```

### Dining philosophers

Pět filozofů sedí u kulatého stolu. Před každým je talíř špaget a mezi každými dvěma talíři je jedna vidlička. Filozof střídá dvě činnosti: přemýšlení a jezení. K jídlu potřebuje obě vidličky vedle svého talíře. Problém demonstruje riziko **uváznutí (deadlock)**, pokud všichni filozofové vezmou současně levou (nebo pravou) vidličku.

**Naivní řešení (Číšník a pouze jeden filozof večeří v jednu chvíli)**

Naivní řešení je pomocí arbitra (číšníka), kterého musí filozof požádat o povolení vzít si obě vidličky najednou. (Může být implementován pomocí mutexu nebo semaforu)

1. Filozof chce jíst
2. Zamkne mutex arbitra
3. Vezme obě vidličky (nikdo jiný nemá na arbitra zámek)
4. Nají se
5. Položí obě vidličky
6. Odemkne mutex arbitra

Arbiter vytváří bottleneck, kdy může jíst pouze jeden zároveň.

- Omezení počtu současně večeřících
    - U stolu je povoleno večeřet (a tedy pokoušet se vzít vidličky) maximálně N-1 filozofům, kde N je celkový počet filozofů (a vidliček).
    - Použije se **semafor** inicializovaný na hodnotu N-1. Každý filozof, než se pokusí vzít vidličky, musí provést operaci `wait()` na tomto semaforu. Po dojedení a položení vidliček provede `post()`.

    **Pokud u stolu sedí pouze N-1 filozofů, a každý z nich by držel jednu vidličku, stále zbývá jedna volná vidlička. Alespoň jeden filozof tedy může získat obě vidličky, najíst se a uvolnit je. Tím se postupně uvolní zdroje pro ostatní. Eliminujeme situaci, kdy by všichni drželi jednu vidličku a čekali.**

    Relativně jednoduché na implementaci a umožňuje paralelní jezení.
    
    ---
    
**Tanenbaumovo řešení (asi nejefektivnější)**

Každý filozof může být v jednom ze tří stavů: **THINKING** (přemýšlí), **HUNGRY** (má hlad a chce jíst), **EATING** (jí). Filozof přejde do stavu EATING pouze tehdy, pokud žádný z jeho sousedů nejí.

Používá pole stavů a CV pomocí kterých se sousedi navzájem informují a signalizují dostupnost svých vidliček jakmile dojedli.

- Pseudokod
    - Pole `state[N]` pro stavy filozofů.
    - Mutex `mutex` pro ochranu přístupu k poli `state` a dalším sdíleným proměnným.
    - Pole podmínkových proměnných (nebo semaforů) `self[N]`, kde každý filozof $P_i$ může čekat na `self[i]`, pokud nemůže jíst.
    - Funkce `pickup_forks(i)`:
        1. Zamkne `mutex`.
        2. Nastaví `state[i] = HUNGRY`.
        3. Zavolá `test(i)` (viz níže).
        4. Odemkne `mutex`.
        5. Pokud `state[i] != EATING`, zavolá `wait()` na `self[i]` (čeká, dokud ho soused nevzbudí).
    - Funkce `putdown_forks(i)`:
        1. Zamkne `mutex`.
        2. Nastaví `state[i] = THINKING`.
        3. Zavolá `test(left_neighbor(i))` a `test(right_neighbor(i))` (zkusí dát šanci jíst sousedům).
        4. Odemkne `mutex`.
    - Funkce `test(i)` (volána s drženým `mutex`em):
        1. Pokud (`state[i] == HUNGRY` AND `state[left_neighbor(i)] != EATING` AND `state[right_neighbor(i)] != EATING`):
            - Nastaví `state[i] = EATING`.
            - Nají se.
            - Zavolá `signal()` na `self[i]` (probudí filozofa $P_i$, pokud čekal).

## Uváznutí (deadlock)

### Co to je?

Situace kde dvě nebo více vláken čekají na sebe navzájem, protože každé drží zdroj, který ostatní potřebují a nikdo není ochotný svůj zdroj uvolnit. To vede k situaci kdy žádné z vláken nemůže pokračovat.

### Alokace prostředků

- Kernel spravuje zdroje (CPU čas, paměť, I/O)
- Vlákna žádají o zdroje, použijí a uvolňují

**Graf alokace prostředků**

Orientovaný graf $G=(V,E)$,  kde množina vrcholů je rozdělena na dvě disjunktní množiny vláken $T=\{T_1,T_2,\dots,P_n\}$ a zdrojů $R=\{R_1,R_2,\dots,R_m\}$.

- Hrana požadavku $T_i\rarr R_j$
- Hrana přiřazení $R_j\rarr T_i$
- Pokud graf neobsahuje cyklus, žádné uváznutí
- Pokud graf obsahuje cyklus, může nastat uváznutí.

![Image](/assets/img/statnice-bi-spol-21-17-1.png)

### Coffmanovy podmínky

Uváznutí může nastat právě tehdy, když jsou splněny následující čtyři podmínky:

- **Vzájemné vyloučení**
    - Alespoň jeden zdroj v systému musí být v tzv. nevýlučném režimu, což znamená, že jej v jednom okamžiku může používat pouze jeden proces. Pokud o tento zdroj požádá jiný proces, musí čekat, dokud ho původní proces neuvolní.
- **Drž a čekej**
    - Proces, který již drží alespoň jeden zdroj, může žádat o další zdroje, které jsou v tu chvíli obsazeny jinými procesy. Během čekání na nový zdroj si proces ponechává ty, které mu již byly přiděleny.
- **Neodnímatelnost**
    - Zdroje nelze vláknu násilně odebrat, musí být dobrovolně uvolněny vláknem.

**Kruhové čekání (samotný deadlock)**

Existuje množina čekajících vláken $\{T_0,T_1\dots T_k\}$ taková, že $T_0$ čeká na zdroj držený $T_1$, $T_1$ čeká na zdroj držený $T_2$, $\dots$,$T_n$ čeká na zdroj držený $T_0.$

### Strategie pro řešení uváznutí

**Nic nedělat**

(fakt to psali v prezentacich)

Při uváznutí je nutný manuální zásah uživatele/admina

- Prevence uváznutí pomocí zajištění neplatnosti Coffmanových podmínek

    **Porušení vzájemného vyloučení**

    
    Ne vždy možné, někdy jsou zdroje z principu nesdíletelné
    
    **Porušení drž a čekej**

    
    Vlákno musí buď požádat o všechny zdroje najednou, nebo nesmí držet žádný. 
    
    Vede k nízkému využití zdrojů a může docházet k hladovění
    
    **Porušení neodnímatelnosti**

    
    Pokud někdo žádá o zdroj, který nelze okamžitě přidělit, musí uvolnit všechny již držené zdroje.
    
    **Porušení kruhového čekání**

    
    Očíslovat všechny zdroje a vyžadovat aby vlákna žádala o zdroje ve vzestupném (nebo sestupném) pořadí.
    
    Nikdy se tedy nemůže stát, že někdo drží poslední zdroj a čeká na ten první.
    
- Vyhýbání se uváznutí pomocí rozhodnutí zda přidělení zdroje vede do deadlocku
    - Předpoklady
        - Pro každé vlákno předem známe všechny požadavky na zdroje, které bude za celou životnost potřebovat.
        - Pokud zdroj vlákno dostane, za určitou dobu ho uvolní.

    **Bezpečný stav**

    
    Stav ve kterém existuje taková posloupnost přidělování prostředků vláknům, která garantuje postupné uspokojení potřeb všech vláken.
    
    - Jak to zjistit?
        1. Existuje vlákno, které lze uspokojit volnými prostředky?
            1. vlákno existuje $\Rightarrow$ prostředky mu přidělíme a předpokládáme, že vlákno postupně uvolní všechny prostředky a opakujeme bod 1
            2. vlákno neexistuje $\Rightarrow$ pokračujeme na bod 2
        2. Byla uspokojena všechna vlákna?
            1. Ano $\Rightarrow$ bezpečný stav
            2. Ne $\Rightarrow$ není bezpečný stav

    **Bankéřův algoritmus**

    
    Jestliže vlákno žádá o zdroj musí platit že po přidělení zdroje systém zůstane v bezpečném stavu.
    
    Pokud by přidělení zdroje vedlo do nebezpečného stavu, vlákno bude blokováno a čeká na prostředek.
    
- Detekce deadlocku a zotavení

    **Detekce (slidy z prezentace)**

    
    ![Image](/assets/img/statnice-bi-spol-21-17-2.png)
    
    ![Image](/assets/img/statnice-bi-spol-21-17-3.png)
    
    - Zotavení
        - Ukončení všech uvázlých vláken
        - Postupné ukončení uvázlých vláken dokud není deadlock odstraněn
        - Zotavení pomocí návratu do předchozího stavu
