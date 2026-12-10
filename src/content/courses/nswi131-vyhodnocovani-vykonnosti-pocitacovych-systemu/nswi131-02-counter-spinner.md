---
lang: en
title: "NSWI131 02 counter spinner"
---
# Spin Hardware Counters

## Assignment

### Overview

Write code that generates specific counter events as frequently as possible.

We have prepared a harness for your code that collects the counter values and computes a score.
The score is the number of instructions executed to fire one event, lower is better.
The best score in each event category will receive a grading bonus :-)

Since counter availability is platform dependent, you need to tailor the counter choice to your platform.
The following list refers to counters available in the student lab, pick at least 3 counters from
different rows, or their reasonable equivalens on different platforms:

- A counter for some special subset of instructions (vectorized, floating point ...) such as `INST_RETIRED:X87'
- A counter for some branch misprediction event, such as `PAPI_BR_MSP`
- A counter for some data cache miss event, such as `PAPI_L3_TCM`
- A counter for some address cache miss event, such as `PAPI_TLB_DM` or `PAPI_TLB_IM`
- A counter for some interesting operating system event, such as
  `perf::PERF_COUNT_SW_PAGE_FAULTS`
  or `perf::PERF_COUNT_SW_CPU_MIGRATIONS`
  or `perf::PERF_COUNT_SW_CONTEXT_SWITCHES`

### Example

Assume you want to generate the `PAPI_LD_INS` event, which counts the load instructions.
Start by inheriting from the `workload` class and overriding the `execute ()` method.
The new method will obviously need to load data, standard variable accesses should
do the trick.

#### C++

```cpp
#include <stdlib.h>
#include "harness.h"

volatile int var1 = 1;
volatile int var2 = 2;
volatile int var3 = 3;
volatile int var4 = 4;
volatile int var5 = 5;
volatile int var6 = 6;

class load_instructions : public workload {
public:
    int execute() {
        return (var1 + var2 + var3 + var4 + var5 + var6);
    }
};

int main () {
    harness_init ();
    harness_run (new load_instructions (), "PAPI_LD_INS");
    harness_done();
    return (0);
}

```

#### Java

```java
public class LoadInstructions extends Workload {
    public static volatile int VAR1 = 1;
    public static volatile int VAR2 = 2;
    public static volatile int VAR3 = 3;
    public static volatile int VAR4 = 4;
    public static volatile int VAR5 = 5;
    public static volatile int VAR6 = 6;

    @Override
    public int execute() {
        return (VAR1 + VAR2 + VAR3 + VAR4 + VAR5 + VAR6);
    }
}
```

### Internals

The actual measurement is implemented as follows:

```pseudo
for i in 1..10000:
    start-counters ()
    for j in 1..1000
        workload.execute ()
    done
    stop-and-store-counters ()
