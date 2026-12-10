---
lang: en
title: "NSWI131 01 timers"
---
# How Much Can We Trust Our Timers ?

## Assignment

### Overview

It is useful to know how much we can trust the timing functions we use in experiments.
The goal of this assignment is to determine the actual precision of some timers
available in your favorite programming languages or environments.

As shown during lectures, collect multiple back-to-back time measurements,
plot the collected measurements and analyze the results.


### Details

Pick two different timers in two reasonably different programming languages or environments
(so not the same code compiled using C and C++ or the same script run using `sh` and `bash` :-).
Be creative, try to find other timers than those shown during lectures
(for example, how about the coarse timer variants in `clock_gettime`,
the `Date` class in JavaScript in various browsers, and so on ?).

Experimentally (or otherwise) determine:
- the resolution of the timers (related to units returned)
- the granularity of the timers (related to minimum increment)
- the overhead of the timer access (related to minimum delta)
- the stability of the timer (both during and after warm up)
- the overflow period of the timer
- anything else you find interesting

Run the actual measurement enough times in a loop to make sure
you avoid distorting your results by the warm up artifacts
of your environment. Things you might encounter:
- thermal throttling changing the speed of your computer during measurement
- power management changing the speed of your computer during measurement
- runtime environment compiling your code during measurement
- ...

If you do not find timers interesting enough, do the same assignment
with any other information source of similar type (for example, the
amount of available system memory, the network traffic volume, and
so on). The most interesting choice will get a bonus point.


### What to Submit

The sources of your implementation, with a script for building the executables where applicable.

The data file with the measurement results you have collected.

A summary `SOLUTION` notebook describing your platform, plotting and giving the results per the list above.

## Solution

### Chosen timers

I've decided to test C/ASM `tsc` and JavaScript's `performance.now()`.

The main reason I am testing `tsc` is because it is a very important hardware timer and I want to get to know it and test it. `performance.now()` seemed like a good balance of using high-level language timer. I am hoping to see some discrepancies between the two.

### Note

Since both timers used are really dependent on the environment used (HW for TSC, HW timer settings and browser used for the `performance.now()`). It is important for text to be relevant to the data to use data gathered from my system. I created a `build.sh` script for my C sources. The HTML files can't be automatically compiled, but they are extremely easy to use.

### Used hardware

I am running all my tests on my private notebook with the following specs.

