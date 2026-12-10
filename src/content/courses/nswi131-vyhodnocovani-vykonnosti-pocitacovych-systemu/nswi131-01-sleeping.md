---
lang: en
title: "NSWI131 01 sleeping"
---
# How Accurate Is Sleeping ?

## Assignment

### Overview

Many measurement experiments involve subjecting the system under test (SUT) to a well defined workload.
Such workload may include delays (for example to simulate user think time), possibly implemented using
one of the thread sleeping functions provided by the operating system.

Your task is to evaluate how accurate are the delays implemented using these functions.


### Details

Pick a programming language or environment and implement a program that measures the actual duration
of a delay implemented using one of the available thread sleep functions (such as `Thread.sleep` in
Java or `nanosleep` in POSIX). Be creative, try to find an unusual sleep function, but focus only
on functions with sub second sleep ability.

Experimentally (or otherwise) determine:
- the overhead of the sleep (related to minimum duration)
- the granularity of the sleep (related to minimum increment)
- anything else you find interesting


### What to Submit

The sources of your implementation, with a script for building the executables where applicable.

The data file with the measurement results you have collected.

A summary `SOLUTION` notebook describing your platform, plotting and giving the results per the list above.

## Solution

#### Sleep test - `std::this_thread::sleep_for()`

I will be testing `std::this_thread::sleep_for()`. This is a C++ function for sleeping on a specific thread. If we look at the official documentation it desribes this sleep as: "blocking the execution of the current thread for at least the specified sleep_duration". The important keyword is: "at least". I would expect that sleeping could potentially be interrupted by IRQ and thus end earlier that specified duration. When we look at an POSIX documentation, my expectation is confirmed. `nanosleep()` being the standart sleeping choice in UNIX returns -1 and terminates earlier\[2\]. We can have a look at how does `sleep_for()` prevent this.

``` cpp
while (::nanosleep(&__ts, &__ts) == -1 && errno == EINTR){}
```

This is the logic of `sleep_for`. It internally uses `nanosleep` but can call it multiple times until the real sleeping time is reached.

##### Nanosleep measurement timer

Thanks to manapges we know that nanosleep is using CLOCK_MONOTONIC to measure the time, which means that our system clock source it used. I set the clocksource to TSC to have the most precise results.

#### Platform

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
        CPU(s) scaling MHz:      68%
        CPU max MHz:             4507.0000
        CPU min MHz:             400.0000
        BogoMIPS:                3792.92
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

``` python
!cat /sys/devices/system/clocksource/clocksource0/current_clocksource   
```

    tsc

### Used AI

I used Claude Code 2.1.42 with model Opus 4.6.

#### Usages

The way I used it was:

- to generate graphs
  - I provided data descriptions, axis labels, and what I wanted to be seen in the graph, and it produced the matplotlib code.

  - ## e.g.: \_"I have generated data for overhead test in source/overhead/overhead_data\*. Please create a graph inside SOLUTION.ipynb in a code section. The graph should be a historgram with labels. X = overhead (in microseconds); Y = count. I need you to partition the overhead data into sections. Ignore 1% of outliers. Provide a description of the data as a text under the graph as well in format: sleep time, median, mean, min, max, std."\_

#### Overhead

The implementation of std::this_thread::sleep_for() uses system clock internally. This means that the used clock depends on system it is being used on. This means. The core of the test looks like this:

``` cpp
    for (int i = 0; i < N; i++ ) {
        const auto start = std::chrono::high_resolution_clock::now();
        std::this_thread::sleep_for(SLEEP_FOR);
        const auto end = std::chrono::high_resolution_clock::now();
        const std::chrono::duration<uint64_t, std::nano> elapsed = end - start;
        results[i] = elapsed;
    }
```