done
```

Please make sure your solution completes in reasonable time (at most seconds).

### Debugging

You may observe a situation where a counter reported as available by PAPI will not work.
Should this happen, please replace the PAPI counter in question with a native counter of
similar semantics (for example use `FP_ARITH:SCALAR_SINGLE` instead of `PAPI_SP_OPS`) and
mention the issue in `SOLUTION.md`.

### Plotting

```shell
Rscript counter-spinner-plot.r out.csv out.pdf
```


### What to Submit

Your `workload` classes, with a script for building the executable.

The data file with the measurement results you have collected, and the PDF report.

A summary `SOLUTION` document describing your platform and the rationale behind your workloads.

## Solution

To be able to run the provided script I had to grant PAPI a permissin to access hardware performance counters. It was a command `sudo sh -c 'echo 0 > /proc/sys/kernel/perf_event_paranoid'`. Without it sadly, the available PAPI counter won't show.

#### Used hardware and available PAPI counters

``` python
!papi_avail
```

    Available PAPI preset and user defined events plus hardware information.
    --------------------------------------------------------------------------------
    PAPI version             : 7.1.0.0
    Operating system         : Linux 6.12.73+deb13-amd64
    Vendor string and code   : AuthenticAMD (2, 0x2)
    Model string and code    : AMD Ryzen 7 PRO 5850U with Radeon Graphics (80, 0x50)
    CPU revision             : 0.000000
    CPUID                    : Family/Model/Stepping 25/80/0, 0x19/0x50/0x00
    CPU Max MHz              : 4507
    CPU Min MHz              : 400
    Total cores              : 16
    SMT threads per core     : 2
    Cores per socket         : 8
    Sockets                  : 1
    Cores per NUMA region    : 16
    NUMA regions             : 1
    Running in a VM          : no
    Number Hardware Counters : 5
    Max Multiplex Counters   : 384
    Fast counter read (rdpmc): yes
    --------------------------------------------------------------------------------

    ********************************************************************************
      PAPI Preset Events
    ********************************************************************************
        Name        Code    Avail Deriv Description (Note)
    PAPI_L1_DCM  0x80000000  Yes   No   Level 1 data cache misses
    PAPI_L1_ICM  0x80000001  No    No   Level 1 instruction cache misses
    PAPI_L2_DCM  0x80000002  Yes   No   Level 2 data cache misses
    PAPI_L2_ICM  0x80000003  Yes   No   Level 2 instruction cache misses
    PAPI_L3_DCM  0x80000004  No    No   Level 3 data cache misses
    PAPI_L3_ICM  0x80000005  No    No   Level 3 instruction cache misses
    PAPI_L1_TCM  0x80000006  No    No   Level 1 cache misses
    PAPI_L2_TCM  0x80000007  No    No   Level 2 cache misses
    PAPI_L3_TCM  0x80000008  No    No   Level 3 cache misses
    PAPI_CA_SNP  0x80000009  No    No   Requests for a snoop
    PAPI_CA_SHR  0x8000000a  No    No   Requests for exclusive access to shared cache line
    PAPI_CA_CLN  0x8000000b  No    No   Requests for exclusive access to clean cache line
    PAPI_CA_INV  0x8000000c  No    No   Requests for cache line invalidation
    PAPI_CA_ITV  0x8000000d  No    No   Requests for cache line intervention
    PAPI_L3_LDM  0x8000000e  No    No   Level 3 load misses
    PAPI_L3_STM  0x8000000f  No    No   Level 3 store misses
    PAPI_BRU_IDL 0x80000010  No    No   Cycles branch units are idle
    PAPI_FXU_IDL 0x80000011  No    No   Cycles integer units are idle
    PAPI_FPU_IDL 0x80000012  No    No   Cycles floating point units are idle
    PAPI_LSU_IDL 0x80000013  No    No   Cycles load/store units are idle
    PAPI_TLB_DM  0x80000014  Yes   No   Data translation lookaside buffer misses
    PAPI_TLB_IM  0x80000015  Yes   Yes  Instruction translation lookaside buffer misses
    PAPI_TLB_TL  0x80000016  No    No   Total translation lookaside buffer misses
    PAPI_L1_LDM  0x80000017  No    No   Level 1 load misses
    PAPI_L1_STM  0x80000018  No    No   Level 1 store misses
    PAPI_L2_LDM  0x80000019  No    No   Level 2 load misses
    PAPI_L2_STM  0x8000001a  No    No   Level 2 store misses
    PAPI_BTAC_M  0x8000001b  No    No   Branch target address cache misses
    PAPI_PRF_DM  0x8000001c  No    No   Data prefetch cache misses
    PAPI_L3_DCH  0x8000001d  No    No   Level 3 data cache hits
    PAPI_TLB_SD  0x8000001e  No    No   Translation lookaside buffer shootdowns
    PAPI_CSR_FAL 0x8000001f  No    No   Failed store conditional instructions
    PAPI_CSR_SUC 0x80000020  No    No   Successful store conditional instructions
    PAPI_CSR_TOT 0x80000021  No    No   Total store conditional instructions
    PAPI_MEM_SCY 0x80000022  No    No   Cycles Stalled Waiting for memory accesses
    PAPI_MEM_RCY 0x80000023  No    No   Cycles Stalled Waiting for memory Reads
    PAPI_MEM_WCY 0x80000024  No    No   Cycles Stalled Waiting for memory writes
    PAPI_STL_ICY 0x80000025  No    No   Cycles with no instruction issue
    PAPI_FUL_ICY 0x80000026  No    No   Cycles with maximum instruction issue
    PAPI_STL_CCY 0x80000027  No    No   Cycles with no instructions completed
    PAPI_FUL_CCY 0x80000028  No    No   Cycles with maximum instructions completed
    PAPI_HW_INT  0x80000029  No    No   Hardware interrupts
    PAPI_BR_UCN  0x8000002a  Yes   Yes  Unconditional branch instructions
    PAPI_BR_CN   0x8000002b  Yes   No   Conditional branch instructions
    PAPI_BR_TKN  0x8000002c  Yes   Yes  Conditional branch instructions taken
    PAPI_BR_NTK  0x8000002d  Yes   Yes  Conditional branch instructions not taken
    PAPI_BR_MSP  0x8000002e  Yes   No   Conditional branch instructions mispredicted
    PAPI_BR_PRC  0x8000002f  Yes   Yes  Conditional branch instructions correctly predicted
    PAPI_FMA_INS 0x80000030  No    No   FMA instructions completed
    PAPI_TOT_IIS 0x80000031  No    No   Instructions issued
    PAPI_TOT_INS 0x80000032  Yes   No   Instructions completed
    PAPI_INT_INS 0x80000033  No    No   Integer instructions
    PAPI_FP_INS  0x80000034  Yes   No   Floating point instructions
    PAPI_LD_INS  0x80000035  No    No   Load instructions
    PAPI_SR_INS  0x80000036  No    No   Store instructions
    PAPI_BR_INS  0x80000037  Yes   No   Branch instructions
    PAPI_VEC_INS 0x80000038  Yes   No   Vector/SIMD instructions (could include integer)
    PAPI_RES_STL 0x80000039  No    No   Cycles stalled on any resource
    PAPI_FP_STAL 0x8000003a  No    No   Cycles the FP unit(s) are stalled
    PAPI_TOT_CYC 0x8000003b  Yes   No   Total cycles
    PAPI_LST_INS 0x8000003c  No    No   Load/store instructions completed
    PAPI_SYC_INS 0x8000003d  No    No   Synchronization instructions completed
    PAPI_L1_DCH  0x8000003e  No    No   Level 1 data cache hits
    PAPI_L2_DCH  0x8000003f  Yes   No   Level 2 data cache hits
    PAPI_L1_DCA  0x80000040  Yes   No   Level 1 data cache accesses
    PAPI_L2_DCA  0x80000041  No    No   Level 2 data cache accesses
    PAPI_L3_DCA  0x80000042  No    No   Level 3 data cache accesses
    PAPI_L1_DCR  0x80000043  No    No   Level 1 data cache reads
    PAPI_L2_DCR  0x80000044  Yes   No   Level 2 data cache reads
    PAPI_L3_DCR  0x80000045  No    No   Level 3 data cache reads
    PAPI_L1_DCW  0x80000046  No    No   Level 1 data cache writes
    PAPI_L2_DCW  0x80000047  No    No   Level 2 data cache writes
    PAPI_L3_DCW  0x80000048  No    No   Level 3 data cache writes
    PAPI_L1_ICH  0x80000049  No    No   Level 1 instruction cache hits
    PAPI_L2_ICH  0x8000004a  Yes   No   Level 2 instruction cache hits
    PAPI_L3_ICH  0x8000004b  No    No   Level 3 instruction cache hits
    PAPI_L1_ICA  0x8000004c  No    No   Level 1 instruction cache accesses
    PAPI_L2_ICA  0x8000004d  Yes   No   Level 2 instruction cache accesses
    PAPI_L3_ICA  0x8000004e  No    No   Level 3 instruction cache accesses
    PAPI_L1_ICR  0x8000004f  No    No   Level 1 instruction cache reads
    PAPI_L2_ICR  0x80000050  Yes   No   Level 2 instruction cache reads
    PAPI_L3_ICR  0x80000051  No    No   Level 3 instruction cache reads
    PAPI_L1_ICW  0x80000052  No    No   Level 1 instruction cache writes
    PAPI_L2_ICW  0x80000053  No    No   Level 2 instruction cache writes
    PAPI_L3_ICW  0x80000054  No    No   Level 3 instruction cache writes
    PAPI_L1_TCH  0x80000055  No    No   Level 1 total cache hits
    PAPI_L2_TCH  0x80000056  No    No   Level 2 total cache hits
    PAPI_L3_TCH  0x80000057  No    No   Level 3 total cache hits
    PAPI_L1_TCA  0x80000058  No    No   Level 1 total cache accesses
    PAPI_L2_TCA  0x80000059  No    No   Level 2 total cache accesses
    PAPI_L3_TCA  0x8000005a  No    No   Level 3 total cache accesses
    PAPI_L1_TCR  0x8000005b  No    No   Level 1 total cache reads
    PAPI_L2_TCR  0x8000005c  No    No   Level 2 total cache reads
    PAPI_L3_TCR  0x8000005d  No    No   Level 3 total cache reads
    PAPI_L1_TCW  0x8000005e  No    No   Level 1 total cache writes
    PAPI_L2_TCW  0x8000005f  No    No   Level 2 total cache writes
    PAPI_L3_TCW  0x80000060  No    No   Level 3 total cache writes
    PAPI_FML_INS 0x80000061  Yes   No   Floating point multiply instructions
    PAPI_FAD_INS 0x80000062  Yes   No   Floating point add instructions
    PAPI_FDV_INS 0x80000063  Yes   No   Floating point divide instructions
    PAPI_FSQ_INS 0x80000064  Yes   No   Floating point square root instructions
    PAPI_FNV_INS 0x80000065  No    No   Floating point inverse instructions
    PAPI_FP_OPS  0x80000066  Yes   No   Floating point operations
    PAPI_SP_OPS  0x80000067  No    No   Floating point operations; optimized to count scaled single precision vector operations
    PAPI_DP_OPS  0x80000068  No    No   Floating point operations; optimized to count scaled double precision vector operations
    PAPI_VEC_SP  0x80000069  No    No   Single precision vector/SIMD instructions
    PAPI_VEC_DP  0x8000006a  No    No   Double precision vector/SIMD instructions
    PAPI_REF_CYC 0x8000006b  No    No   Reference clock cycles
    --------------------------------------------------------------------------------
    Of 108 possible events, 27 are available, of which 5 are derived.

### Used AI

I used Claude Code with model Opus 4.6.

#### Usages

- Help with Makefile setup -- automating builds for multiple test binaries, output directories, R script plotting, and assembly generation
- Explaining the harness code -- understanding what outer/inner loops do, how the R script computes the score, what the CSV columns mean
- Debugging PAPI issues -- figuring out that `perf_event_paranoid` needed to be set, and that `papi-tools` package was needed for `papi_avail`
- Understanding compiler output -- analyzing generated assembly to explain why `divps` (SIMD) vs `divss` (scalar) were emitted and how that affects the ratio
- Explaining why template/fold implementations performed worse than hardcoded (cross-iteration data dependencies prevent auto-vectorization)
- Creating the comparison graphs from CSV data using matplotlib
- General C++ questions -- `consteval` vs `constexpr`, integer overflow in constant expressions, `.clang-format` configuration

------------------------------------------------------------------------

#### Floating point instruction counter

**Source files:** fp_counter_hardcode.cpp \| fp_counter_template_fold.cpp \| fp_counter_inline_fold.cpp

I was thinking about the most optimal way to stack floating point operations without unnecessary overhead. I knew I wanted to use several different runtime values so that compiler could not predict how the next operation would look like and no easy pattern would show up. Other thing I deeemed necessary was to have all these values close to each other so they could be loaded with less instructions. This resulted in the simple idea that I wanted to use static array.

``` cpp
    float r[10] = {0};