``` python
!uname -a                               # OS + kernel                                                                                                                      
!lscpu                                  # CPU model, cores, frequency 
```

    Linux schrodlm 6.12.73+deb13-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.12.73-1 (2026-02-17) x86_64 GNU/Linux

    Architecture:                x86_64
      CPU op-mode(s):            32-bit, 64-bit
      Address sizes:             48 bits physical, 48 bits virtual
      Byte Order:                Little Endian
    CPU(s):                      16
      On-line CPU(s) list:       0-15
    Vendor ID:                   AuthenticAMD
      Model name:                AMD Ryzen 7 PRO 5850U with Radeon Graphics
        CPU family:              25
        Model:                   80
        Thread(s) per core:      2
        Core(s) per socket:      8
        Socket(s):               1
        Stepping:                0
        Frequency boost:         enabled
        CPU(s) scaling MHz:      63%
        CPU max MHz:             4507.0000
        CPU min MHz:             400.0000
        BogoMIPS:                3792.81
        Flags:                   fpu vme de pse tsc msr pae mce cx8 apic sep mtrr pg
                                 e mca cmov pat pse36 clflush mmx fxsr sse sse2 ht s
                                 yscall nx mmxext fxsr_opt pdpe1gb rdtscp lm constan
                                 t_tsc rep_good nopl xtopology nonstop_tsc cpuid ext
                                 d_apicid aperfmperf rapl pni pclmulqdq monitor ssse
                                 3 fma cx16 sse4_1 sse4_2 movbe popcnt aes xsave avx
                                  f16c rdrand lahf_lm cmp_legacy svm extapic cr8_leg
                                 acy abm sse4a misalignsse 3dnowprefetch osvw ibs sk
                                 init wdt tce topoext perfctr_core perfctr_nb bpext 
                                 perfctr_llc mwaitx cpb cat_l3 cdp_l3 hw_pstate ssbd
                                  mba ibrs ibpb stibp vmmcall fsgsbase bmi1 avx2 sme
                                 p bmi2 erms invpcid cqm rdt_a rdseed adx smap clflu
                                 shopt clwb sha_ni xsaveopt xsavec xgetbv1 xsaves cq
                                 m_llc cqm_occup_llc cqm_mbm_total cqm_mbm_local use
                                 r_shstk clzero irperf xsaveerptr rdpru wbnoinvd cpp
                                 c arat npt lbrv svm_lock nrip_save tsc_scale vmcb_c
                                 lean flushbyasid decodeassists pausefilter pfthresh
                                 old avic v_vmsave_vmload vgif v_spec_ctrl umip pku 
                                 ospke vaes vpclmulqdq rdpid overflow_recov succor s
                                 mca fsrm debug_swap
    Virtualization features:     
      Virtualization:            AMD-V
    Caches (sum of all):         
      L1d:                       256 KiB (8 instances)
      L1i:                       256 KiB (8 instances)
      L2:                        4 MiB (8 instances)
      L3:                        16 MiB (1 instance)
    NUMA:                        
      NUMA node(s):              1
      NUMA node0 CPU(s):         0-15
    Vulnerabilities:             
      Gather data sampling:      Not affected
      Indirect target selection: Not affected
      Itlb multihit:             Not affected
      L1tf:                      Not affected
      Mds:                       Not affected
      Meltdown:                  Not affected
      Mmio stale data:           Not affected
      Reg file data sampling:    Not affected
      Retbleed:                  Not affected
      Spec rstack overflow:      Mitigation; Safe RET
      Spec store bypass:         Mitigation; Speculative Store Bypass disabled via p
                                 rctl
      Spectre v1:                Mitigation; usercopy/swapgs barriers and __user poi
                                 nter sanitization
      Spectre v2:                Mitigation; Retpolines; IBPB conditional; IBRS_FW; 
                                 STIBP always-on; RSB filling; PBRSB-eIBRS Not affec
                                 ted; BHI Not affected
      Srbds:                     Not affected
      Tsa:                       Vulnerable: Clear CPU buffers attempted, no microco
                                 de
      Tsx async abort:           Not affected
      Vmscape:                   Mitigation; IBPB before exit to userspace

### Used AI

I used Claude Code 2.1.42 with model Opus 4.6.

#### Usages

The way I used it was:

- get familiar with Jupyter notebooks and best practices to use them
  - e.g. *"I am planning to use Jupyter notebooks for writing a small paper about comparing two timers. I am planning to use Python and I want to be able to develop inside the IDE, what are some standard/best practices to use Jupyter in such way?"*
- as fuzzy web searcher to help me get relevant references and to proof informations about the timers from several sources.
  - e.g.: *"Describe how performance.now() works, its abstraction layers, provide resources you used. Try to verify data from multiple sources"*
  - "*How does TSC frequency work on modern vs older CPUs? Provide sources used and verify data from multiple sources"*
- help me with JavaScript syntax and JIT functionality since I was not that familiar.
  - e.g.: *"My overhead measurement returned 0.9ns, this does not make senes to me. Is it possible this is caused by some form of optimization? Try to look for possible JIT optimizations. Provide sources you used"*
- to create the graph for stability of TSC as I was not sure how to visualize data in the best way
  - *"Create a stability graph for TSC timer. Relevant data is located at "sources/stability/stability_data.txt. Let's have a discussion about what would be the best way to visualize data to provide relevant information to the reader"*

### TSC

TSC is a 64-bit monotonically increasing timer that is present on all modern x86 systems. This register can be read using `rdtsc`/`rdtscp` instruction which reads the TSC value into EDX:EAX registers \[1\]. It is highly precise, incrementing with each CPU tick.

#### Behavior

Modern TSC behaves very differently from the original one. TSC before ~2008 was synced with the CPU, meaning it ticked with the frequency of the CPU. This introduced strange scenarios like TSC behaving differently on different processors and with introduction of turbo boost and power saving modes, tsc' frequency was not static even on a single CPU.

Since then, TSC ticks on it own frequency independently on the actual tact of the CPU. \[2\].

My system uses the independent TSC timer:

``` python
!grep -o '\bconstant_tsc\b\|nonstop_tsc\b\|rdtscp\b\|tsc\b' /proc/cpuinfo | sort -u 
```

    constant_tsc
    nonstop_tsc
    rdtscp
    tsc