``` python
import numpy as np
import matplotlib.pyplot as plt
import glob                                                                                                                                                                      

data_dir = 'source/overhead'                                                                                                                                                     
files = sorted(glob.glob(f'{data_dir}/overhead_data_10000_*'), key=lambda f: int(f.split('_')[-1]))                                                                                                                  
                                                                                                                                                                                
fig, axes = plt.subplots(1, len(files), figsize=(5 * len(files), 5), sharey=True)

all_stats = []

for i, fpath in enumerate(files):
    sleep_ms = int(fpath.split('_')[-1])
    values = np.loadtxt(fpath, skiprows=3)
    values_us = values / 1000
    sleep_us = sleep_ms * 1000

    # Clip histogram to 99th percentile for readability
    p99 = np.percentile(values_us, 99)
    axes[i].hist(values_us[values_us <= p99], bins=50, edgecolor='black', linewidth=0.5)
    pct_overhead = (np.median(values_us) / sleep_us) * 100
    axes[i].set_title(f'sleep_for({sleep_ms}ms)\n({pct_overhead:.2f}% median overhead)')
    axes[i].set_xlabel('Overhead (μs)')
    axes[i].ticklabel_format(axis='x', style='plain')
    if i == 0:
        axes[i].set_ylabel('Count')

    n_outliers = np.sum(values_us > p99)
    axes[i].annotate(f'{n_outliers} outliers > {p99:.0f} μs not shown',
                    xy=(0.5, 0.95), xycoords='axes fraction', ha='center', fontsize=8, color='red')

    all_stats.append((sleep_ms, np.median(values), np.mean(values),
                        np.min(values), np.max(values), np.std(values)))

plt.suptitle('sleep_for() overhead distribution (10000 samples each, pinned to core 0)', y=1.02)
plt.tight_layout()
plt.show()

print(f'{"sleep_for":>12} {"median":>14} {"mean":>14} {"min":>14} {"max":>14} {"std":>14} {"% overhead":>12}')
print('-' * 100)
for sleep_ms, med, mean, mn, mx, std in all_stats:
    sleep_us = sleep_ms * 1000
    pct = (med / 1000) / sleep_us * 100
    print(f'{sleep_ms:>10}ms {med/1000:>11.1f} μs {mean/1000:>11.1f} μs {mn/1000:>11.1f} μs {mx/1000:>11.1f} μs {std/1000:>11.1f} μs {pct:>10.2f}%')
```

![Image](/assets/img/nswi131-01-sleeping-1.png)

       sleep_for         median           mean            min            max            std   % overhead
    ----------------------------------------------------------------------------------------------------
             1ms        58.4 μs        72.3 μs        10.4 μs      5477.3 μs       153.6 μs       5.84%
             5ms        79.3 μs       147.3 μs        12.9 μs      6932.2 μs       237.1 μs       1.59%
            10ms        92.9 μs       163.8 μs        12.3 μs      5111.4 μs       208.3 μs       0.93%

#### Observation

Absolute overhead grows with sleep duration, but not linearly — the longer the sleep, the smaller the overhead as a fraction of time spent sleeping. This is expected. The cost of the sleep/wake mechanism becomes more unimportant the longer thread sleeps.

#### My interpretation

I believe that the max overheads are caused by scheduling algorithm. The task is not running continuously, and it can take a while for OS to decide that this program needs to be waken up. Since then some time after the end could already passed. I believe that max overhead will be consistent with any sleep time. The min time is different in a sense that for this to be small as possible, no rescheduling or signalling can occur during the runtime, with increasing time, the chance to encouter rescheduling or signalling also increases. I believe that with bigger time periods the min would also grow.

The mean is increasing with time. This could be connected with my previous statement about min overheads. The number of very small overheads will decrease with increasing time since there is a bigger chance of a signal or an interrupt.

### Real sleeping time check

To make sure, let's statistically check if it duration of sleep is truly at least the specified time. The testing script should try to send SIGNALs as often as possible, so that the normal implementation of sleep would not sleep at all. To check how this implementation deals with it and much longer it takes as opposed to the calculated average overhead without SIGNALs.

The code to test it is basically identical with `overhead.cpp` but with added signal thread that sends signals with user defined period:

``` cpp
pid_t child = fork();
if (child == 0) {
    while (true) {
        std::this_thread::sleep_for(SIGNAL_PERIOD);
        kill(parent, SIGUSR1);
    }
}
```

Let's look at the data that the test provided.