```

Other necessary step was to initialize these values. To be again as unpredictable as possible I used pseudo random generator.

``` cpp
    srand (static_cast <unsigned> (time(0)));
    // Source - https://stackoverflow.com/a/686373
    // Posted by John Dibling, modified by community. See post 'Timeline' for change history
    // Retrieved 2026-03-28, License - CC BY-SA 3.0
    for(int i = 0; i < 10; i++) {
        r[i] = static_cast <float> (rand()) / static_cast <float> (RAND_MAX);
    }
```

Now the natural next step was to do operations on these values. The idea was to chain these instructions. The first draft looked something like this:

``` cpp
    int execute () override {
            for(int i = 0; i < ARR_SIZE; i++) {
                r[i] = r[0] + r[1] + r[2] + r[3] + r[4] + r[5] + r[6] + r[7] + r[8] + r[9]
            }
        return 0; 
    }
```

This worked pretty nice and I got to around 0.6 ratio. This was not good enough for me so I started experimenting. I tried different operations and surprisingly. They behaved very differently in terms of ratio. The operation that generated the best ratio was `/` operation. I am not sure why. It generated `divss` instructions which are floating point operations and also move operations. The ratio I reached was 0.9.

Next logical step was to try and pass in as much elements from the array as possible. I tried template folding.

``` cpp
consteval int pseudo_rand(unsigned seed) {
    return ((seed * 1103515245u + 12345u) >> 16) % 10;
}

