---
lang: en
title: "NSWI131 05 renaissance evaluation"
---
# Collect and Analyze Renaissance Measurements

## Assignment

### Overview

In the benchmark design task, you were asked to extend the [Renaissance](https://renaissance.dev) benchmark suite.
In this task, you should collect and analyze Renaissance measurements, preferably using your extension.
The focus of this assignment is on reasonably rigorous analysis.

### Required Analysis

The steps to perform are:

- Determine what is the proper warm up time or repetition count
  (pick the appropriate criterion yourself) needed for the
  benchmark to reach a stable state (produce stable
  measurements).

- Determine whether the benchmark delivers the same final
  performance consistently across multiple executions.

- Determine how many measurements are needed to estimate mean
  benchmark performance (repetition time) with at most 1% error
  (expressed as width of 99% confidence interval for the mean
  relative to the mean).

- Determine whether a change of the garbage collector type will
  measurably impact the performance of the benchmark. Use the
  `-XX:UseXxxGC` options of the JVM (an overview of available
  garbage collectors is for example [here](https://docs.oracle.com/en/java/javase/26/gctuning/introduction-garbage-collection-tuning.html)).

- Determine whether the benchmark is embarrassingly parallel,
  that is, whether its performance (repetition time) is close
  to inversely proportional to the number of processor cores
  available. Use the `taskset` command to restrict the
  available processor cores.

Extra points will be awarded for including commented examples
of analyses that appear reasonable but lead to wrong
conclusions on the presented data.

### Optional Alternatives

If you did not implement your own workload as the benchmark extension,
or if your workload is obviously not suitable for the analysis types
described above (for example not parallel), pick one of the existing
Renaissance workloads.

### What to Submit

The scripts used to collect the measurements.

The data file with the measurement results you have collected.

A summary `SOLUTION` notebook describing your platform, presenting the results
and stating your conclusions. For every analysis step, you should first
define your expectations and describe and defend your experiment
design, then present the results using appropriate methods,
and finally state and discuss the conclusion.

## Solution

### Introduction

In this analysis of [benchmark](https://github.com/renaissance-benchmarks/renaissance/pull/508) proposed to [Renaissance](https://renaissance.dev/) I will try to answer following five question regarding said benchmark:

1.  Determine what is the proper warm up time or repetition count (pick the appropriate criterion yourself) needed for the benchmark to reach a stable state (produce stable measurements).
2.  Determine whether the benchmark delivers the same final performance consistently across multiple executions.
3.  Determine how many measurements are needed to estimate mean benchmark performance (repetition time) with at most 1% error (expressed as width of 99% confidence interval for the mean relative to the mean).
4.  Determine whether a change of the garbage collector type will measurably impact the performance of the benchmark. Use the `-XX:UseXxxGC` options of the JVM (an overview of available garbage collectors is for example [here](https://docs.oracle.com/en/java/javase/26/gctuning/introduction-garbage-collection-tuning.html)).
5.  Determine whether the benchmark is embarrassingly parallel, that is, whether its performance (repetition time) is close to inversely proportional to the number of processor cores available. Use the `taskset` command to restrict the available processor cores.

Each of these questions will answered with supported evidence of gathered data.

#### The benchmark

The analysed benchmark is a simple conway-style cellular automata. Its main feature is exposing JIT's inline behavior during polymorphic dispatch. Several "rule" implementations exist (rules handle the state of the cell in the next iteration). Rule subtypes are the dispatch site and you can tune how many rules exist during the benchmark and analyse the JIT behaviour.

### AI assistance disclosure

I used **Claude (Anthropic, "Opus 4.7 - 1M context", via Claude Code in the terminal)** as an assistant throughout this assignment. The model had access to my notebook, data, and shell.

Concretely:

- **`analysis_scripts/run.sh`** - the benchmark driver script was drafted by the model based on my requirements (`--gc`, `--cores`, `--cpus`, `--param`, output-directory naming). I edited and reviewed the result.
- **`analysis_scripts/renaissance_utils.py`** - the loading and steady-state helpers were drafted by the model and reviewed by me.  
- **Graphs and tables** - most of the plotting code in this notebook (matplotlib calls for the warm-up CoV plot, the CI vs. N curve, the per-GC error-bar plot, the speedup curve, the formatted summary tables) was generated by the model from descriptions of what I wanted to show. I asked for revisions when the styling or framing was not what I had in mind.  
- **Wording** - the model also helped with phrasing in some of the markdown sections: providing clearer explanation than my subpar english and pointing out where my first drafts were vague or unsupported. I rewrote those passages in my own words.

The data collection, the experimental decisions, the interpretations, and the final wording were my own. The model accelerated implementation and pushed back on weak reasoning, but every claim in the notebook is mine.

### Setup

``` python
                                                                                                                                                                                          
import json                                                                                                                                                                           
from pathlib import Path                                                                                                                                                                
                                                                                                                                                                                        
# Pull the environment block from one of the collected JSON files;                                                                                                                    
# Renaissance records it for every invocation, so any file will do.                                                                                                                     
sample = next(Path('data/task1/default').glob('invocation_*.json'))                                                                                                                   
env = json.load(open(sample))['environment']                                                                                                                                            
                                        
os_info  = env['os']                                                                                                                                                                    
vm_info  = env['vm']                                                                                                                                                                    
jre_info = env['jre']                                                                                                                                                                 
                                                                                                                                                                                        
print('--- as recorded by Renaissance in', sample.name, '---')                                                                                                                        
print(f'OS         : {os_info["name"]} {os_info["version"]} ({os_info["arch"]})')                                                                                                       
print(f'Processors : {os_info["available_processors"]} (logical)')                                                                                                                    
print(f'Phys mem   : {os_info["phys_mem_total"] / 1e9:.1f} GB')                                                                                                                         
print(f'JVM        : {vm_info["name"]} {vm_info["version"]}')
print(f'JRE        : {jre_info["name"]} {jre_info["java_version"]}')                                                                                                                    
print(f'Vendor     : {vm_info["vendor"]}')                                                                                                                                            
print(f'GCs        : {", ".join(c["name"] for c in vm_info["collectors"])}') 
```

    --- as recorded by Renaissance in invocation_03.json ---
    OS         : Linux 6.12.73+deb13-amd64 (amd64)
    Processors : 16 (logical)
    Phys mem   : 29.2 GB
    JVM        : OpenJDK 64-Bit Server VM 21.0.10+7-Debian-1deb13u1
    JRE        : OpenJDK Runtime Environment 21.0.10
    Vendor     : Debian
    GCs        : G1 Young Generation, G1 Concurrent GC, G1 Old Generation

### Stability of the tests

During the initial data gathering, the data seemed to be extremely fluctuating between invocations of the benchmark and even between iterations. To try to isolate the benchmark as much as possible from the outer system and hardware, I created a small script that is run before every measurement.

The script changes two things on my host machine:

1.  **CPU frequency governor**

- The performance governor pins the CPU near its maximum non-boost frequency, removing that source of noise.

1.  **CPU boost (turbo)**

- I disable CPU boost. It behaves non-deterministacally and makes it hard to compare different invocations of the same program.

**Effect of the change** With the tuning applied, the per-iteration time roughly doubled in absolute terms (turning off turbo costs a lot of frequency on this CPU, I was not aware it is such a downgrade), but the variance within an individual invocation dropped noticeably.

### Benchmark parameters

All measurements in this notebook use the **default** parameters of the `game-of-life` benchmark, except where a specific task varies one of them (called out explicitly in that task).

| Parameter      | Value | Meaning                                                                                          |
|----------------|-------|--------------------------------------------------------------------------------------------------|
| `grid_size`    | 1000  | 1000 × 1000 cell grid                                                                            |
| `iterations`   | 100   | Game-of-life generations computed *per measured operation*                                       |
| `thread_count` | 4     | Worker threads used to compute each generation                                                   |
| `rule_count`   | 4     | Number of distinct rule objects in the schedule (affects polymorphism at the dispatch call site) |
| `same_rule`    | false | If true, the schedule is filled with a single rule (monomorphic)                                 |

Renaissance harness configuration:

| Setting                          | Value                        | Notes                                                              |
|----------------------------------|------------------------------|--------------------------------------------------------------------|
| Invocations (`j`)                | 5                            | Fresh JVM processes per configuration                              |
| Repetitions per invocation (`k`) | 50                           | Measured operations within one JVM                                 |
| Forced GC between operations     | on (Renaissance default)     | Ensures every measured operation starts from a comparable GC state |
| JVM                              | OpenJDK 21 (defaults, G1 GC) | Overridden in task 4                                               |

So each invocation does `k × iterations = 50 × 100 = 5000` game-of-life generations on a 1000 × 1000 grid, parallelised across 4 threads. Tasks 1, 2, 3 use this baseline directly. Task 4 varies the GC and task 5 varies `thread_count` and the core pinning.

### 1. Detecting the warm-up phase

#### Goal

> Determine what is the proper warm up time or repetition count (pick the appropriate criterion yourself) needed for the benchmark to reach a stable state (produce stable measurements).

#### Idea/problem

The warm up is part of the execution phase where performance is influenced by one time artifacts that are not relevant to long term performance. The warm up artifacts can vary based on what system we are working on. The program we are benchmarking is a Java application running on the JVM, which starts by interpreting bytecode and then JIT-compiles hot code in tiers.

Let's define warm up artifacts on JVM. On JVM besides the general warm up in the form of caches and page initialization, there is also JIT compilation. The problem with JIT is that we can never be sure that the warm up time is over. The compilation runs in several levels, each one more thorough than the last. Also during the runtime of the program, if the behavior of the program changes, JIT may toggle again (deoptimizations, recompilations). With such a dynamic behaviour it is hard to determine the time when the warm up is over.

#### My approach

There are generally two approaches to detecting the end of warm up phase.

**From measurements** We observe the collected measurements and look for a patterns:

- end of a decreasing trend
- segment of mostly stable observation
- new measurements bring no new information

**From observing the system state** We specifically observe relevant system states during runtime:

- wait for JIT compilation events to not appear
- wait for cache rate to stabilize

**Conclusion** The measurement-based approach is the standard and more rigorous one in JVM performance evaluation. It directly answers the question we actually care about: whether the measurements themselves are stable.

Observing internal JVM state (JIT compilation events, cache miss rates) is useful as a explanation to the warm up, but is not very reliable: JIT events never fully stop (sporadic deoptimizations and recompilations happen indefinitely), and cache miss rates depend on other system activity running as well. Neither of the counters directly tells us whether our timing measurements have converged.

So I will use the measurement-based approach.

#### Expectation

The benchmark is not compute bound but mostly memory bound. Most of the work done are memory accesses into an array. I would assume that caches will be an important part of performance and I would also expect them to stabilize quickly. There are some hotpoints which could potentially be compiled, but the hotpath is actually very small so I will assume that the JIT compilation would also be done very quickly.

Problem is also able to compute in parallel in which case the array is partitioned into equidistant parts, each handled by a different thread (if possible).

This is what I would expect to be the hotpath:

``` java
for (int i = start; i < end; i++) {
    int neighbors = countNeighbors(cur, i);
    next[i] = sched[i].nextState(cur[i], neighbors);
}
```

#### Analysis

I collected `j = 5` invocations of `game-of-life` with default parameters, each running `k = 50` measured iterations within a single JVM process. Per-iteration durations come from Renaissance's `--json` output (`duration_ns`).

**Method.** After weighting in pros and cons of possible approaches I could find. I opted to following Georges et al. (2007), we have a sliding window of size W over the per-iteration durations and compute the coefficient of variation (CoV = stdev / mean) inside each window. The steady-state cutoff is the first iteration at which the window's CoV falls below a chosen threshold; all earlier iterations are considered warm-up and discarded.

We pick **W = 10** and **threshold = 1%** as Georges' defaults, they seemed reasonable to me and are used most often. I will look at the data to decide whether they were appropriate here.

``` python
import sys, pathlib
sys.path.insert(0, str(pathlib.Path.cwd() / 'analysis_scripts'))

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from renaissance_utils import (
    load_variant, detect_steady_state, steady_state_table, steady_state_durations,
)

WINDOW = 10
THRESHOLD = 0.01
```

##### Load the baseline (default rule_count) data

``` python
df = load_variant('data/task1/default')
print(f'Loaded {df.invocation.nunique()} invocations x '
      f'{df.iteration.max()} iterations = {len(df)} measurements')
df.head()
```

    Loaded 5 invocations x 50 iterations = 250 measurements

       invocation  iteration  duration_ms
    0           1          1  1446.065192
    1           1          2  1421.959929
    2           1          3  1427.774803
    3           1          4  1420.375924
    4           1          5  1419.491121

##### Per-iteration timing series across invocations

``` python
fig, ax = plt.subplots(figsize=(10, 5))
for inv, sub in df.groupby('invocation'):
    ax.plot(sub.iteration, sub.duration_ms, marker='.', alpha=0.7,
            label=f'invocation {inv}')
ax.set_xlabel('iteration')
ax.set_ylabel('duration [ms]')
ax.set_title('game-of-life: per-iteration duration across invocations')
ax.legend()
ax.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()
```

![Image](/assets/img/nswi131-05-renaissance-evaluation-1.png)

##### Sliding-window CoV per invocation

Lets visualize the CoV sliding window as well.

``` python
fig, ax = plt.subplots(figsize=(10, 5))
for inv, sub in df.groupby('invocation'):
    ss = detect_steady_state(sub.duration_ms.to_numpy(),
                              window_size=WINDOW, threshold=THRESHOLD)
    x = np.arange(1, len(ss.cov_series) + 1)
    ax.plot(x, ss.cov_series * 100, marker='.', alpha=0.7,
            label=f'invocation {inv}')
ax.axhline(THRESHOLD * 100, color='red', linestyle='--',
            label=f'{THRESHOLD*100:.0f}% (Georges default, sometime not reached)')
ax.axhline(3.0, color='orange', linestyle='--',                                                                                                    
            label='3% (relaxed criterion used)')
ax.axvline(20, color='gray', linestyle=':', alpha=0.7,
            label='warmup cutoff (iter 20)')
ax.set_xlabel('window-start iteration')
ax.set_ylabel('sliding-window CoV [%]')
ax.set_title(f'CoV in a sliding window of W={WINDOW} iterations')
ax.legend()
ax.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()

table = steady_state_table(df, window_size=WINDOW, threshold=THRESHOLD)
table
```

![Image](/assets/img/nswi131-05-renaissance-evaluation-2.png)

       invocation  cutoff_iter  min_cov_pct  median_cov_pct
    0           1            1     0.267578        0.475201
    1           2           22     0.461656        1.583063
    2           3           14     0.443470        1.218121
    3           4           26     0.608245        1.896155
    4           5            2     0.470980        1.467656

#### Conclusion

The warmup duration varies between invocations. The benchmark is surprisingly unstable, so I relaxed the CoV threshold from the textbook 1% to 3%. Under this relaxed criterion the Georges approach accepts steady state by iteration ~20 even for the noisiest invocation. By that point all invocations have reached mostly stable trend.

For the upcoming tasks I will then treat the first 20 iterations as warmup, accepting an effective steady-state CoV of 3% rather than the textbook 1%. It surprised me that a benchmark this simple, essentially a loop over a 2D array, is this hard to stabilise, despite tuning the CPU for stability (governor pinned to performance, boost disabled). The most likely cause is parallelism: with thread_count=4, kernel thread placement and shared-memory traffic add nondeterminism to every invocation.

------------------------------------------------------------------------

### 2. Consistent performance across executions

#### Goal

> Determine whether the benchmark delivers the same final performance consistently across multiple executions.

#### Idea/problem

I have to define for myself what the final performance means. In the simplest approach I would define final performance as the total runtime of the benchmark, but the warm up analysis already established that the first 20 iterations are not representative of the behavior. I would define it in a more careful approach as "mean time per iteration in the steady state". This would mean iterations 21-50 in our data from first task.

The workload is fully deterministic (fixed seed, fixed grid). A naive expectation would therefore be that all invocations land on the same steady state mean. However, the JVM introduces non-determinism:

1.  heap layout differs across JVM starts
2.  JIT compilation decisions may diverge
3.  thread scheduling varies

This was already revealed by warmup analysis. Different invocations outputted different mean per-iteration times. I will try to quantify the exact numbers here.

#### My approach

I will be using the same dataset as task 1. The idea is to compute steady-state mean for each invocation and the coefficient of variation across invocation means. I will consider the benchmark consistent between different executions if the between-invocations CoV is below the 3% threshold (this is semantically different CoV from the one in task 1!).

#### Expectation

Based on warm up analysis observations I would expect the between-invocations CoV to exceed even the 3% threshold, the spread of invocation means was already visible in the warmup data.

#### Analysis

``` python
WARMUP_CUTOFF = 21
steady = steady_state_durations(df, cutoff_iter=WARMUP_CUTOFF)

per_inv = (steady.groupby('invocation')['duration_ms']
                 .agg(count='count', mean='mean', std='std',
                      cov_pct=lambda s: s.std(ddof=1) / s.mean() * 100)
                 .round(2))
per_inv
```

                count     mean    std  cov_pct
    invocation                                
    1              30  1391.70  10.13     0.73
    2              30  1407.38  17.81     1.27
    3              30  1386.00  13.68     0.99
    4              30  1408.88  28.10     1.99
    5              30  1394.62  20.94     1.50

``` python
means = per_inv['mean'].to_numpy()
between_mean = means.mean()
between_std  = means.std(ddof=1)
between_cov  = between_std / between_mean * 100
spread_pct   = (means.max() - means.min()) / between_mean * 100

print(f'Mean of per-invocation means  : {between_mean:8.2f} ms')
print(f'Stdev of per-invocation means : {between_std:8.2f} ms')
print(f'Between-invocations CoV       : {between_cov:8.2f} %')
print(f'Min mean / Max mean           : {means.min():8.2f} / {means.max():8.2f} ms')
print(f'Spread (max-min)/mean         : {spread_pct:8.2f} %')
```

    Mean of per-invocation means  :  1397.72 ms
    Stdev of per-invocation means :    10.01 ms
    Between-invocations CoV       :     0.72 %
    Min mean / Max mean           :  1386.00 /  1408.88 ms
    Spread (max-min)/mean         :     1.64 %

``` python
fig, ax = plt.subplots(figsize=(9, 4.5))

ax.errorbar(per_inv.index, per_inv['mean'], yerr=per_inv['std'],
            fmt='o', capsize=4, color='tab:blue',
            label='per-invocation mean ± stdev')

band = between_mean * 0.03
ax.axhline(between_mean, color='black', linestyle='-', linewidth=1,
           label=f'grand mean ({between_mean:.1f} ms)')
ax.axhspan(between_mean - band, between_mean + band, color='orange', alpha=0.15,
           label='±3% consistency band')

ax.set_xlabel('invocation')
ax.set_ylabel('steady-state duration [ms]')
ax.set_title('Per-invocation steady-state means '
             f'(iterations {WARMUP_CUTOFF}+; between-invocations CoV = {between_cov:.2f}%)')
ax.set_xticks(per_inv.index)
ax.legend()
ax.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()
```

![Image](/assets/img/nswi131-05-renaissance-evaluation-3.png)

#### Conclusion

Across the 5 JVM invocations, the steady-state mean per-iteration time ranges from a minimum to a maximum that span only a couple of percent of the grand mean. The **between-invocations coefficient of variation is well below the 3% threshold**.

It is consistend based on my criteria: "between-invocations CoV \< 3%" once we reach the steady state and the host CPU is tuned for stability.

This contradicts the expectation I had earlier in this section, which was based on the noisy all the exploration I was doing in task 1. The JVM non-determinism listed in the hypothesis (heap layout, JIT decisions, thread scheduling) is definitely present, but on this benchmark and on this hardware its effect on the steady-state mean is small. Actually below 1% in our data. The benchmark is therefore good to subsequent analyses (GC, parallelism) where a stable per-execution baseline matters.

**Notes** this conclusion is based on `j = 5` invocations. Five is enough to see whether means cluster tightly or spread wildly, but it is not a large sample. A run with more invocations could reveal an occasional outlier execution that this dataset missed.

------------------------------------------------------------------------

### 3. Mean benchmark performance estimation

#### Goal

> Determine how many measurements are needed to estimate mean benchmark performance (repetition time) with at most 1% error (expressed as width of 99% confidence interval for the mean relative to the mean).

#### Idea/problem

To find out how many measurement are needed, confidence interval has to be calculated. Since theoretical mean is not given, we need to use the one measured from the gathered data. This calls for a t-student method. The problem with this approach is that t-based confidence interval assumes independent samples. Within a single JVM invocation, consecutive repetitions are not independent (they share the same JIT state, heap layout, thread placement). A confidence interval on one invocation's repetitions can therefore be misleading. Reasonable N can stil be calculated, but it may be largely optimistic.

I also realized that this test essentialy generates expected per-iteration time of this benchmark on this specific machine, this specific JVM version, this specific kernel, this specific build of Renaissance, this specific system tuning. If we change any of those, the mean shifts. The answer to the original question will be different on every machine.

#### Approach

I think two interpretations of the mean benchmark performance are possible:

**1. Per-invocation mean** The mean repetition time inside of a single JVM invocation. This is the most straigh forward approach. Samples are repetitions within that single invocation.

**2. Cross-invocation mean** I established the idea idea that the per-invocation mean differs only a little (between-invocation CoV ~ 0.72%).

I think it is better to go for the cross-invocation mean because this way we also include the effects of JVM level variability to the tests. It is more honest for "the benchmark's mean performance". We also make the data a little bit less dependent, because we are using data from multiple invocations.

#### Expectation

Expecation based on my previous assesments would point to the idea that the N needed to have a 99% confidence interval will vary largely between different invocations, but could reach a gathered size in the cross-invocation interval.

#### Method

The idea behind the formula is simple: every time we take more samples, our estimate of the mean gets closer to the true mean. We can quantify "closer" using a **confidence interval**.

The width of that range depends on three things:

- **how noisy the measurements are** (standard deviation `s`) - noisier data needs more samples;
- **how many samples we have** (`N`) - more samples shrink the range, but slowly (we need 4× as many samples to halve the range);
- **how confident we want to be** - a multiplier `t` from the Student-t table, ≈ 2.576 for 99% with large N.

The standard formula for the half-width of the CI is `h = t · s / √N`. We want the full width (`2h`) to be at most 1% of the mean, i.e. `h ≤ 0.005 · mean`. Rearranging for N:

`N ≥ (t · s / (0.005 · mean))² = (t · CoV / 0.005)²`

So the required sample size depends only on the relative noisiness of the measurements (CoV = s / mean), not on the absolute mean. We compute this for each invocation separately, and also for the pooled sample of all 150 steady-state measurements.

``` python
from scipy import stats
steady = steady_state_durations(df, cutoff_iter=WARMUP_CUTOFF)
Z = 2.576
TARGET = 0.005  # relative half-width

def ci_row(x):
    n, m, s = len(x), x.mean(), x.std(ddof=1)
    t = stats.t.ppf(0.995, df=n-1)
    h = t * s / np.sqrt(n)
    return {'N': n, 'mean': round(m,2), 's': round(s,2),
            'CoV%': round(s/m*100, 2), 'CI_width%': round(2*h/m*100, 3),
            'N_needed': int(np.ceil((Z * (s/m) / TARGET)**2))}

per_inv = pd.DataFrame(
    [{'invocation': inv, **ci_row(sub['duration_ms'].to_numpy())}
     for inv, sub in steady.groupby('invocation')]
).set_index('invocation')
per_inv
```

                 N     mean      s  CoV%  CI_width%  N_needed
    invocation                                               
    1           30  1391.70  10.13  0.73      0.732        15
    2           30  1407.38  17.81  1.27      1.273        43
    3           30  1386.00  13.68  0.99      0.993        26
    4           30  1408.88  28.10  1.99      2.008       106
    5           30  1394.62  20.94  1.50      1.511        60

``` python
# Pooled across all invocations.
pd.DataFrame([ci_row(steady['duration_ms'].to_numpy())])
```

         N     mean      s  CoV%  CI_width%  N_needed
    0  150  1397.72  20.93   1.5      0.638        60

``` python
# How CI width shrinks with N (pooled, shuffled to break within-invocation correlation).
rng = np.random.default_rng(40)
x = rng.permutation(steady['duration_ms'].to_numpy())
ns = np.arange(5, len(x)+1)
widths = [2 * stats.t.ppf(0.995, df=k-1) * x[:k].std(ddof=1) / np.sqrt(k) / x[:k].mean() * 100 for k in ns]
first = ns[np.argmax(np.array(widths) <= 1.0)] if any(w <= 1.0 for w in widths) else None

fig, ax = plt.subplots(figsize=(9, 4))
ax.plot(ns, widths)
ax.axhline(1.0, color='red', linestyle='--', label='1% target')
if first: ax.axvline(first, color='gray', linestyle=':', label=f'crosses target at N={first}')
ax.set_xlabel('N'); ax.set_ylabel('99% CI width [% of mean]')
ax.grid(True, alpha=0.3); ax.legend()
plt.tight_layout(); plt.show()
```

![Image](/assets/img/nswi131-05-renaissance-evaluation-4.png)

#### Conclusion

**Across invocations:** the 150-sample pooled CI is already ~0.6 % wide, comfortably under the 1 % target. The formula gives **N ≈ 60** as the threshold. **Per invocation:** required N depends on that JVM's nondeterminism. About **15** for the cleanest invocation, up to **~110** for the noisiest. Three of five invocations do not yet meet the target with only 30 samples.

**Sanity check.** The growing-N plot above visualises the formula empirically. As N grows, the confidence interval width should shrink proportional to 1/√N. The curve has exactly that shape (steep drop early, flattening out as N grows) and crosses the 1 % target near the same N the formula predicts.

**Caveat.** Within-invocation repetitions are not strictly independent (shared JIT state), so per invocation confidence intervals are optimistic. Doing the calculation across the invocations injects between-execution variability and partially mitigates this. The number is also machine-specific as stated in the previous section. Same methodology on different hardware would give a different N.

------------------------------------------------------------------------

### 4. GC involvement

#### Goal

Determine whether a change of the garbage collector type will measurably impact the performance of the benchmark. Use the `-XX:UseXxxGC` options of the JVM (an overview of available garbage collectors is for example [here](https://docs.oracle.com/en/java/javase/26/gctuning/introduction-garbage-collection-tuning.html)).

#### Idea/problem

Benchmarks in Renassaince do a big garbage collection between repetitions via `System.gc()`.It partially prevents pollution of the gathered data via garbage collection. It does not prevent the GC from firing during the runtime of a single repetition. This experiment compares per-iteration steady-state time across different GC choices to see whether the choice has a measurable effect.

#### Approach

I run `5 invocations × 50 repetitions` of `game-of-life` (default parameters) once per GC, with the host CPU tuned for stability. The four GCs compared are:

| Flag                 | Collector                                      |
|----------------------|------------------------------------------------|
| `-XX:+UseG1GC`       | G1 (default, mixed concurrent + STW)           |
| `-XX:+UseParallelGC` | Parallel (throughput-oriented, stop-the-world) |
| `-XX:+UseSerialGC`   | Serial (single-threaded, stop-the-world)       |
| `-XX:+UseZGC`        | Z (low-pause, mostly concurrent)               |

For each GC I discard the first 20 iterations of each invocation as warm-up (per task 1) and compare the pooled steady-state mean per-iteration time with a 99% confidence interval (per task 3). As a supporting metric I also extract `environment.vm.collectors` from Renaissance's JSON output (`collection_count`, `collection_time_ms`). This tells me how much total GC work each collector did across one invocation, regardless of whether that work showed up in the per-iteration timings.

The driver supports `--gc` directly:

``` bash
bash -c '
for gc in G1 Parallel Serial Z; do                                                                                                                                                   
    ./analysis_scripts/run.sh task4 --gc "$gc"                                                                                                                                         
done                                        
'
```

#### Expectation

The benchmark itself is largely allocation-free in its hot loop. This grid is a reused `boolean[]` and the inner loop's body returns primitives. So my hypothesis is that **the choice of GC will have only a small measurable effect on the steady-state per-iteration time**, with the most likely cause of any difference being the cost of the forced GC itself.

#### Analysis

Load the steady-state samples for each GC (discarding the first 20 iterations of every invocation) and compare them.

##### GC activity gathered from the benchmark samples

``` python
import json
from pathlib import Path

gc_dirs = sorted(p for p in Path('data/task4').glob('gc=*') if p.is_dir())
gc_names = [d.name.split('=')[1] for d in gc_dirs]

gc_dfs = {}
for d, name in zip(gc_dirs, gc_names):
    df_gc = load_variant(d)
    gc_dfs[name] = steady_state_durations(df_gc, cutoff_iter=WARMUP_CUTOFF)

rows = []
for name, sub in gc_dfs.items():
    x = sub['duration_ms'].to_numpy()
    n, m, s = len(x), x.mean(), x.std(ddof=1)
    t = stats.t.ppf(0.995, df=n-1)
    h = t * s / np.sqrt(n)
    rows.append({
        'GC':              name,
        'N':               n,
        'mean [ms]':       m,
        'stdev [ms]':      s,
        'CoV [%]':         s / m * 100,
        '99% CI [ms]':     f'[{m-h:.2f}, {m+h:.2f}]',
        'CI width [%]':    2 * h / m * 100,
    })

gc_summary = (pd.DataFrame(rows)
                .set_index('GC')
                .sort_values('mean [ms]'))

(gc_summary.style
    .format({'mean [ms]':    '{:.2f}',
             'stdev [ms]':   '{:.2f}',
             'CoV [%]':      '{:.2f}',
             'CI width [%]': '{:.3f}'})
    .set_caption('Gathered steady-state per-iteration timing per GC '
                 '(150 samples each, sorted fastest -> slowest)'))
```

    <pandas.io.formats.style.Styler at 0x7f44fc71ead0>

``` python
fig, ax = plt.subplots(figsize=(8, 4))
order = gc_summary.index.tolist()
means = gc_summary['mean [ms]'].to_numpy()

ns    = gc_summary['N'].to_numpy()
ses   = gc_summary['stdev [ms]'].to_numpy() / np.sqrt(ns)
ts    = np.array([stats.t.ppf(0.995, df=int(n)-1) for n in ns])
halfs = ts * ses

ax.errorbar(order, means, yerr=halfs, fmt='o', capsize=5, color='tab:blue')
ax.set_ylabel('steady-state mean per-iteration time [ms]')
ax.set_title('Mean repetition time by GC (error bars = 99% CI half-width)')
ax.grid(True, alpha=0.3)
plt.tight_layout(); plt.show()
```

![Image](/assets/img/nswi131-05-renaissance-evaluation-5.png)

##### GC activity recorded by Renaissance

Renaissance records per-collector statistics in each invocation's JSON (`environment.vm.collectors`). This tells us how much GC work each collector actually did, regardless of whether that work landed inside or outside the measured region.

``` python
gc_meta_rows = []
for d, name in zip(gc_dirs, gc_names):
    for fp in sorted(d.glob('invocation_*.json')):
        env = json.load(open(fp))['environment']
        collectors = env['vm']['collectors']
        gc_meta_rows.append({
            'GC':         name,
            'invocation': int(fp.stem.split('_')[1]),
            'collectors': ' + '.join(c['name'] for c in collectors),
            'GC count':   sum(c['collection_count']   for c in collectors),
            'GC time [ms]': sum(c['collection_time_ms'] for c in collectors),
        })
gc_meta = pd.DataFrame(gc_meta_rows)

per_gc_activity = (gc_meta.groupby('GC')
                          .agg(collectors=('collectors', 'first'),
                               gc_count_mean=('GC count', 'mean'),
                               gc_count_std=('GC count', 'std'),
                               gc_time_mean_ms=('GC time [ms]', 'mean'),
                               gc_time_std_ms=('GC time [ms]', 'std'))
                          .rename(columns={
                              'collectors':       'collectors',
                              'gc_count_mean':    'GC count (mean)',
                              'gc_count_std':     'GC count (stdev)',
                              'gc_time_mean_ms':  'GC time [ms] (mean)',
                              'gc_time_std_ms':   'GC time [ms] (stdev)',
                          })
                          .sort_values('GC time [ms] (mean)'))

(per_gc_activity.style
   .format({'GC count (mean)':     '{:.1f}',
            'GC count (stdev)':    '{:.1f}',
            'GC time [ms] (mean)': '{:.1f}',
            'GC time [ms] (stdev)': '{:.1f}'})
   .set_caption('GC activity per invocation, averaged across 5 invocations '
                '(sorted by total GC time, low -> high)'))
```

    <pandas.io.formats.style.Styler at 0x7f44fc71df90>

The two tables order the GCs differently. The reason is most likely the time window: `GC time` in this table covers the JVM's entire lifetime (startup, warmup, all iterations, forced GCs), while per-iteration timings cover only iterations 21–50. A collector can be heavy in the bulk totals but light inside the timed iterations, and vice versa.

#### Conclusion

The GC choice does measurably affect per-iteration performance, but the effect is small (~ 2 % between the fastest and slowest collector) and the ordering is not what one might naively expect.

| GC       | Mean repetition (ms) | CoV % | CI width % | GC activity (ms / invocation) |
|----------|----------------------|-------|------------|-------------------------------|
| Parallel | ~1378 (fastest)      | 1.48  | 0.63       | ~790                          |
| Serial   | ~1387                | 1.66  | 0.71       | ~810                          |
| G1       | ~1400                | 1.52  | 0.65       | ~1295                         |
| Z        | ~1407 (slowest)      | 1.06  | 0.45       | ~1080                         |

The 99 % confidence intervals do not overlap between Parallel and Z, so the ~28 ms gap is a genuine difference, not measurement noise.

The ordering is surprising. My hypothesis was that Serial would be worst (single-threaded pauses) and the parallel/concurrent collectors would cluster together. The data contradicts this on two points:

1.  **Serial is mid-pack, not worst.** The hot loop allocates almost nothing, and Renaissance forces a full GC between every measured operation. Under those conditions a single-threaded GC is cheap because there is very little garbage to collect; its only disadvantage (long pauses on large heaps) never materialises.
2.  **Z is the slowest despite being the modern low-pause choice.** I couldn't come up with a reason why.

### 5. Parallelism level

#### Goal

> Determine whether the benchmark is embarrassingly parallel, that is, whether its performance (repetition time) is close to inversely proportional to the number of processor cores available. Use the `taskset` command to restrict the available processor cores.

#### Idea/problem

I would argue that the definition of embarassingly parallel workload is a little bit different than what we are working with here. It points to the idea that the partitioning of the problem to multiple cores is extremely simple as there is little or no dependency between the data. In this case the definition is more measurable: does the repetition scale inversely with the core count? I think it is closely related, but not equal. A workload can be embarassingly parallel and fail to scale linearly due to Amdahl's law, memory bandwidth, cache coherence, etc.

#### Approach

As the goal states, we will use `taskset` command to limit available processor cores. The invoke of the test looks like this:

``` bash
bash -c '                                                                                                                                                           45m 8s 21:36:00
./analysis_scripts/run.sh task5 --cpus 0           --param thread_count=1                                                                                                            
./analysis_scripts/run.sh task5 --cpus 0,2         --param thread_count=2                                                                                                          
./analysis_scripts/run.sh task5 --cpus 0,2,4,6     --param thread_count=4                                                                                                            
./analysis_scripts/run.sh task5 --cpus 0,2,4,6,8,10,12,14 --param thread_count=8                                                                                                 
'
```

I pick CPUs at even indexes (0, 2, 4, …) because on this machine the kernel pairs SMT siblings adjacently in the logical CPU numbering: logical CPUs 2k and 2k+1 share physical core k. Picking only even indexes therefore gives me one thread per distinct physical core, avoiding any contention from SMT siblings.

#### Expectation

Game of life inner loop reads from a current grid and writes to a separate next grid; threads partition the grid by row range and never write to overlapping cells. There is no synchronisation per cell, only a barrier at the end of each generation. This results in the problem being embarassingly parallel in the original meaning of the term. It is very simple to partition. I would expect the performance to be proportional to the number of processor cores and close to the linear scaling. This expactation might be wrong if the cores will start to congest with the memory. The grid is 1000x1000 of boolean values which is about ~1MB

#### Analysis

Load the steady-state data (iterations 21+) for each thread count and compute the 99% CI for the pooled mean per-iteration time. Speedup is computed against the 1-thread baseline; ideal scaling would be exactly linear with thread count.

``` python
configs = [
    (1, 'cpus=6_thread_count=1'),
    (2, 'cpus=0,2_thread_count=2'),
    (4, 'cpus=0,2,4,6_thread_count=4'),
    (8, 'cpus=0,2,4,6,8,10,12,14_thread_count=8'),
]

rows = []
for threads, cfg in configs:
    df_t5 = load_variant(f'data/task5/{cfg}')
    steady_t5 = steady_state_durations(df_t5, cutoff_iter=WARMUP_CUTOFF)
    x = steady_t5['duration_ms'].to_numpy()
    n, m, s = len(x), x.mean(), x.std(ddof=1)
    t_crit = stats.t.ppf(0.995, df=n-1)
    h = t_crit * s / np.sqrt(n)
    rows.append({
        'threads':       threads,
        'N':             n,
        'mean [ms]':     m,
        'stdev [ms]':    s,
        'CoV [%]':       s / m * 100,
        '99% CI [ms]':   f'[{m-h:.2f}, {m+h:.2f}]',
        'CI width [%]':  2 * h / m * 100,
    })

t5_summary = pd.DataFrame(rows).set_index('threads')
baseline_ms = t5_summary.loc[1, 'mean [ms]']
t5_summary['speedup']    = baseline_ms / t5_summary['mean [ms]']
t5_summary['efficiency [%]'] = t5_summary['speedup'] / t5_summary.index * 100

(t5_summary.style
   .format({'mean [ms]':    '{:.2f}',
            'stdev [ms]':   '{:.2f}',
            'CoV [%]':      '{:.2f}',
            'CI width [%]': '{:.3f}',
            'speedup':      '{:.2f}',
            'efficiency [%]': '{:.1f}'})
   .set_caption('Per-iteration timing and speedup vs. thread count '
                '(1-thread = baseline)'))
```

    <pandas.io.formats.style.Styler at 0x7f44fc71e0d0>

``` python
# Speedup curve with ideal-scaling reference.
fig, ax = plt.subplots(figsize=(8, 4.5))
xs       = t5_summary.index.to_numpy()
speedups = t5_summary['speedup'].to_numpy()
ax.plot(xs, speedups, 'o-', color='tab:blue', label='measured speedup')
ax.plot(xs, xs, 'k--', alpha=0.6, label='ideal linear scaling')
ax.set_xlabel('threads')
ax.set_ylabel('speedup vs 1 thread')
ax.set_title('Speedup vs thread count')
ax.set_xticks(xs); ax.set_xticklabels(xs)
ax.legend()
ax.grid(True, alpha=0.3)
plt.tight_layout(); plt.show()
```

![Image](/assets/img/nswi131-05-renaissance-evaluation-6.png)

#### Conclusion

The benchmark scales close to linearly up to 4 threads (~92–93% efficiency) and then loses some efficiency at 8 threads (~82%). Concretely:

| threads | mean (ms) | speedup | efficiency |
|---------|-----------|---------|------------|
| 1       | 5428      | 1.00×   | 100%       |
| 2       | 2905      | 1.87×   | 93%        |
| 4       | 1476      | 3.68×   | 92%        |
| 8       | 825       | 6.58×   | 82%        |

The 99% confidence intervals at 2 and 4 threads are tight (~1% of the mean). The 1-thread baseline has a wider CI (~4%) due to the bimodality discussed below, and the 8-thread CI is also around 4% because of an slow tail at that core count (which was explained on the lectures is typical when measuring on a operating system). My guess is all 8 physical cores being busy with the benchmark, so system activity (kernel work, GC, interrupts) has nowhere to go and occasionally preempts one of our threads. Even so, the means at consecutive thread counts are separated by far more than the CI widths, so the speedup numbers are well outside measurement noise.

So is the benchmark embarrassingly parallel? Structurally yes, but operationally only really approximately. The workload itself has no per-cell synchronisation (each thread writes to its own partition of the next grid), which is exactly the definition of embarrassingly parallel problem. The measured scaling is consistent with this. Close to linear in the multicore tests where the system has spare cores.

A grid this size (1000×1000 booleans, ~2 MB working set across two grids) fits in the 16 MB L3 of this CPU, so memory bandwidth is not a likely cause of the falloff. On a much larger grid we would expect bandwidth saturation to become the dominant scaling limiter, and the 8-thread efficiency would maybe drop further.

#### Caveats: single-core bimodality

The 1-core measurements turned out to be very noisy. Iterations are bimodal: most of them around 5600 ms, but a non-trivial portion at ~4000 ms (about 30% faster). This was surprising because the workload does the exact same work every iteration, and the system was tuned (governor pinned, boost off, single isolated core, CPU temperature at 52 °C).

I checked whether it was specific to the core I picked. I re-ran on CPU 0 and CPU 6 with identical settings and both showed bimodality, sometimes more pronounced, sometimes less. Two of my five CPU 6 invocations even came out cleanly slow, while the other three were mixed. So it is not a particular noisy core, but a property of running this benchmark single-threaded on this machine.

Importantly, the bimodality only shows up at `thread_count=1`. The 2, 4, and 8-thread runs do not have a fast mode at all. Their per-iteration times are tight and unimodal (8 threads has its own high CoV but it is a slow tail, not a fast spike). Whatever causes the fast iterations is specific to the single-threaded configuration.

Honestly, I do not know what causes it. I tried to look for some answers, found nothing relevant.

## Feedback

Total **10** points.

- I think your plots perfectly show why the Georges method for determining
  warmup fails - in some runs, CoV drops below 1% at the very start of
  the run, only to grow to around 2% to 4% afterwards.

- It is perhaps better to consider the number of runs and the number of
  repetitions within run separately when determining the "how much data
  for 1% accuracy" question. Since you consulted the Georges et al. paper
  on warmup, you might want to know there is a Kalibera et al. paper on
  this particular question too :-)

- Nice write up by the way, the AI help notwithstanding ...
