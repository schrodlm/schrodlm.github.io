---
lang: en
title: "NSWI131 03 benchmark design"
---
# Become Benchmark Designer

## Assignment

Your task is to consider several aspects of benchmark design, outlined below,
then pick one and implement a corresponding benchmark component in
the [Renaissance](https://renaissance.dev) benchmark suite.

Among the aspects to consider:

### Benchmark Workload Choice

The choice of workloads included in a benchmark suite depends on the purpose of the suite.
Typical constraints include:

- Size. The workload requirements and execution time should fit the suite.
- Realism. The workload should reasonably approximate a realistic application.
- Simplicity. The workload should be reasonably easy to run and integrate in the suite.
- Uniqueness. The workload should not be overly redundant with other workloads in the suite.
- Portability. The workload dependencies and portability should match that of the suite.
- Stability. The workload should be reasonably stable, or even deterministic.

If you are interested in this aspect of the benchmark design,
try your hand at designing a new workload module for Renaissance.
See the sources of the existing workloads in [the `benchmarks` directory](https://github.com/renaissance-benchmarks/renaissance/tree/master/benchmarks).

It is quite common to use components of existing open source applications as workloads.
Should you do that, please make sure to look at the relevant licensing conditions,
and disclose such use !

### Benchmark Workload Scaling

Given the commonly diverse range of platform parameters, a benchmark suite may need to scale
to run reasonably well on both small and large machines. Typical scaling axes include:

- Parallelism. When the available degree of parallelism changes,
  should the workload scale to perform the same computation
  more quickly, or should it scale to perform more work ?

- Memory usage. When significant memory consumption is desirable,
  how should the workload scale to consume more memory ? Should
  it work with larger data, or should it work with the same
  data in more copies ?

If you are interested in this aspect of the benchmark design,
try implementing scaling options for some of the workload modules in Renaissance.
See the configurable parameters of the existing workloads, implemented with the `@Parameter` annotation,
then pick a workload and provide more scaling options to it through these or additional configurable parameters.

### Benchmark Workload Validation

The typical purpose of a benchmark is to assess performance of a system on a particular task.
Among issues that can thwart this purpose, portability problems or unexpected optimizations
may lead to part of the workload being skipped with performance still reported.
To prevent such silent distortion of benchmark results,
a benchmark workload should perform result validation,
as a proof that the intended task was indeed
carried out.

If you are interested in this aspect of the benchmark design,
pick an existing workload in Renaissance that does not yet have validation and implement one.

### Benchmark Metric Collection

Sometimes, other metrics than just time need to be collected.
Examples may include hardware performance counter, garbage
collection activity, machine temperature, and so on.

If you are interested in adding more metrics to the benchmark harness, write a benchmark harness plugin that collects them.
See the sources of the existing plugins in [the `plugins` directory](https://github.com/renaissance-benchmarks/renaissance/tree/master/plugins).


### Alternatives

Your solution can pick a different suite or a different benchmark design aspect,
but you have to justify your choices. If not sure, consult prior to starting work.


### What to Submit

On the code side, either a patch to the current Renaissance sources,
or a link to a public repository with your modifications.
A report in `SOLUTION.md` that provides your reasoning,
and describes how to use your code.

## Solution

### The goal

I picked **Benchmark Workload Choice** as my primary goal (because it seemed the most interesting), with workload scaling and validation naturally also being part of the implementation.

I added a new benchmark module called `game-of-life` that simulates Conway-style cellular automata on a 2D grid with different rules. The benchmark lives at `benchmarks/game-of-life/` in the Renaissance fork. 

Here is the PR: https://github.com/renaissance-benchmarks/renaissance/pull/508

### Used AI

I used Claude Code with model Opus 4.7 for:
- Iterating on the benchmark design (especially around isolating the polymorphism - I had trouble to correctly isolate the polymorphism without any side effects)
- Reviewing my implementation in parallel through several agents to catch bugs and design issues

The agents provided very valuable feedback for me. Most importantly they caught that my first attempt at the polymorphic design would have been silently devirtualized by JIT's class hierarchical analysis, which is an optimization for non-overriden methods. The results seemed reasonable, but were not really due to the polymorphic dispatch.

### Why Game of Life?

Renaissance has around 30 benchamrks and none of them are grid-based numeric kernels. There's no representative for the "tight numeric loop with regular spatial memory access" pattern that comes up in scientific computing, image processing, and physical simulations.

Game of Life fits that gap nicely. Concretely:

- **Size**: Default configuration finishes a measured run in ~20 seconds (`77.26s user, 0.54s system, 376% cpu, 20.663 total`), which lands at the low end of what other Renaissance benchmarks take. Fast enough not to slow down CI, slow enough to be statistically meaningful.
- **Simplicity**: ~200 lines of Java, no third-party dependencies. Five tiny rule classes plus the main simulation loop and parallelization.
- **Stability**: Fully deterministic, so same seed produces the same checksum every run.
- **Portability**: Pure Java, JDK only.
- **Realism**: Cellular automata are used in scientific modeling and simulation (lattice models, image dilation/erosion, agent-based simulation). The neighbor-counting + state-update pattern is also a generalizable stencil computation that shows up in PDE solvers, image filters, and CFD kernels.

### What it does

Standard Conway's Game of Life:
- Initialize boolean grid with ~25% of cells alive (deterministic seed).
- For n generations, compute the next grid where each cell is alive based on its 8 neighbors.
- Parallelize across worker threads using a fixed thread pool.
- Validate the final state via a precomputed checksum.

Pretty uninteresting, but the most important design decision (I think) is that there's a fourth scaling axis I'll discuss below that turns this into something that tries to expose JVM-specific behavior.

### Scaling axes

The assignment explicitly mentions parallelism scaling and memory scaling. I implemented four orthogonal scaling parameters:

| Parameter      | What it scales     |
|----------------|--------------------|
| `grid_size`    |  Memory footprint  |
| `iterations`   |  Compute work      |
| `thread_count` |  Parallelism       |
| `rule_count`   | JIT-pressure       |


### Validation

Every benchmark run validates a checksum of the final grid state. The expected value isn't hardcoded, it's computed in the setup by running the simulation once before measurement. 

### The rule_count parameter (the interesting part)

Each cell's state transition is computed by calling a `Rule` object's `nextState()` method. There are 5 different rule classes (Conway's B3/S23, HighLife B36/S23, Seeds, Day and Night, Life Without Death). The `rule_count` parameter controls how many of those classes are actually used in the schedule.
- `rule_count=1` is pure Conway
- `rule_count=5` cycles through all five.

So, the virtual call site `schedule[i].nextState(...)` sees `rule_count` distinct concrete types over its lifetime. This is the JVM's monomorphic -> bimorphic -> megamorphic transition.

**Why this matters for a JVM benchmark suite:** JIT's inline cache state determines whether the call gets inlined (and the surrounding loop optimized) or falls back to indirect dispatch. Renaissance is meant to expose JIT differences across implementations (HotSpot C2, GraalVM, OpenJ9). None of the existing benchmarks isolate this.

#### What I had to do to make this *actually work*
This is where the Claude reviews really did the work to be honest. My first implementation looked sensible to me but was silently broken. I had a setup like:

```java
abstract class BitmaskRule implements Rule {
  protected final int birthMask;
  protected final int surviveMask;

  @Override
  public final boolean nextState(boolean alive, int n) { 
    int mask = alive ? surviveMask : birthMask;
    return ((mask >>> n) & 1) != 0;
  }
}
final class ConwayRule extends BitmaskRule { ConwayRule() { super(0b1000, 0b1100); } }
// 4 more subclasses using the same format
```

The agents flagged that this would be **silently devirtualized by JIT's Class Hierarchy Analysis** because the `final` parent method is the only resolution target for any subclass. The call site becomes a direct inlined call regardless of how many concrete types are in the schedule. `rule_count=1` and `rule_count=5` would have produced identical machine code.

The fix is counterintuitive: have each subclass *override* `nextState` with an *identical body*, so the JIT sees five distinct `Method*` entries even though they do the same work. CHA can't collapse five overrides into one.

There were several other problems the agents helped me eliminate:

- **Per-rule work asymmetry**: my original Rule classes had different numbers of `if`-branches (Conway: 2-3, Day & Night: 5+). Slowdown could've been "the average rule got heavier" rather than "dispatch became slower." Fixed by encoding the rules as bitmasks so all rules execute identical bytecode and only the constants differ.
- **`i % paletteLen` in the hot loop**: I was originally picking the rule per cell with a modulo, which is a pretty expensive operation. Fixed by prebuilding a `Rule[totalCells]` schedule once in setup.

I also added a `same_rule` parameter as an experimental control. When `same_rule=true`, the schedule is filled with N copies of `ConwayRule` instead of N distinct types. same array length, same memory footprint, same loop, but the call site stays monomorphic regardless of `rule_count.

#### The data
Running the default configuration with `grid_size=1000, iterations=100, thread_count=4` and varying `rule_count`:

- `rule_count=1`: roughly 185 Mcells/s steady-state, ~535 ms/iteration.
- `rule_count=5, same_rule=true`: roughly 185 Mcells/s, ~535 ms/iteration.
- `rule_count=5`: roughly 110 Mcells/s steady-state, ~915 ms/iteration. (about 40% slower)

That third measurement is the important one. `rule_count=5, same_rule=true` and `rule_count=1` differ only in how many `ConwayRule` instances are in the schedule (5 vs 1). They run at the same speed. So the 40% slowdown when going to `same_rule=false` is not from cache effects, branch prediction, or memory layout. It is specifically from the call site seeing five concrete types instead of one.

### Limitations
A few honest caveats:

1. **The "five different rules in one grid" framing is somewhat artificial**. Real Game of Life uses one rule. I don't think this hurts the benchmark, because the polymorphism axis is the JVM feature, not a realism claim. Conway's classic GoL is what runs at `rule_count=1`.
2. **The `countNeighbors` function does `i / gridSize` and `i % gridSize` per cell**. That's a real `idiv` in the hot loop. I deliberately didn't fix it, because it's the same on every impl, so it's a constant factor and doesn't affect the comparison. Fixing it would slightly speed everything up but wouldn't change the polymorphism effect.

### How to use
Build the harness JAR:

```
./tools/sbt/bin/sbt renaissancePackage
```

Run with default parameters:

```
java -jar target/renaissance-gpl-*.jar game-of-life
```

Compare polymorphism:
```
java -jar target/renaissance-gpl-*.jar -o rule_count=1 game-of-life
java -jar target/renaissance-gpl-*.jar -o rule_count=5 game-of-life
```

Run the control to verify the inline-cache attribution:

```
java -jar target/renaissance-gpl-*.jar -o rule_count=5 -o same_rule=true game-of-life
```

## Feedback

Looks decent enough. It would be interesting to see whether other than
balanced profiles (some targets called more often than others) brings
new information ...

Total **10** points.