template<int N>
struct FPChain {
    static float apply(float *r, float val) {
        return FPChain<N-1>::apply(r, val OP r[pseudo_rand(N)]);
    }
};
template<>
struct FPChain<0> {
    static float apply(float *r, float val) {
        return val;
    }
};

class fp_instructions : public workload {
public:
    const char *name () override { return "floating_point_instructions"; }
    int execute () override {
            for(int i = 0; i < ARR_SIZE; i++) {
                r[i] = FPChain<10>::apply(r, r[i]);
            }
        return 0; 
    }
...
```

, but it seemed to have made the ratio worse and with growing number of array elements we operated on, the ratio was actually getting worse. I tried another approach which was C++17 inline folding.

``` cpp
consteval int pseudo_rand(unsigned long seed, const unsigned long modulo = 10) {
	return ((seed * 1103515245u + 12345u) >> 16) % modulo;
}

template <size_t N, size_t... Is>
__attribute__((always_inline)) inline float
apply_fold(float *r, float val, std::index_sequence<Is...>) {
	return (val / ... / r[pseudo_rand(N - Is)]);
}

class fp_instructions : public workload {
  public:
	const char *name() override { return "floating_point_instructions"; }
	int execute() override {
		for (int i = 0; i < ARR_SIZE; i++) {
			r[i] = apply_fold<10>(r, r[i], std::make_index_sequence<10>{});
		}
		return 0;
	}
...
```

That had a better ratio reaching around 0.93 but still not close to the original hardcoded code and I saw the same pattern of actually losing ratio with growing number of provided array elements. On 100 elements ratio was ~ 0.8. I have no clue why this is. I would suspect some form of drainage of registers and having to emmit some loading operations sometimes thus kinda skewing the ratio. I am not sure.

When checking the ASM output I noticed that hardcoded implementation emitted a `divps` instruction. This instruction is a vectorized (SIMD) instruction and it seems that even though it's counted as 1 instruction, it emitts 4 floating point operations events. I noticed this instruction was emitted the most when I did operations on the same elements:

``` cpp
int execute() override {
    for (int i = 0; i < ARR_SIZE; i++) {
        r[i] = r[i] OP r[5] OP r[5] OP r[5] OP r[5] OP r[5] OP r[5] OP
            r[5] OP r[5] OP r[5] OP r[5] OP r[5] OP r[5] OP r[5] OP r[5] OP
                r[5] OP r[5] OP r[5] OP r[5] OP r[5] OP r[5];
    }
    return 0;
}
```

This allowed me to reach the ratio of 1.78. First let's look at the indexes that were pseudo random generated.

``` python
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

# Load all CSVs
impls = {
    'Template fold': 'cpp/out/fp_counter_template_fold.csv',
    'Inline fold': 'cpp/out/fp_counter_inline_fold.csv',
    'Hardcoded (same idx)': 'cpp/out/fp_counter_hardcode.csv',
}

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))