#### Gotchas

This timer has a number of gotchas that are extremely hard to debug if you are not aware of them. In kernel.org documentation it is described as: "TSC in practice, due to a number of problems, is the most complicated timekeeping device to use." \[2\]

- **Out-of-order execution**: `rdtsc` is not a serializing instruction — CPU may reorder it relative to surrounding code. Use `rdtscp` or `lfence; rdtsc` \[3\]
- **Halted core drift**: Some CPUs (e.g. AMD Turion) advance TSC faster on halted cores servicing cache misses \[2\]
- **Virtualization**: Hypervisors may trap or emulate TSC, adding overhead and inconsistency \[2\]

#### Invoking timer read

As already mentioned the timer can be read with two separate instructions. It's either using `rdtsc` or `rdtscp`. I will be using `rdtscp` since it partially prevents out-of-order execution \[3\].

------------------------------------------------------------------------

### `performance.now()`

`performance.now()` is a high-resolution timing API defined by the W3C \[4\]. The performance.now() method provides a high-resolution timestamp in milliseconds so it is also a monotonic incremental counter.

#### Abstraction layers

This abstraction layer does not have specific clock source, what happens under the hood is dependent on the system used. On Linux, the V8 engine (Chrome) calls `clock_gettime(CLOCK_MONOTONIC)` internally (this can be found in the V8 source code)\[6\], which goes through VDSO to the kernel's selected hardware clock source.

On my system the kernel uses `hpet` (High Precision Event Timer), not tsc, as the clock source. This means `performance.now()` and raw `rdtscp` read two different hardware timers. HPET is accessed using memory-mapping.

``` python
!cat /sys/devices/system/clocksource/clocksource0/current_clocksource                                                                                                                 
!cat /sys/devices/system/clocksource/clocksource0/available_clocksource   
```

    hpet

    hpet acpi_pm 

#### Why test in a browser?

After the Spectre vulnerability, browsers are reducing `performance.now()` precision to prevent some form of an attack \[5\]. Typical resolutions are 5us–100us depending on the browser and its isolation state.

This means the browser intentionally throws away precision — even though it could theoretically provide higher resolution from the underlying hardware timer.

Testing in a browser (rather than Node.js) because:

- Node.js has minimal Spectre mitigations — it would behave nearly identically to C
- The browser is a genuinely different environment as recommended by the assignment

### Assumptions

1.  All tests will be done on a single core.
2.  All tests will be run on the same CPU.
3.  Both timers are monotonic incremental counters
4.  Firefox is the web browser used for `performance.now()` tests

### Empiric testing

#### Timer resolution

Both of these timers have defined theoretical resolution. For the TSC that is harder to grasp since it is not mapped to any timestamp. It's just an monotonic incremental counter. The resolution is by definition 1 tick of the timer clock. To find out what is the resolution in time, we need to find the frequency of that timer.

The core of the frequency test for TSC:

``` cpp
start = __rdtscp(&aux);                                                             
clock_nanosleep(CLOCK_MONOTONIC, 0, &ts, NULL);          
end = __rdtscp(&aux);

uint64_t difference = end - start;
```

``` python
freq_data = {}
with open('source/resolution/frequency_data.txt') as f:
    for line in f:
        key, val = line.strip().split()
        freq_data[key] = float(val)

freq_ghz = freq_data['freq_ghz']
resolution_ns = 1.0 / freq_ghz

print("TSC resolution:")
print(f'  Calibrated frequency:  {freq_data["mean_freq_hz"]:.0f} Hz ({freq_ghz:.6f} GHz)')
print(f'  Max ticks in 1s:       {freq_data["max_ticks_per_sec"]:.0f}')
print(f'  Resolution:            1 tick = {resolution_ns:.3f} ns')
```

    TSC resolution:
      Calibrated frequency:  1896760684 Hz (1.896761 GHz)
      Max ticks in 1s:       1897386322
      Resolution:            1 tick = 0.527 ns

As the data suggests, the frequency for TSC is 1.896849 GHz ~ 1.896 Ghz, which is exactly what I expected since my CPU has a base clock of 1.9 GHz. This small deviation could be attributed to some inprecision caused by `clock_nanosleep`. If we have such a frequency for our timer we can easily find out the resolution which is 0.527 ns as according to the data. So the time resolution of that TSC timer is in nanoseconds.