``` python
import numpy as np
import matplotlib.pyplot as plt
import glob

# Load baseline (no signals) - 1ms sleep
baseline_file = 'source/overhead/overhead_data_10000_1'
baseline = np.loadtxt(baseline_file, skiprows=3) / 1000  # ns -> μs

# Load signal tests
signal_files = sorted(glob.glob('source/signals/signals_data_*'))
signal_data = {}
for fpath in signal_files:
    period = fpath.split('_')[-1]  # e.g. "500", "100", "10", "1"
    raw = np.loadtxt(fpath, skiprows=1)
    signal_data[int(period)] = raw[:, 1] / 1000  # second column = overhead, ns -> μs

# Plot: baseline + each signal period side by side
n_plots = 1 + len(signal_data)
fig, axes = plt.subplots(1, n_plots, figsize=(5 * n_plots, 5), sharey=True)

baseline_median = np.median(baseline)

# Baseline
p99 = np.percentile(baseline, 99)
axes[0].hist(baseline[baseline <= p99], bins=50, edgecolor='black', linewidth=0.5)
axes[0].set_title('No signals')
axes[0].set_xlabel('Overhead (μs)')
axes[0].set_ylabel('Count')
n_out = np.sum(baseline > p99)
axes[0].annotate(f'{n_out} outliers > {p99:.0f} μs not shown',
                 xy=(0.5, 0.95), xycoords='axes fraction', ha='center', fontsize=8, color='red')

# Signal tests
for i, period in enumerate(sorted(signal_data.keys(), reverse=True)):
    values = signal_data[period]
    p99 = np.percentile(values, 99)
    axes[i+1].hist(values[values <= p99], bins=50, edgecolor='black', linewidth=0.5)
    pct_increase = ((np.median(values) - baseline_median) / baseline_median) * 100
    axes[i+1].set_title(f'Signal every {period} μs\n(+{pct_increase:.1f}% median overhead)')
    axes[i+1].set_xlabel('Overhead (μs)')
    n_out = np.sum(values > p99)
    axes[i+1].annotate(f'{n_out} outliers > {p99:.0f} μs not shown',
                       xy=(0.5, 0.95), xycoords='axes fraction', ha='center', fontsize=8, color='red')

plt.suptitle('sleep_for(1ms) overhead: no signals vs signal bombardment', y=1.02)
plt.tight_layout()
plt.show()

# Summary table
sleep_requested_us = 1000  # 1ms in μs
print(f'{"condition":>20} {"median(μs)":>12} {"mean(μs)":>12} {"min(μs)":>12} {"max(μs)":>12} {"% sleep increase":>18}')
print('-' * 98)
print(f'{"no signals":>20} {np.median(baseline):>12.1f} {np.mean(baseline):>12.1f} {np.min(baseline):>12.1f} {np.max(baseline):>12.1f} {np.median(baseline)/sleep_requested_us*100:>17.2f}%')
for period in sorted(signal_data.keys(), reverse=True):
    v = signal_data[period]
    print(f'{"signal/" + str(period) + "μs":>20} {np.median(v):>12.1f} {np.mean(v):>12.1f} {np.min(v):>12.1f} {np.max(v):>12.1f} {np.median(v)/sleep_requested_us*100:>17.2f}%')

# Check: did sleep_for ever sleep LESS than requested?
print(f'\n--- Minimum sleep guarantee check ---')
print(f'{"condition":>20} {"slept < 1ms":>15}')
print('-' * 38)
print(f'{"no signals":>20} {np.sum(baseline < 0):>15}')
for period in sorted(signal_data.keys(), reverse=True):
    v = signal_data[period]
    print(f'{"signal/" + str(period) + "μs":>20} {np.sum(v < 0):>15}')
```

![Image](/assets/img/nswi131-01-sleeping-2.png)

               condition   median(μs)     mean(μs)      min(μs)      max(μs)   % sleep increase
    --------------------------------------------------------------------------------------------------
              no signals         58.4         72.3         10.4       5477.3              5.84%
            signal/100μs        588.8        548.5         72.1       6664.8             58.88%
             signal/10μs       3159.8       3042.5         77.8       7286.9            315.98%
              signal/1μs       7302.5       7093.2        113.5      11563.9            730.25%

    --- Minimum sleep guarantee check ---
               condition     slept < 1ms
    --------------------------------------
              no signals               0
            signal/100μs               0
             signal/10μs               0
              signal/1μs               0