# --- Bar chart: mean ratio comparison ---
names = []
ratios = []
for label, path in impls.items():
    df = pd.read_csv(path)
    work = df[df['type'] == 'work']
    # Use last 10% like the R script
    n = len(work)
    last_tenth = work.iloc[int(0.9 * n):]
    ratio = (last_tenth['events'] / last_tenth['instructions']).mean()
    names.append(label)
    ratios.append(ratio)

colors = ['#e74c3c', '#3498db', '#2ecc71']
bars = ax1.bar(names, ratios, color=colors, edgecolor='black', linewidth=0.5)
ax1.set_ylabel('FP events / instructions')
ax1.set_title('FP ops ratio by implementation')
ax1.axhline(y=1.0, color='gray', linestyle='--', alpha=0.5, label='1:1 ratio')
ax1.legend()
for bar, ratio in zip(bars, ratios):
    ax1.text(bar.get_x() + bar.get_width()/2, bar.get_height() + 0.02,
             f'{ratio:.3f}', ha='center', va='bottom', fontweight='bold')

# --- Line chart: ratio over time for all three ---
for (label, path), color in zip(impls.items(), colors):
    df = pd.read_csv(path)
    work = df[df['type'] == 'work']
    ratio = work['events'] / work['instructions']
    ax2.plot(ratio.values, label=label, color=color, alpha=0.7, linewidth=0.8)

ax2.set_xlabel('Sample index')
ax2.set_ylabel('FP events / instructions')
ax2.set_title('FP ops ratio over time')
ax2.legend()
ax2.axhline(y=1.0, color='gray', linestyle='--', alpha=0.5)

plt.tight_layout()
plt.show()
```

![Image](/assets/img/nswi131-02-counter-spinner-1.png)

##### Why do they differ?

Both template folding and inline folding use pseudo-random indexes that differ per loop iteration. This creates cross-iteration data dependencies — iteration `i+1` reads from `r[j]` which may have been written by iteration `i`. The compiler cannot prove the iterations are independent, so it falls back to scalar `divss` instructions (one division at a time). That's atleast what I think might be happening.

The hardcoded version uses the same indexes for every iteration (`r[5] OP r[5] OP r[5]...`). Since every iteration accesses the same elements, the compiler can prove there are no cross-iteration conflicts (or at least that the pattern is uniform) and auto-vectorizes the loop using `divps` — a SIMD instruction that performs 4 single-precision divisions in one instruction. PAPI counts this as 4 FP operations but only 1 instruction, making the ratio above 1.0.

To conclude I think that pseudo-random indexes prevent SIMD vectorization, same indexes enable it. I have no explanation as to why the template folding has a lot worse ratio that the inline folding. My guess is it has to do something with unrolling the template. Maybe some parts are not inlined and emmit "useless" instructions.

------------------------------------------------------------------------

#### L1 cache misses

Let's first look at how my caches look:

**Source files:** l1_misses_counter_iteration.cpp \| l1_misses_counter_iteration_random.cpp \| l1_misses_counter_pointer_chasing.cpp \| l1_misses_counter_pointer_chasing_unrolled.cpp

``` python
!lscpu | grep L1
!getconf LEVEL1_DCACHE_LINESIZE
```

    L1d cache:                               256 KiB (8 instances)
    L1i cache:                               256 KiB (8 instances)
    Vulnerability L1tf:                      Not affected

    64

This means that we have 8 individual L1d caches. One for each core with the size of 32 KiB. I tried to target them with the most straigh-forward approach. Allocate a big enough chunk of memory to be able to jump just out of the current cache line.

``` cpp
#define ARR_SIZE (1 << 20) // 1M ints = 4MB, well beyond L1
#define STRIDE 16          // 16 ints = 64 bytes = 1 cache line