For `performance.now()` timer this is a bit complex. Since we know that this API is using high precision counter clocks underneath, the resolution should be high. The resolution is in milisecond. The minimum step available is tested in granularity test and based on this and the output from the continuous logging of `performance.now()` the only conclusion is that the resolution is in milliseconds.

#### Granularity

I define granularity as the smallest possible step a timer can take in our environment. We will try to detect smallest possible changes using a large number of samples and trying to find some form of pattern.

The core of the granularity test looks like this:

``` cpp
uint64_t t1 = __rdtscp(&aux);                                                             
uint64_t t2 = __rdtscp(&aux);

uint64_t difference = t2-t1;
```

The results are as follows.

``` python
import numpy as np
import matplotlib.pyplot as plt

data = np.loadtxt('source/granularity/granularity_data.txt', delimiter=',')
ticks = data[:, 0].astype(int)
counts = data[:, 1].astype(int)

mask = counts > 1
fig, ax = plt.subplots(figsize=(10, 5))
ax.bar(ticks[mask], counts[mask], width=2)
ax.set_title('TSC granularity: back-to-back rdtscp delta distribution (1M samples)')
ax.set_xlabel('Delta (ticks)')
ax.set_ylabel('Count')
ax.set_xlim(0, 100)
plt.tight_layout()
plt.show()

for t, c in zip(ticks, counts):
    if c > 1:
        print(f'{t} ticks: {c} occurrences ({c/counts.sum()*100:.2f}%)')
```

![Image](/assets/img/nswi131-01-timers-1.png)

    19 ticks: 58773 occurrences (71.24%)
    38 ticks: 23713 occurrences (28.74%)
    57 ticks: 4 occurrences (0.00%)

From the provided data one instantly see that the smallest granularity we can achieve to differentiate is 19 timer ticks. Every other value recorded is divisible by 19 so we have an simple pattern here. The granularity we work with is 19 ticks. The few outliers can be attributed to interrupt call or a context switch. I will be honest I was expecting a lot of random ticks and not to see such a clear pattern. As timer ticks at the same frequency as the CPU, I was expecting a granularity of 1 tick, but with the instruction overhead of reading the counter that would result in a lot of scaterring. I would guess 19 ticks might actually be the cost of reading the TSC register (overhead). Altough I would not be expecting then that all the recorded ticks would be multiples of 19.

As opposed to this interesting pattern the `performance.now()` is really boring. Due to Spectre mitigations the resolution and the underlying timer granularity is much smaller but browsers deliberately reduce the preciseness to avoid timer attacks. From the parsed data, the granularity is 1 ms.

The test itself is nearly identical for `performance.now()` as it was for TSC with one caveat. It takes a few invokes to actually see the counter increment. The core of the test looks like this:

``` js
let t1 = performance.now();
let t2 = performance.now();

// Keep reading until the value actually changes
while (t2 === t1) {
    t2 = performance.now();
}
```

There is a for loop to ensure we see the counter increment. Result are unsurprising.

``` python
import json

with open('source/granularity/granularity_data.json') as f:                                                                                                                      
    data = json.load(f)
                                                                                                                                                                                
print("performance.now() granularity (100k samples, Firefox):")                                                                                                                
print("-----------------------------------------------------")
for delta, count in data:
    print(f'{delta} ms: {count} occurrences ({count/sum(d[1] for d in data)*100:.1f}%)')
print(f'\nAll samples returned the same delta — granularity is {data[0][0]} ms.')
```

    performance.now() granularity (100k samples, Firefox):
    -----------------------------------------------------
    1 ms: 100000 occurrences (100.0%)

    All samples returned the same delta — granularity is 1 ms.

#### Overhead

The overhead of the timer access was on the TSC was calculated as a side effect during the granularity experiment. It's the time it took to acess the timer.

With `performance.now()` the overhead is expected to be much higher, since the pipeline to actually access the HW timer is much longer. It also depends if any VDSO optimalization are used. To test this we had to tackle the problem of limited precision in the browser. I tried to compensate by using a large sample, which should take a lot of time and averaging it.

This is the code for generating overhead data.

