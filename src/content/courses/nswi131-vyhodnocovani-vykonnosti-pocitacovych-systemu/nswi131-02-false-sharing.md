---
lang: en
title: "NSWI131 02 false sharing"
---
# Prove False Sharing

## Assignment

### Overview

False sharing refers to situations where multiple threads access distinct
variables located close to each other in memory - so close that
the cache hardware is forced to handle the variables together.

False sharing can significantly impact performance when
the cache coherency protocols ship exclusively owned
cache lines between cores in response to what should
otherwise be independent thread execution.

### Assignment

The goal of the assignment is to prove, through the use of hardware performance event counters,
that false sharing actually takes place. Modify the false sharing example by adding
the required calls to the PAPI library, and choose appropriate events, or
use the `perf` tool (but then you will not enjoy coding with PAPI :-).

The example is run as follows:

```shell
# Run with distance 0 on CPU 0 and 1 to observe the effects of true sharing.
./false-sharing 0 1
# Run with distance 1 on CPU 0 and 1 to observe the effects of false sharing.
./false-sharing 1 1
# Run with distance 64 on CPU 0 and 1 to observe execution without sharing.
./false-sharing 64 1
# It is possible to specify a CPU list to use.
./false-sharing 1 1 2 3
```

### Miscellanea

If you decide to use PAPI for the task, please note that special handling is needed to use PAPI with multiple threads.
See `man PAPI_set_cmp_granularity` for setting default counting granularity
and `man PAPI_set_opt` for setting inheritance at event set level.

It also helps to think about how many events related to false sharing you should see,
and possibly run your measurements multiple times to get some idea of what
counter value differences are due to workload and what is just noise.

### What to Submit

The updated false sharing example with a log of standard output demonstrating your results.
A summary `SOLUTION` document describing your platform and explaining how your results prove false sharing.
Your explanation must be technically detailed and include comments relating the actual counter values to the executed loop counts.

## Solution

### The goal

As the assignment states I've been provided with a source file. This program should be used to reveal if false sharing is happening between two threads on different cores.

### Used AI    
I used Claude Code with model Opus 4.6 for:
- Formatting the output as markdown tables
- Understanding the cache topology from `lscpu -e` output 
- Discussing why L1/L2 miss patterns differ between same core and different cores setups

#### False sharing
False sharing happens when two threads on different CPU cores write to different variables that happen to sit on the same cache line (64 bytes for L1). Even though they're semnatically independent, the CPU's cache coherence protocol (most likely some form of MESI) treats the whole cache line as one single thing. Every write by one thread invalidates the other thread's cached copy, forcing what is essentialy bouncing or ping ponging of the line between caches of different cores.

#### The program
The program we've been given works on following ideas:
1. Allocates a shared array aligned to a cache line
2. Create two threads, each on a different core (using thread affinity)
   1. distance = 0 - should result in true sharing (both threads actually write to the same location and the bouncing of the cache line needs to happen)
   2. distance = 1 - should result in false sharing (each threads writes to a isolated variable on that cache line, but unluckily the cache line is shared)
   3. distance = 64 - should result in no sharing (two variables on different cache lines)
3. The time is measured using high precision TSC timer

#### What I want to do
1. I want to add relevant HW counters using PAPI lib inside the worker threads
2. Using these counters, show that `distance=1` produces more cache coherence events that `distance=64`, proving that false sharing is happening
3. Write explanation as to why counter are showing values that they are showing.