class l1_cache_misses : public workload {
  public:
	const char *name() override { return "l1_cache_misses"; }
	int execute() override {
		uint32_t sum = 0;
		for (size_t i = 0; i < 10000; i += STRIDE) {
			sum += arr[i];
		}
		return sum;
	}
...
}
```

This resulted in 0.22 ratio of L1 misses to total instruction count. For every five instructions we got a cache miss. That's not bad, but I feel like I can do better. I can think of two improvements. Unrolling the loop, which results in multiple memory access instructions per iteration which will reduce the loop overhead.

``` cpp
int execute() override {
    uint32_t sum;
    for (size_t i = 0; i < 10000; i += STRIDE * 8) {
        sum += arr[i] + arr[i + STRIDE] + arr[i + STRIDE*2] + arr[i + STRIDE*3]                                                                                                       
            + arr[i + STRIDE*4] + arr[i + STRIDE*5] + arr[i + STRIDE*6] + arr[i + STRIDE*7];                                                                                         
    }
    return sum;
}
```

And it really does improve the situation by a lot. We get to 0.65 ratio. Another improvement that could be made is doing random access pattern, the instruction prefetcher/branch prediction could potentially see our patterns of constant jumps. I tried to implement a random access pattern with loop unrolling only to find that it did not improve anything, rather it got worse because I had an access to the pattern array. The ratio was 0.57. This means that random access pattern did not really have any effect meaning prefetcher probably did not recognize the pattern. I expected it would. In conclusion the max ratio reached by using this approach was 0.65.

I was looking on the internet to find out how I could potentially improve this ratio. I found this [blog post](https://arshsharma.in/blog_pages/ptr_chase/index.html). It is supposed to be a warning not to use a technique called pointer chasing, but for my goal, this looked like the optimal way to go about it. Pointer chasing occurs when you follow a chain of pointers to access data, where each pointer dereference depends on the result of the previous one. This creates a sequential dependency that prevents the CPU from parallelizing memory accesses. This results in:

1.  Cache Misses: Each pointer dereference can cause a cache miss
2.  Memory Latency: Sequential dependencies prevent prefetching
3.  Branch Prediction: Unpredictable pointer chains hurt branch prediction
4.  Pipeline Stalls: CPU pipeline stalls waiting for memory

So I implemented this approach. The idea is to treat a large array as a linked list where each node sits on a different cache line. In `before()`, we divide the array into cache-line-sized slots and shuffle them into a random cycle:

``` cpp
#define CACHE_LINE_SIZE 64
#define PTRS_PER_LINE (CACHE_LINE_SIZE / sizeof(void*)) // 8 on 64-bit

// arr[0..7] = cache line 0, arr[8..15] = cache line 1, etc.
// Link each cache line to the next one in a random order:
for (int i = 0; i < NUM_LINES - 1; i++) {
    arr[indices[i] * PTRS_PER_LINE] = &arr[indices[i+1] * PTRS_PER_LINE];
}
arr[indices[NUM_LINES - 1] * PTRS_PER_LINE] = &arr[indices[0] * PTRS_PER_LINE];
```

Each cache line stores a pointer to the start of the next random cache line. Then `execute()` simply chases the pointer chain -- each dereference (`p = *p`) is a single `mov` instruction that loads from a random location, guaranteeing an L1 miss every time. The CPU cannot prefetch because it doesn't know the next address until the current load completes.

``` cpp
int execute() override {
    void **p = head;
    for (int i = 0; i < 10000; i++) {
        p = (void **)*p; p = (void **)*p;
        p = (void **)*p; p = (void **)*p;
        p = (void **)*p; p = (void **)*p;
        p = (void **)*p; p = (void **)*p;
    }
    return static_cast<int>(reinterpret_cast<uintptr_t>(p));
}
```

When testing this, the ratio instantly improved to 0.8, but this approach seemed even more optimal so I expected more. The only overhead we've got is for loop overhead which I tracked to be three instructions:

- `add ecx, 1` (loop increment)
- `cmp ecx, 10000` (loop exit check)
- `jl loop_start` (loop branch) All of these will always be hit by L1 cache, atleast that's what I would expect. To test this theory I tried to reimplement this approach with (pretty ugly) macro magic to unroll most of the for loop.

``` cpp
#define CHASE1 p = (void **)*p;
#define CHASE8 CHASE1 CHASE1 CHASE1 CHASE1 CHASE1 CHASE1 CHASE1 CHASE1
#define CHASE64 CHASE8 CHASE8 CHASE8 CHASE8 CHASE8 CHASE8 CHASE8 CHASE8
#define CHASE512 CHASE64 CHASE64 CHASE64 CHASE64 CHASE64 CHASE64 CHASE64 CHASE64
```

and the execute function for loop was just replaced with:

``` cpp
for (int i = 0; i < 200; i++) {
    CHASE512
}
```

It achieved my final best ratio of ~0.996. Let's take a look at the final results:

``` python
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

