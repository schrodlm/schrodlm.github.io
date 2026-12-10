---
lang: en
title: "NSWI131 04 disl method duration"
---
# Measure Method Duration without Nested Calls (with DiSL)

## Assignment

### Overview

The goal of this assignment is to provide some opportunity to play with bytecode instrumentation.
The tool of choice is [DiSL](https://gitlab.ow2.org/disl/disl). Please note that DiSL may not
support the latest Java versions, versions up to 21 should work fine.

To familiarize yourself with DiSL, take a look at the examples in the `examples` directory.
All examples can be run with `ant run` and the features demonstrated in the examples
should be enough to solve the assignment. Notable examples include:

- `smoke` - a minimum example demonstrating the `before` and `after` advice on a method,
- `local` - an example demonstrating the use of a synthetic local variable,
- `scope` - limiting instrumentation scope,
- `marker` - implementing custom marker,
- `guard` - using guards to restrict instrumentation,
- `static` - using and implementing static context,
- `dynamic` - using dynamic context.

### Assignment

Use DiSL to write an instrumentation that will measure the duration of a method call,
minus the duration of any nested method calls encountered. For example:

```
void inner () {
    // Something that takes 5s
}

void measured_method () {
    // Something that takes 3s
    inner ();
    // Something that takes 4s
}
```

Your instrumentation should report the method duration of 7 s, not 12 s.

The `Main.java` file contains an example application that
executes nested method calls and reports the duration.
Your solution can use this application for testing,
but it should work with any application and any
method (the measured method must be selected
with a compile time constant, there must be
no mention of the nested method names).

Your instrumentation should treat the nested call to `System.currentTimeMillis` as part
of the measured method and not subtract its duration from the measured duration.

### What to Submit

A report in `SOLUTION.md` showing the output of your tool on the `Main.java` example,
together with the `build.xml` file and `src-app` and `src-inst` directories that follow
the structure of DiSL distribution examples. Ideally, copying your solution to the DiSL
distribution examples directory and doing `ant run` should just work.

## Solution

I created the tool using mostly hints from other examples in DiSL repository and the dislintro.pdf also provided in the repository.
You can just copy it into disl/examples and it should just work.

To be honest I was kinda confused about the expectation that the nested function should report 3 and 4 second respectively when most logic is actually done in inner `System.currentTimeMillis()`. I assumed that you want to exclude nested timing of methods that are "outside" of our project so I introduced: 

```java
public class AppCallGuard {

	@GuardMethod
	public static boolean isApplicable(InvocationStaticContext isc) {
		return "Main".equals(isc.getOwnerInternalName());
	}
}
```
It is not that pretty, but it gets the job done. I assume for more general purpose timing, we would need more complex mechanisms to ignore the nested calls that are not part of "our logic".

### Output

```bash
Picked up JAVA_TOOL_OPTIONS: -Dsun.java2d.uiScale=3.0 -Dsun.java2d.uiScale.enabled=true
Buildfile: /home/schrodlm/mff/disl/examples/nonrecursive_timing/build.xml

build-app:

build-inst:

build:

run:
     [exec] Picked up JAVA_TOOL_OPTIONS: -Dsun.java2d.uiScale=3.0 -Dsun.java2d.uiScale.enabled=true
     [exec] Picked up JAVA_TOOL_OPTIONS: -Dsun.java2d.uiScale=3.0 -Dsun.java2d.uiScale.enabled=true
     [exec] Picked up JAVA_TOOL_OPTIONS: -Dsun.java2d.uiScale=3.0 -Dsun.java2d.uiScale.enabled=true
     [exec] Main.<clinit>: self=0 ms: nested=0 ms, total=0 ms
     [exec] Main.subroutine: self=4000 ms: nested=0 ms, total=4000 ms
     [exec] Main.subroutine: self=3000 ms: nested=0 ms, total=3000 ms
     [exec] Main.interesting: self=5000 ms: nested=7001 ms, total=12002 ms
     [exec] Took 12002 ms [res 16].
     [exec] The interesting method duration should be around 5 s.
     [exec] The nested method duration should be around 7 s.
     [exec] The total duration should be around 12 s.
     [exec] Main.main: self=61 ms: nested=12002 ms, total=12063 ms

BUILD SUCCESSFUL
Total time: 17 seconds
```

For fun I include the implementeation without `AppCallGuard` as well:
```bash
     [exec] Picked up JAVA_TOOL_OPTIONS: -Dsun.java2d.uiScale=3.0 -Dsun.java2d.uiScale.enabled=true
     [exec] Picked up JAVA_TOOL_OPTIONS: -Dsun.java2d.uiScale=3.0 -Dsun.java2d.uiScale.enabled=true
     [exec] Picked up JAVA_TOOL_OPTIONS: -Dsun.java2d.uiScale=3.0 -Dsun.java2d.uiScale.enabled=true
     [exec] Main.<clinit>: self=0 ms: nested=0 ms, total=0 ms
     [exec] Main.subroutine: self=1355 ms: nested=2644 ms, total=4000 ms
     [exec] Main.subroutine: self=1016 ms: nested=1984 ms, total=3000 ms
     [exec] Main.interesting: self=1693 ms: nested=10309 ms, total=12002 ms
     [exec] Took 12002 ms [res 4].
     [exec] The interesting method duration should be around 5 s.
     [exec] The nested method duration should be around 7 s.
     [exec] The total duration should be around 12 s.
     [exec] Main.main: self=0 ms: nested=12070 ms, total=12070 ms
```