``` js
const start = performance.now();
for (let i = 0; i < N; i++) {                                                                                                                                                         
    results[i] = performance.now();
}
const end = performance.now();
const overhead = (end - start) / N;
```

On my first iteration of the test code, the result I got was suspicious. I got 0.9 ns overhead. That ddin't make any sense. After a short debugging session I reached the conclusion that the for loop was optimized by a JIT compiler. To prevent this I had to create a mock array to fill (`results[]`).

``` python
import numpy as np
import json

# TSC overhead — reuse granularity data (back-to-back rdtscp = overhead measurement)
data = np.loadtxt('source/granularity/granularity_data.txt', delimiter=',')
ticks = data[:, 0].astype(int)
counts = data[:, 1].astype(int)

total_samples = counts.sum()
weighted_avg = np.sum(ticks * counts) / total_samples
min_ticks = ticks[0]

TSC_FREQ_GHZ = 1.896849
ns_per_tick = 1.0 / TSC_FREQ_GHZ

print("TSC overhead (from granularity data, 1M samples):")
print("-------------------------------------------------")
print(f'Min (best case):     {min_ticks} ticks  ({min_ticks * ns_per_tick:.1f} ns)')
print(f'Weighted average:    {weighted_avg:.1f} ticks  ({weighted_avg * ns_per_tick:.1f} ns)')

# performance.now() overhead from overhead.html measurement
with open('source/overhead/overhead_data.json') as f:
    overhead = json.load(f)

print(f'\nperformance.now() overhead ({overhead["N"]} samples, Firefox):')
print("-------------------------------------------------")
print(f'Average:             {overhead["overhead_ms"]} ms  ({overhead["overhead_us"]:.1f} μs)')
print(f'\nperformance.now() is ~{overhead["overhead_us"] * 1000 / (weighted_avg * ns_per_tick):.0f}x slower than TSC (on average)')
```

    TSC overhead (from granularity data, 1M samples):
    -------------------------------------------------
    Min (best case):     19 ticks  (10.0 ns)
    Weighted average:    26.0 ticks  (13.7 ns)

    performance.now() overhead (1000000 samples, Firefox):
    -------------------------------------------------
    Average:             0.001381 ms  (1.4 μs)

    performance.now() is ~101x slower than TSC (on average)

#### Stability

This is the test to figure out how stable are the timers. The goal is to figure out if there even is a wamp-up phase before the caches reach the optimal state for timers to be read as fast as possible. Since TSC reading is an intrinsic function that translated straight to the CPU instruction I am guessing that TSC reading will be very stable from the get go.

The core testing idea was again a loop of subsequent calls of the TSC read:

``` cpp
for(int i = 0; i < N; i++ ) {
    t1 = __rdtscp(&aux);                                                             
    t2 = __rdtscp(&aux);
}
```

``` python
import numpy as np
import matplotlib.pyplot as plt

data = np.loadtxt('source/stability/stability_data.txt')

warmup = data[:1000]
mid = len(data) // 2
post = data[mid:mid+1000]

fig, axes = plt.subplots(1, 2, figsize=(14, 5), sharey=True)

axes[0].plot(warmup, linewidth=0.5)
axes[0].set_title('Warm-up phase (first 1000 accesses)')
axes[0].set_xlabel('Access index')
axes[0].set_ylabel('Delta (ticks)')
axes[0].set_ylim(0, 100)

axes[1].plot(post, linewidth=0.5)
axes[1].set_title(f'Post warm-up (samples {mid}–{mid+1000})')
axes[1].set_xlabel('Access index')
axes[1].set_ylim(0, 100)

plt.tight_layout()
plt.show()

# Compare statistics
print(f'{"":>25} {"Warm-up (0-1000)":>20} {"Post warm-up":>20}')
print(f'{"Median":>25} {np.median(warmup):>20.0f} {np.median(post):>20.0f}')
print(f'{"Mean":>25} {np.mean(warmup):>20.2f} {np.mean(post):>20.2f}')
print(f'{"Std":>25} {np.std(warmup):>20.2f} {np.std(post):>20.2f}')
print(f'{"Min":>25} {np.min(warmup):>20.0f} {np.min(post):>20.0f}')
print(f'{"Max":>25} {np.max(warmup):>20.0f} {np.max(post):>20.0f}')
print(f'{"Outliers (>50 ticks)":>25} {np.sum(warmup > 50):>20} {np.sum(post > 50):>20}')
print(f'{"Outliers (>100 ticks)":>25} {np.sum(warmup > 100):>20} {np.sum(post > 100):>20}')
```