impls = {
    'Sequential\nstride + unroll': 'cpp/out/l1_misses_counter_iteration.csv',
    'Pointer\nchasing': 'cpp/out/l1_misses_counter_pointer_chasing.csv',
    'Pointer chasing\n+ unroll': 'cpp/out/l1_misses_counter_pointer_chasing_unrolled.csv',
}

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))

# --- Bar chart ---
names, ratios = [], []
colors = ['#e74c3c', '#3498db', '#2ecc71']
for label, path in impls.items():
    df = pd.read_csv(path)
    work = df[df['type'] == 'work']
    n = len(work)
    last_tenth = work.iloc[int(0.9 * n):]
    ratio = (last_tenth['events'] / last_tenth['instructions']).mean()
    names.append(label)
    ratios.append(ratio)

bars = ax1.bar(names, ratios, color=colors, edgecolor='black', linewidth=0.5)
ax1.set_ylabel('L1 cache misses / instructions')
ax1.set_title('L1 cache miss ratio by approach')
ax1.set_ylim(0, 1.1)
ax1.axhline(y=1.0, color='gray', linestyle='--', alpha=0.5, label='1:1 (every instruction misses)')
ax1.legend(fontsize=8)
for bar, ratio in zip(bars, ratios):
    ax1.text(bar.get_x() + bar.get_width()/2, bar.get_height() + 0.02,
             f'{ratio:.3f}', ha='center', va='bottom', fontweight='bold')

# --- Line chart: normalize x-axis to [0, 1] so different sample counts are comparable ---
for (label, path), color in zip(impls.items(), colors):
    df = pd.read_csv(path)
    work = df[df['type'] == 'work']
    ratio = work['events'].values / work['instructions'].values
    x = np.linspace(0, 1, len(ratio))
    ax2.plot(x, ratio, label=label.replace('\n', ' '), color=color, alpha=0.7, linewidth=0.8)

ax2.set_xlabel('Normalized sample index')
ax2.set_ylabel('L1 cache misses / instructions')
ax2.set_title('L1 cache miss ratio over time')
ax2.legend(fontsize=8)
ax2.axhline(y=1.0, color='gray', linestyle='--', alpha=0.5)

plt.tight_layout()
plt.show()
```

![Image](/assets/img/nswi131-02-counter-spinner-2.png)

The progression is clear: sequential stride with unrolling achieved a ratio of ~0.65, pointer chasing without unrolling reached ~0.80, and pointer chasing with unrolled dereferences hit ~0.995 so almost every instruction causes an L1 data cache miss. The key insight is that pointer chasing creates an unavoidable sequential dependency (`p = *p`) that defeats both the hardware prefetcher and out-of-order execution, while unrolling minimizes the loop overhead instructions that don't contribute to cache misses.

------------------------------------------------------------------------

#### Branch misprediction

**Source file:** branch_mispredict_counter.cpp

For the third counter I picked `PAPI_BR_MSP` which counts conditional branch mispredictions. My idea was pretty simple, branch on random data so the branch predictor can't learn the pattern. I started with a basic loop over an array of random 0s and 1s:

``` cpp
for (int i = 0; i < ARR_SIZE; i++) {
    if (arr[i]) sum++;
}
```

This gave me a worse ratio than that of the empty workseft (~0.0006). The first problem was that with `-O3` the compiler turned the `if` into a branchless `cmov` instruction which compiler use to prevent branching. To fix this I used two `volatile` variables as targets for the if/else, since volatile stores are side effects that the compiler can't merge into a `cmov`:

``` cpp
volatile int sink_true = 0;
volatile int sink_false = 0;
...
if (arr[i]) sink_true = 1; else sink_false = 1;
```

The second problem was that the branch predictor was actually memorizing the entire array pattern. Since `before()` is called once and the array stays the same, after a few passes through the inner loop the predictor probably just learned which way each branch goes and the misprediction count dropped to nearly zero. To fix this I used a much larger array (100K elements) to overflow the predictor's history table.

Initially I tried `sink_true++` but realized that's actually 3 instructions per branch (volatile load, add, volatile store) while `sink_true = 1` is just 1 instruction (store). Switching to constant assignment almost doubled the ratio from 0.08 to 0.13.

Finally I unrolled the loop to 16 branches per iteration to minimize loop overhead (add, cmp, jmp). The final implementation:

``` cpp
int execute() override {
    for (int i = 0; i < ARR_SIZE; i += 16) {
        if (arr[i])   sink_true = 1; else sink_false = 1;
        if (arr[i+1]) sink_true = 1; else sink_false = 1;
        ...
        if (arr[i+15]) sink_true = 1; else sink_false = 1;
    }
    return 0;
}
```

This got me to a final ratio of 0.14. I think this is as best as I will get without spending another day on this. Each branch needs a load, test, and jump instruction plus the volatile store, so roughly 4 instructions per possible misprediction and not all of them actually mispredict.

``` python
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