#### Initial observations
I checked with `lscpu -e` what my architecture looked like and received this output:
```bash
$ lscpu -e
CPU NODE SOCKET CORE L1d:L1i:L2:L3 ONLINE    MAXMHZ   MINMHZ       MHZ
  0    0      0    0 0:0:0:0          yes 4507.0000 400.0000 2315.8679
  1    0      0    0 0:0:0:0          yes 4507.0000 400.0000 1112.0000
  2    0      0    1 1:1:1:0          yes 4507.0000 400.0000 1397.2939
  3    0      0    1 1:1:1:0          yes 4507.0000 400.0000 1112.0000
  4    0      0    2 2:2:2:0          yes 4507.0000 400.0000 2528.6709
  5    0      0    2 2:2:2:0          yes 4507.0000 400.0000 1112.0000
  6    0      0    3 3:3:3:0          yes 4507.0000 400.0000 1112.0000
  7    0      0    3 3:3:3:0          yes 4507.0000 400.0000 2743.1279
  8    0      0    4 4:4:4:0          yes 4507.0000 400.0000 1112.0000
  9    0      0    4 4:4:4:0          yes 4507.0000 400.0000 1112.0000
 10    0      0    5 5:5:5:0          yes 4507.0000 400.0000 1112.0000
 11    0      0    5 5:5:5:0          yes 4507.0000 400.0000 1112.0000
 12    0      0    6 6:6:6:0          yes 4507.0000 400.0000 1112.0000
 13    0      0    6 6:6:6:0          yes 4507.0000 400.0000 1112.0000
 14    0      0    7 7:7:7:0          yes 4507.0000 400.0000 1112.0000
 15    0      0    7 7:7:7:0          yes 4507.0000 400.0000 1112.0000

```
From the look of it. It seems that CPU 0 and CPU 1 actually live on the same core and share resources like L1 caches. So before adding any counters I ran the program with different distances to see the timing differences and tested two setups — threads on the same physical core (CPU 0 and CPU 1) and threads on different physical cores (CPU 0 and CPU 2).

**Same core (CPU 0, CPU 1):**
```
$ ./false-sharing 0 1
CPU 0 [   12590958 ]  :  CPU 1 [   12562781 ]
$ ./false-sharing 1 1
CPU 0 [   13312559 ]  :  CPU 1 [   13288296 ]
$ ./false-sharing 64 1
CPU 0 [    3103004 ]  :  CPU 1 [    3058430 ]
```

**Different cores (CPU 0, CPU 2):**
```
$ ./false-sharing 0 2
CPU 0 [   37554450 ]  :  CPU 2 [   37730903 ]
$ ./false-sharing 1 2
CPU 0 [   38909302 ]  :  CPU 2 [   38902310 ]
$ ./false-sharing 64 2
CPU 0 [    1207260 ]  :  CPU 2 [    1087047 ]
```

The numbers clearly show that false sharing (distance=1) is almost as bad as true sharing (distance=0), while no sharing (distance=64) is way faster. But the interesting thing is that the effect is way more dramatic across different physical cores (~35x slower) than on two hardware threads on the same core (~4x slower).

This makes sense because on the same physical core the two HW threads share L1/L2 cache so there's no actual cache line bouncing going on. The slowdown there, I would say, is just from fighting over store buffer. The two threads compete for the same pipeline resources when writing to the same cache line. On different cores each core has its own L1/L2 cache and the coherence protocol (MOESI on AMD) has to invalidate and re-fetch the cache line through L3 on basically every write.

### Experiment
I decided it would make sense to register three separate counters:
1. PAPI_L1_DCM (level 1 data cache misses)
2. PAPI_L2_DCM (level 2 data cache misses)
3. PAPI_L1_DCA (level 1 data cache accesses)

With false sharing present, every write should invalidate a L1 copy. The other core most likely invalidated L2 as well so L2 serves as a first sanity check. It should be practically the same number if true false sharing ocurrs. It can also serve a indicator that my hypothesis about the differences on CPU 0 vs CPU 1 and CPU 0 vs CPU 2 were correct. As on the same HW thread, L2 should stay basically 0.

Data cache accesses serve as more of a sanity check to see if the numbers provided by misses are even relevant in the grand scheme of things.

#### Implementation
Adding the counters was pretty straight forwards. Every worked as part of it's routine now registers the counters and start monitoring them. After the work is finished the counters are stopped.