![Image](/assets/img/nswi131-01-timers-2.png)

                                  Warm-up (0-1000)         Post warm-up
                       Median                   38                   38
                         Mean                33.61                31.52
                          Std                 8.01                 9.01
                          Min                   19                   19
                          Max                   38                   38
         Outliers (>50 ticks)                    0                    0
        Outliers (>100 ticks)                    0                    0

From this result I think it is safe to say that the TSC timer is very stable. Warm-up does have nearly identical performance to the same sample size much later during the access loop. Standard deviation seems higher but I guess this could be attributed to some caching at the start.

As for warm-up phase of the `performance.now()` timer. There is a big problem with the browser's decreasing precision as seen from my previous tests. I tried some approaches but I was not able to get any meaningful data. The granularity is just too big to look for a warmp up phase since I need a lot of calls to calculate the average, but JIT optimizations and caches start to manifest much earlier. So in the big scheme of things it does not make much difference. There is probably some way to go around it, I just couldn't figure out what. The best approach would be to get rid of the spectre mitigations but that would warrant a change of environment (node.js). That would beat the idea of my testing so I did not do that.

#### Overflow period

How long does it take the timer to overflow. The theory for TSC is pretty simple. We have a 64-bit register that increasing at 1.9 Ghz frequency. This means we add 1 900 000 000 to the counter every single second. To overflow this timer it would take 9,708,812,670 s ~ 161,813,544 min ~ 2,696,892 h ~ 112,370.5 days. I will probably pass on testing that.

As for `performance.now()` timer. It return a type of `DOMHighResTimeStamp` which is just an alias for `number` primitive. This primite represents a 64-bit float as per IEEE 754 specification. This means that mantissa (the actual digits) is 52 bits plus 1 implicit bit, so 2^53/1000 s = 9,007,199,254,740 s ~ 104,249,991 days and I am not planning on testing that either.

I feel like this does not really warrant a test since it's simple math and it's clear these two timers we designed to avoid overflow during their uptime.

------------------------------------------------------------------------

\[1\]: [RDTSC — Read Time-Stamp Counter](https://www.felixcloutier.com/x86/rdtsc)

\[2\]: [kernel.org](https://www.kernel.org/doc/html/v5.8/virt/kvm/timekeeping.html)

\[3\]: [Intel, "How to Benchmark Code Execution Times on Intel IA-32 and IA-64 Instruction Set Architectures"](https://github.com/tpn/pdfs/blob/master/How%20to%20Benchmark%20Code%20Execution%20Times%20on%20Intel%20IA-32%20and%20IA-64%20Instruction%20Set%20Architectures%20-%20September,%202010%20(324264-001).pdf)

\[4\]: [MDN - Performance.now()](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now)

\[5\]: [MDN - High precision timing](https://developer.mozilla.org/en-US/docs/Web/API/Performance_API/High_precision_timing)

\[6\]: [V8 source - `TimeTicks::Now()` calls `clock_gettime(CLOCK_MONOTONIC)`](https://github.com/v8/v8/blob/master/src/base/platform/time.cc)

## Feedback

- Your results in the granularity test of `rdtscp` are interesting.
  I would expect at least some of the higher deltas you report to
  not be multiples of 19, yet they all are.

  Since I also have AMD Ryzen in my desktop, I've tried your code, and
  all deltas I saw were a multiple of 37. When using `rdtsc` instead,
  there are also deltas of 1 and 36, but the rest is again multiples
  of 37.

  The effect is not present on an Intel processor I also tried.

  My hypothesis is, the reference clock that TSC uses internally is
  at something like 100MHz on my machine, possibly similar on yours,
  and each tick increments TSC by a constant greater than one. The
  1 with `rdtsc` is possibly a hack to avoid two `rdtsc` reads
  returning the same number. Still, nice observation :-) (+1)

  By the way, you use `uint16_t` in your map and have 1000000 iterations,
  which is risky. Your total count from `granularity_data.txt` only sums
  to 82496, which means your counters were overflowing. This impacts
  your overhead computation. (-1)