df = pd.read_csv('cpp/out/branch_mispredict_counter.csv')
work = df[df['type'] == 'work']
empty = df[df['type'] == 'empty']

ratio_work = work['events'].values / work['instructions'].values
ratio_empty = empty['events'].values / empty['instructions'].values

n = len(ratio_work)
last_tenth = slice(int(0.9 * n), n)
mean_ratio = ratio_work[last_tenth].mean()
mean_events = work['events'].iloc[int(0.9*n):].mean()

# From ASM: 51 instructions per iteration, 16 branches per iteration
# inner loop = 10, so per measurement: 10 * 100000/16 = 62500 iterations
# total random branches per measurement: 10 * 100000 = 1000000
total_branches = 10 * 100000
mispredict_pct = (mean_events / total_branches) * 100

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))

# Ratio over time
x = np.arange(len(ratio_work))
ax1.plot(x, ratio_work, color='#e74c3c', alpha=0.7, linewidth=0.8, label='Workload')
ax1.plot(x, ratio_empty, color='#2ecc71', alpha=0.7, linewidth=0.8, label='Empty')
ax1.axhline(y=mean_ratio, color='gray', linestyle='--', alpha=0.5, label=f'Mean (last 10%): {mean_ratio:.3f}')
ax1.set_xlabel('Sample index')
ax1.set_ylabel('Branch mispredictions / instructions')
ax1.set_title('Branch misprediction ratio over time')
ax1.legend(fontsize=8)

# Histogram with misprediction % annotation
ax2.hist(ratio_work, bins=50, color='#e74c3c', alpha=0.7, edgecolor='black', linewidth=0.5)
ax2.axvline(x=mean_ratio, color='gray', linestyle='--', label=f'Mean: {mean_ratio:.3f}')
ax2.set_xlabel('Branch mispredictions / instructions')
ax2.set_ylabel('Frequency')
ax2.set_title('Distribution of misprediction ratio')
# From ASM: each iteration = 16x (cmp + je/jne + mov) + (add + cmp + jne) = 51 instructions
# 16 random branches out of 51 instructions → ~31% of instructions are mispredictable branches
# Actual misprediction rate among those branches:
ax2.text(0.95, 0.85, f'Actual misprediction rate:\n{mispredict_pct:.1f}% of random branches',
         transform=ax2.transAxes, ha='right', va='top', fontsize=9,
         bbox=dict(boxstyle='round', facecolor='wheat', alpha=0.8))
ax2.legend(fontsize=8)

plt.tight_layout()
plt.show()
```

![Image](/assets/img/nswi131-02-counter-spinner-3.png)

##### Actual misprediction rate

The graph shows a ~46% misprediction rate among the random branches. I got this number by looking at the generated assembly. Each unrolled iteration compiles to 51 instructions: 16x (`cmp` + `je`/`jne` + `mov`) for the random branches plus 3 instructions for loop overhead (`add` + `cmp` + `jne`). The harness inner loop runs 10 times per measurement, so there are `10 * 100000 = 1000000` random branches per measurement. Dividing the measured misprediction count by that gives the actual misprediction rate.

46% is pretty close to the theoretical maximum of 50% which essentially means random guessing. I reckon the actual maximum is 100%, force branch predictor to always pick wrong, but with the limited time I have to do this homework my goal was to target 50%. The branch predictor is barely doing better than a coin flip here, which is exactly what I wanted.

## Feedback

- It would probably be easier to write the floating point workload in
  inline assembly than to try various ways of unrolling the computation
  loop through templates. While you were doing that, it would have helped
  to take a look at the disassembly of the produced code so that you would
  not have to guess (but register spilling that you mention is a good bet).

- Nice overall writeup. (+1)