I also added pretty printing so that the output is more readable.

### Results

#### CPU 0 vs CPU 1

Run 1 (distance=1):
| CPU   |       Cycles |  PAPI_L1_DCM |  PAPI_L2_DCM |  PAPI_L1_DCA |
|-------|--------------|--------------|--------------|--------------|
| 0     |      7218708 |       163483 |          131 |      3014580 |
| 1     |     12199938 |       163391 |           56 |      3104034 |


Run 1 (distance=64):
| CPU   |       Cycles |  PAPI_L1_DCM |  PAPI_L2_DCM |  PAPI_L1_DCA |
|-------|--------------|--------------|--------------|--------------|
| 0     |      1623227 |           33 |            4 |      3000298 |
| 1     |      1624747 |           98 |           23 |      3000746 |

---

#### CPU 0 vs CPU 2

Run 1 (distance=1):
| CPU   |       Cycles |  PAPI_L1_DCM |  PAPI_L2_DCM |  PAPI_L1_DCA |
|-------|--------------|--------------|--------------|--------------|
| 0     |     20384815 |       170050 |       170032 |      3127596 |
| 2     |     19932729 |       170145 |       170130 |      3107754 |

Run 1 (distance=64):
| CPU   |       Cycles |  PAPI_L1_DCM |  PAPI_L2_DCM |  PAPI_L1_DCA |
|-------|--------------|--------------|--------------|--------------|
| 0     |      1215639 |           14 |            7 |      3000332 |
| 2     |      1221377 |           49 |           28 |      3001051 |

### Analysis

The L1 cache acesses are ~3M across all runs no matter the distance or CPU pair. Makes sense, the loop does the same work every time. So the differences in miss counts are purely from sharing.

**CPU 0 vs CPU 2 (different cores), distance=1:** ~170K L1 misses and ~170K L2 misses. The loop runs 1M times but we only see ~170K misses, not 1M. This is just my understanding and I don't have any hard proof, but I think it's because the two threads are not running in perfect syncrhonization. One thread can do several writes before the other core's write invalidates the line. So the misses happen in bursts rather than on every single iteration. The L1 and L2 miss counts are basically the same. So the line isn't just evicted from L1, it's invalidated in L2 as well so it has to go all the way to L3 or the other core's cache. That's the coherence protocol doing its thing (ping ponging). With distance=64 the misses drop to ~14. Same loop, same accesses, just different cache lines. We can safely say that this is proof of false sharing

**CPU 0 vs CPU 1 (same core), distance=1:** ~163K L1 misses but only ~56 L2 misses. This confirms what I said earlier, on the same physical core the two HW threads share L2. So the L1 miss happens but L2 still has the line, which is way cheaper to fetch than resolving cache coherence. That's why cycles here are ~12M vs ~20M on different cores.

| Setup | Distance | L1 misses | L2 misses | Cycles |
|-------|----------|-----------|-----------|--------|
| CPU 0 vs CPU 2 | 1 | ~170K | ~170K | ~20M |
| CPU 0 vs CPU 2 | 64 | ~14 | ~7 | ~1.2M |
| CPU 0 vs CPU 1 | 1 | ~163K | ~56 | ~12M |
| CPU 0 vs CPU 1 | 64 | ~33 | ~4 | ~1.6M |

The L1 miss count directly correlates with the slowdown and the L2 miss pattern tells us whether the bouncing goes through MOESI (between cores) or just L2 (same core).

## Feedback

- What is your OS ? Debian on WSL ? Your mapping of cores and threads
  to CPU indices is somewhat unusual, native Linux distributions
  tend to cycle through cores first and threads next. I sometimes
  see this other pattern but never get the platform information to
  go with it :-( ...

- The L1 misses in sibling thread config are strange, since the L1
  is shared, but without more data it is hard to say what is going on.