#### Observations

Signalling has a very big influence on the length of sleep. The documentation didn't lie and truly is always at least as long as user specified. The consequence of such implementation is that it can take way longer that user expects. Even with no signals we can see that there are outliers with huge overheads. The frequency of the signal sending does affect the sleep increase in time in a non-linear fashion.

#### My interpretation

It makes sense that the signals increase the overhead by that much. There is overhead with handling the signals and restoring context of the remaining time correctly.

#### Granularity

Granularity is the minimum increment in requested sleep duration that produces a measurably different actual sleep. To test this, I request sleep durations from 0 to 200μs in 100ns steps, taking the median of 100 samples for each.

``` cpp
for (int req = 0; req <= MAX_NS; req += STEP_NS) {
    auto sleep_dur = nanoseconds(req);
    for (int s = 0; s < SAMPLES; s++) {
        auto start = high_resolution_clock::now();
        std::this_thread::sleep_for(sleep_dur);
        auto end = high_resolution_clock::now();
        measurements[s] = duration_cast<nanoseconds>(end - start).count();
    }
    // take median
}
```

``` python
import numpy as np
import matplotlib.pyplot as plt

data = np.loadtxt('source/granularity/granularity_data_100_200000_100', skiprows=1)
requested_us = data[:, 0] / 1000
actual_us = data[:, 1] / 1000

fig, axes = plt.subplots(1, 2, figsize=(14, 5))

# Left: requested vs actual
axes[0].plot(requested_us, actual_us, linewidth=0.8)
axes[0].plot([0, requested_us[-1]], [0, requested_us[-1]], 'r--', linewidth=0.5, label='ideal (actual = requested)')
axes[0].set_xlabel('Requested sleep (μs)')
axes[0].set_ylabel('Actual sleep (μs)')
axes[0].set_title('Requested vs actual sleep duration')
axes[0].legend()

# Right: overhead (actual - requested)
overhead_us = actual_us - requested_us
axes[1].plot(requested_us, overhead_us, linewidth=0.8)
axes[1].set_xlabel('Requested sleep (μs)')
axes[1].set_ylabel('Overhead (μs)')
axes[1].set_title('Overhead vs requested sleep duration')

plt.suptitle('sleep_for() granularity (median of 100 samples, pinned to core 0)', y=1.02)
plt.tight_layout()
plt.show()

# Compute granularity from consecutive differences in actual sleep
diffs = np.diff(actual_us)
nonzero_diffs = diffs[diffs > 0]
print(f"Median step in actual sleep per 100ns request increase: {np.median(diffs)*1000:.0f} ns")
print(f"Mean step: {np.mean(diffs)*1000:.0f} ns")
print(f"Min actual sleep (req=0): {actual_us[0]*1000:.0f} ns")
print(f"Min actual sleep (req=100ns): {actual_us[1]*1000:.0f} ns")
print(f"Overhead range: {overhead_us.min():.1f} - {overhead_us.max():.1f} μs")
```

![Image](/assets/img/nswi131-01-sleeping-3.png)

    Median step in actual sleep per 100ns request increase: 110 ns
    Mean step: 129 ns
    Min actual sleep (req=0): 30 ns
    Min actual sleep (req=100ns): 54409 ns
    Overhead range: 0.0 - 62.4 μs

#### Observation

There is a minimum of ~55us sleep regardless of what the user requests (100 ns becomes 55 us), this is in line with what we dicovered in the overhead tests. If requesting more than ~55us it grows roughly linearly with the requested duration. So the granularity is probably very fine (100s of ns produce visible differences).

### References

\[1\]: [cppreference - sleep_for](https://en.cppreference.com/w/cpp/thread/sleep_for.html)

\[2\]: [nanosleep manpage](https://www.man7.org/linux/man-pages/man2/nanosleep.2.html)

## Feedback

- Nice extra test for signal behavior. (+1)

- Reporting only median sleep time for the granularity test may lose
  information. It might be better to dump all measurements and do
  the computation later, that way you could check if median is
  indeed a good representative of the sleep time.

Total **11** points.
