---
lang: en
title: "NSWI131 final task"
---
# Measuring the CPU overhead of G-code decoding

## Semestrální práce (PDF)

![Image](/assets/img/NSWI131%20semestr%C3%A1ln%C3%AD%20pr%C3%A1ce.pdf)

## Write-up (full version)

#### Introduction

Practically all FFF (fused filament fabrication) 3D printers currently use .gcode files as a way to represent and provide sequences of instructions. G-code is to a 3D printer roughly what assembly is to a CPU, but worse. Worse for several reasons:

1.  No specialized hardware is present in 3D printers to natively execute G-code instructions. Everything is interpreted in firmware.
2.  The format was not originally intended for 3D printers. It was developed for CNC machines and standardized as ISO 6983 \[2\].
3.  The standard is old and machine-tool-oriented \[3\], and 3D-printer firmwares (Marlin, BuddyFW, Klipper) have each adopted slightly different dialects of it.
4.  Its plain-text form is very verbose \[4\].

It is clear that the G-code format is far from perfect. A 3D printer is a real-time system driven by embedded hardware: step generation sets hard deadlines, and every move needs to happen at exactly the right time. It also has very limited memory. The STM32F427/F429 microcontrollers used in Prusa's MK4-class and Core One printers have 256 KB of SRAM in total \[7\]. The decoding stage examined in this write-up is, however, not itself hard real-time. It is a producer decoupled from the hard real-time consumer by an 8 KiB prefetch buffer \[8\]. Decoding fails by falling behind the rate at which the printer drains that buffer.

For these and other reasons, Prusa Research introduced a number of changes to the G-code representation, while keeping the semantics the same:

1.  .bgcode, a binary G-code container format \[4\]
2.  optional per-file character packing using [MeatPack](https://github.com/scottmudge/OctoPrint-MeatPack) \[6\], an encoding that stores the most common G-code characters in four bits each
3.  optional per-file block compression using [heatshrink](https://github.com/atomicobject/heatshrink), a compression library for embedded systems by Atomic Object \[4, 5\]

There are also integrity and security mechanisms:

1.  CRC32 checksums of bgcode blocks \[4\]
2.  Symmetric encryption (AES) of print files (optional)

The timing is critical, yet to my knowledge no systematic measurement exists of what decoding with or without each of these features actually costs in CPU cycles. That is what I attempt in this write-up. Throughout the text I use the term *decoding*. Decoding is a process of turning file bytes into plain-text G-code lines (container handling, decompression, unpacking). This differs from *parsing*, which means interpreting the meaning of a line, e.g. extracting the coordinates of a G1 move. Only decoding is measured here.

Concretely, this experiment aims to answer:

- **Q1:** How many CPU cycles per command (and per encoded byte) does each combination of encoding features cost on the target microcontroller?
- **Q2:** Do these costs depend on the content of the printed model (many short curved segments vs. long straight moves)?
- **Q3:** How much headroom does the decoding stage retain over the printer's command consumption rate at high print speeds?

### AI assistance disclosure

I used **Claude (Anthropic, "Opus 4.8 - 1M context", via Claude Code in the terminal)** as an assistant throughout this assignment. The model had access to my notebook, the experiment data, the firmware source, and my shell.

Concretely:

- **The benchmark harness** (`decode_benchmark.cpp/.hpp` in the firmware fork) - the DWT-timed measurement loop, the crash-safe resume, and the storage-vs-decode split were written with the model. A serialization bug that had silently corrupted the first campaign (`%llu` printing as literal `lu` under newlib-nano) was diagnosed and fixed this way.
- **The on-printer progress screen** - the GUI screen that shows the running campaign was drafted by the model against my requirements, then run through several independent adversarial code reviews (also model-driven) before flashing, which caught real bugs including a measurement bias where display rendering was stealing cycles inside the timed loop.
- **The analysis script** (`analyze_decode.py`) - the factorial effects, allocation of variation, the pilot sample-size calculation, and the residual diagnostics were implemented with the model and checked by me.
- **Citations** - I of course forget all about citation, claude was able to skim through the whole document and find all relevant references that should've been citations and add them when the write-up was done.
- **Data handling and plots/tables** - exporting the Q3 telemetry, the summary tables in the Outputs section, and various sanity checks were generated from my descriptions.
- **Wording** - the model helped phrase parts of the markdown, gave clearer explanations than my own English could. This is true for only the really technical parts. Most of the time I left you, the reader, with my high-school grade english.
- **Correctness** - several results were rewritten after the model verified the numbers and found my first explanation was wrong (this happened with the MeatPack "savings" and the additive-vs-multiplicative claim).

The experimental design, the hardware decisions, the interpretation of the results, and the final wording are my own. Every number in the notebook traces to data I collected on my own printer, and every claim is one I have checked. The model accelerated the implementation and, more usefully, refused to let weak reasoning stand.

#### Motivation

There are several distinct reasons for doing this performance evaluation.

##### Decisions based on educated guesses

To my knowledge, nobody at Prusa has quantified what bgcode, heatshrink, MeatPack or CRC actually cost per command on a real MCU. Choices about how G-code is stored, compressed and secured have so far been guided by educated reasoning, memory constraints and bugs showing up, rather than by systematic measurement of CPU cost.

Several questions can be answered by providing concrete numbers for future decisions, questions like:

- How much does turning on encryption actually cost?
- Does MeatPack pay for itself, given that it trades CPU work for smaller files?

It is still important to understand the numbers only as a snapshot tied to one compiler version, one set of flags, one MCU.

##### The harness

The numbers rot, but the workflow, if written well, can provide a repeatable measurement for future implementation changes. New format, a different compressor, a rewritten reader can now use solid before/after comparison with confidence intervals. It is arguably worth more than the numbers themselves.

##### Finding out the current state

A 3D printer is a very delicate and complex machine, with many concurrent activities competing for a single CPU core. Establishing how reading and decoding currently perform can reveal the conditions under which micro-stutters occur: decoding falls behind the rate at which the printer consumes commands, the prefetch buffer drains, and the motion planner starves.

#### Tested system

##### Firmware

As a open source enthusiast and a firmware engineer for Prusa Research. I will be performing this evaluation on a Prusa platform. This means that I will use [BuddyFW](https://github.com/prusa3d/Prusa-Firmware-Buddy). A firmware written for Prusa FFF printers. Newest released version of BuddyFW will be used, which is [6.9](https://github.com/prusa3d/Prusa-Firmware-Buddy/releases/tag/v6.9.0).

The codebase is open-sourced and is written mostly in C++23. The codebase is open source and written mostly in C++23. At its core it uses a heavily modified Marlin as an embedded library for motion control. The rest of the firmware, including the whole G-code ingestion pipeline studied here is original code.

###### Boundaries

The firmware runs directly on the MCU: no operating system in the desktop sense, no processes, no virtual memory. Scheduling is provided by FreeRTOS, a lightweight real-time kernel. For this experiment the important consequences are:

1.  **Heap allocation is rare and confined to initialization.** For example, the AES decryptor is allocated once when a stream is opened. The per-command path works only with fixed preallocated buffers. Timing is therefore not polluted by allocator variance.
2.  **All pipeline buffers are fixed-size** (the 8 KiB prefetch ring, fixed command buffers). There is no dynamic buffering that could change behavior depending on content.
3.  **No exceptions, no RTTI** (`-fno-exceptions`, `-fno-rtti`). The host-side harness has to compile the measured code with the same flags to stay comparable.
4.  **Scheduling is preemptive and priority based.** A measurement can be interrupted by a higher-priority task or an ISR. The methodology has to account for that.
5.  **Everything shares a single core.** CPU time spent decoding is taken directly from everything else the printer does.

##### Hardware

Tests were run on an unmodified Original Prusa CORE One. Its main control board (the "xBuddy") is built around an STM32F427ZI microcontroller \[7\]:

- **CPU:** ARM Cortex-M4F, single core, with a single-precision hardware FPU (the Cortex-M4 is an in-order, single-issue core with no speculative execution and only the small ART flash cache, far more deterministic than any desktop CPU)
- **Clock:** 168 MHz system clock (PLL from external crystal; AHB 168 MHz, APB1 42 MHz, APB2 84 MHz)
- **Memory:** 2 MB on-chip flash; 256 KB SRAM, of which 64 KB is core-coupled memory (CCM) inaccessible to DMA
- **Print-file storage:** USB flash drive on a USB-A host port (FatFS over tinyusb)
- **Timing instrument:** the Cortex-M4 DWT cycle counter, enabled at boot, provides single-cycle resolution. As a 32-bit counter at 168 MHz it overflows after ~25.6 s, so measured regions must be shorter or overflow-corrected

The CORE One additionally carries an "xBuddy Extension" co-processor board (STM32H503) handling auxiliary peripherals. The G-code decoding pipeline runs entirely on the main xBuddy MCU. The extension is relevant only in that MODBUS communication with it consumes a small share of the main MCU's CPU time during real prints.

##### Additional software

Before the printer even enters the picture, the print file has to be created. The software that does it is called a slicer, it cuts a 3D model (STL, 3MF) into layers and converts it into G-code commands. I will be using [PrusaSlicer](https://github.com/prusa3d/PrusaSlicer).

Prusa slicer decided, per file at export time, which format features to apply:

- plain .gcode or .bgcode
- MeatPack packing
- heatshrink compression
- encryption

##### Pipeline

**Compression only ever happens in the slicer software. The firmware never compresses print files, it only decodes them.**

When a USB stick with the exported file is connected to the printer, the firmware communicates with it through tinyusb (a USB host stack) and mounts its filesystem using FatFS. From that point on, the print file can be read like a regular file.

The whole printing-from-media loop then looks like this:

1.  Read one G-code command from the prefetch buffer.
2.  Check the correctness of the result.
3.  Pass the command into the Marlin G-code queue, where it gets parsed and fed to the motion planner.

This is the easiest look at the whole loop. It has to be robust, so a lot of other things are done on top of it (error recovery, pauses, power panic), but this is the crux.

###### The process of filling the prefetch buffer

Filling happens concurrently with the print loop. A isolated worker thread keeps the prefetch buffer filled ahead of time and a print is only allowed to start once the buffer is full. The worker thread loops over two functions until the buffer is full or the file ends:

1.  `fetch_command` pulls characters from the **G-code reader** one at a time and assembles them into one gcode command in a command buffer
2.  `fetch_flush_command` takes the finished command from the command buffer and writes it into the prefetch buffer.

###### The G-code reader

This is the measured stage. The reader is what `fetch_command` pulls characters from, and it is where the file format is actually decoded. All readers implement one interface (`IGcodeReader`). Typical OOP approach, there is one implementation for .gcode and one for .bgcode:

``` cpp
// simplified
Result stream_get_line(GcodeBuffer &line) {
    // .gcode:  read characters from the file and assemble a line
    // .bgcode: per block, undo what the slicer applied, in reverse order:
    //   1. verify the CRC32 checksum  (hardware CRC unit on the printer)
    //   2. decrypt AES-128-CBC        (purely done in software, encrypted files only)
    //   3. decompress heatshrink
    //   4. unpack MeatPack
    // ...then assemble a line from the decoded characters
}
```

For plain .gcode the reader does little more than assemble lines. For .bgcode, which of the steps actually run depends on how the slicer exported the file, and that is exactly what makes it usable as experiment.

*What is being measured.* From encoded file bytes to a plain-text G-code line returned by `stream_get_line()`. The prefetch compaction and compression are configuration-independent and are measured once, separately, so their cost can be accounted for in the headroom model. Storage I/O and everything in the print loop are out of scope.

![Image](/assets/img/nswi131-final-1.png)

*Figure 1: The G-code ingestion pipeline — from slicing and export in PrusaSlicer, through the USB stick, to decoding in BuddyFW.*

### Experiment design

What approaches and methods we will be using during this experiment.

#### Factors and levels (factorial design)

This experiment introduces a lot of combinations to test. We already presented a lot of options as how the G-code format can be encoded in Prusa ecosystem.

- format (plain/.bgcode)
- MeatPack (on/off)
- heatshrink (on/off)
- CRC (on/off)
- encryption (on/off)

Instead of testing each one separately and then glueing the results together I decided to adopt an experimental design described in *The Art of Computer Systems Performance Analysis* by Raj Jain \[9\]. This method tests several input variables at once to observe their combined impact.

**Core Definitions**

- **Factor**: An independent variable being manipulated or controlled in the experiment.
- **Level**: A specific value, setting, or category assigned to a factor.
- **Response variable**: the measured output: CPU cycles per command (and per encoded byte).
- **Main effect**: the average impact of one factor on the response, averaged over all combinations of the other factors.
- **Interaction**: when the effect of one factor depends on the level of another (e.g. if MeatPack unpacking costs more when heatshrink is also on). Detecting these is one of the reasons for choosing this design.

| Factor           | Levels   | Where the level is set                         |
|------------------|----------|------------------------------------------------|
| MeatPack         | on / off | slicer, at export                              |
| heatshrink       | on / off | slicer, at export                              |
| CRC verification | on / off | firmware reader (`ignore_crc` flag), same file |
| encryption (AES) | on / off | slicer / internal tooling, at export           |

*Note that all four factors only exist inside the .bgcode format. Plain .gcode has none of them. The design is therefore not a clean $2^5$.*

Instead of forcing everything into one messy quasi-$2^5$, the experiment splits into two clean pieces:

1.  **A full $2^4$ factorial within .bgcode**: MeatPack $\times$ heatshrink $\times$ CRC $\times$ encryption = 16 configurations, testing all combinations.
2.  **A pairwise comparison for the container itself**: plain `.gcode` vs. `.bgcode` with everything off. This isolates the overhead of the block structure alone, and is analyzed as a simple comparison of two alternatives, not as a factor.

##### The model

For our four factors we code MeatPack, heatshrink, CRC and AES as $x_{\text{meat}}, x_{\text{heat}}, x_{\text{crc}}, x_{\text{aes}} \in \{-1, +1\}$ (off / on). One measurement of the response (cycles per command) is then modeled as

$$
\begin{aligned}
y ={}& q_0 && \text{mean response} \\[3pt]
  &+ q_{\text{meat}}\, x_{\text{meat}}
   + q_{\text{heat}}\, x_{\text{heat}}
   + q_{\text{crc}}\, x_{\text{crc}}
   + q_{\text{aes}}\, x_{\text{aes}} && \text{main effects} \\[3pt]
  &+ q_{\text{meat} \times \text{heat}}\, x_{\text{meat}} x_{\text{heat}}
   + q_{\text{meat} \times \text{crc}}\, x_{\text{meat}} x_{\text{crc}}
   + q_{\text{meat} \times \text{aes}}\, x_{\text{meat}} x_{\text{aes}} && \text{two-way interactions} \\
  &+ q_{\text{heat} \times \text{crc}}\, x_{\text{heat}} x_{\text{crc}}
   + q_{\text{heat} \times \text{aes}}\, x_{\text{heat}} x_{\text{aes}}
   + q_{\text{crc} \times \text{aes}}\, x_{\text{crc}} x_{\text{aes}} \\[3pt]
  &+ q_{\text{meat} \times \text{heat} \times \text{crc}}\, x_{\text{meat}} x_{\text{heat}} x_{\text{crc}}
   + q_{\text{meat} \times \text{heat} \times \text{aes}}\, x_{\text{meat}} x_{\text{heat}} x_{\text{aes}} && \text{three-way interactions} \\
  &+ q_{\text{meat} \times \text{crc} \times \text{aes}}\, x_{\text{meat}} x_{\text{crc}} x_{\text{aes}}
   + q_{\text{heat} \times \text{crc} \times \text{aes}}\, x_{\text{heat}} x_{\text{crc}} x_{\text{aes}} \\[3pt]
  &+ q_{\text{meat} \times \text{heat} \times \text{crc} \times \text{aes}}\, x_{\text{meat}} x_{\text{heat}} x_{\text{crc}} x_{\text{aes}} && \text{four-way interaction} \\[3pt]
  &+ e && \text{experimental error}
\end{aligned}
$$

With 16 configurations the model has exactly 16 coefficients (1 mean, 4 main effects, 6 two-way, 4 three-way, 1 four-way). The effects are computed with a *sign table*: every $q$ is a signed average of the 16 configuration means. The model measures everything relative to the mean response (the average over all configurations). $q_i$ is the deviation from the mean in each direction. This means that switching a factor from off to on changes the response by $2q$ on average.

**Repetitions (the $2^4 r$ design)**: every configuration is measured $r$ times, which gives an error term and therefore confidence intervals on every effect. This is what separates a real interaction from noise.

##### Domain type

Fixed toll. "Turning this feature on costs $+50$ cycles per command, always." Percentage. "Turning this feature on makes everything $\times 2$ slower."

Both are pretty reasonable ways for hardware to behave. The factorial is fitted assuming fixed tolls (costs add). Whether that assumption holds is something the data decides, not something we assume. I will measure each configuration $r$ times. The repeats should never come out identical, each cell wiggles around its average:

- Fixed-toll world: the wiggle is about the same absolute size everywhere. The 100-cycle configurations wiggle by $\pm 3$ cycles, and the 1000-cycle configurations also wiggle by $\pm 3$.
- Percentage world: noise scales with size. The 100-cycle cells wiggle by $\pm c$, the 1000-cycle cells by $10 \cdot c$. Same percentage, growing absolute size.

If the percentage world is detected, the identical analysis is applied to $\log y$ instead of $y$. Logarithms turn multiplicative effects into additive ones, so our model survives unchanged. The effects are then interpreted as ratios ("feature X makes decoding n times slower") instead of cycle differences.

##### Why this approach

1.  It reveals whether the impact of one factor depends on another
2.  Every run contributes to the estimate of every factor's effect, so the information gained per test run is much bigger (a one factor at a time run evaluates only a single factor)
3.  I wanted to try something different/new

#### G-code files

The factorial design answers what each format feature costs. But the decode stages do not process "models", they process characters and bytes and different models produce very different character and byte patterns. A sculpture full of tiny curved segments turns into millions of short G1 commands (moves). A simple box turns into fewer, longer, more repetitive ones.

If we measured a single file, every result in this write-up would silently mean "the cost for this one file". By measuring several deliberately different content profiles, the results become reasonable claims with at least mildly defined scope.

##### What G-code looks like

A quick look at the format itself, since everything in this section works with its characters and bytes. G-code is plain text, one command per line. The first word says what to do, the rest are parameters, and `;` starts a comment:

``` gcode
G1 X118.377 Y95.766 E.05220
G1 X118.019 Y96.058 E.01587
G1 X117.652 Y96.340 E.01592
M104 S215 ; set nozzle temperature
```

`G1` is a linear move: "go to X, Y (millimeters) while extruding E millimeters of filament." A print is essentially thousands of such lines, a curved surface is approximated by thousands of short straight `G1` segments in a row.

Two properties of this text matter for everything below:

1.  **The structure repeats, the digits do not** Every move line is `G1 X___ Y___ E___` with only the numbers changing. This repetition is exactly what a compressor can exploit.

2.  **The character set is tiny** A move line consists almost entirely of digits, `.`, space and a handful of letters. That is a property a specialized packer can exploit per character. Comments and text parameters are the exception.

##### .bgcode

The same print, exported both ways. Plain .gcode is one text stream. Commands and metadata alike, metadata living in comments:

``` gcode
; generated by PrusaSlicer 2.9.6
; thumbnail begin 16x16 ...
; <hundreds of lines of base64-encoded PNG>
; thumbnail end
G1 X118.377 Y95.766 E.05220
G1 X118.019 Y96.058 E.01587
M104 S215
; prusaslicer_config = begin
; layer_height = 0.2
; <hundreds more config lines>
; prusaslicer_config = end
```

.bgcode splits the same information into typed blocks:

``` text
[file header]        magic, version, checksum type
[file metadata]      producer = PrusaSlicer 2.9.6
[printer metadata]   printer model, nozzle, ...
[thumbnail]          the PNG as raw bytes (no base64)
[print metadata]     filament used, time estimate, ...
[slicer metadata]    layer_height = 0.2, ... (the whole config)
[G-code block #1]    "G1 X118.377 Y95.766 E.05220\nG1 X118.019..."
[G-code block #2]    ...next chunk of commands...
```

##### Block

A block is a ~12-byte header (type, compression, sizes) + payload + an optional CRC32. The G-code text is chunked into 64 KiB blocks, split at line boundaries.

Three most important things that stem from this:

1.  **The commands are unchanged.** G-code is never translated into binary instructions. With every optional factor off, the G-code blocks hold the identical ASCII text, and the container costs about 16 bytes per 64 KiB of it.

2.  **The block is what makes the optional layers practical on a printer.** Compression, packing, checksums and encryption all apply per block, so the firmware can stream a large file through a small fixed buffer, verify or decrypt only the block it is currently reading, find a thumbnail by hopping block headers instead of parsing text. The size savings people associate with .bgcode come from these factors not from the container. Altough the container is nearly weightless.

3.  **Content is relocated.** Config, statistics and thumbnails are comments inside the command stream in plain .gcode but separate blocks in .bgcode. A plain export and the G-code blocks of a binary export of the same print never contain the same text. This is one reason the test files must be prepared the way the Normalization section describes.

#### Factors

All four factors exist only inside .bgcode. Plain .gcode has none of them. They are presented in the order they are applied when the file is created.

##### MeatPack (encoding)

MeatPack packs characters from a fixed set of the ~15 most common G-code symbols (`[0-9]`, `.`, ``, `G`, `X`, `\n`) into 4 bits each. Two characters per byte, effectively doubling data density. Anything outside the set costs an escape sequence. Decoding is a table lookup per nibble. Content therefore reaches MeatPack through *character composition* (comment lines and M-codes with text pack badly, coordinate lines pack perfectly) and through *characters per command*.

###### Side effects

MeatPack is not a pure encoder (to my surprise). Reading the encoder source revealed side effects, each of which creates a rule for how our test files must look like:

- **Spaces, case and checksums for G-lines only.** On lines containing `G` followed by a digit, MeatPack strips all spaces, uppercases stray `e/x/g`, and recomputes any `*` checksum. Other lines (`M`, `T`, ...) keep their spaces. From what I understand this is a defensive legacy behaviors for serial printing. It should be no-op for files produced by a slicer. Our test files must provably not trigger these.

- **Inline comments always die.** A comment trailing a command (`M104 S215 ; set nozzle temperature`) is stripped.

- **Some lines vanish.** Lines consisting only of a newline are dropped

- **G-lines gain a newline.** Every `G`-digit line gets a second newline appended. If the line length is odd, the firmware delivers it as an extra empty line through the entire decode chain. This is a funny quirk and I should probably fix it once I finish this experiment:D

The first three dictate how our test files must be prepared. No spaces, no lowercase `e/x/g`, no `*`, no comments, no blank lines. If this is done, switching MeatPack on/off changes nothing but the packing. The rules are collected in the Normalization section. The fourth cannot be normalized away: the extra empty line is a real, deterministic part of what MeaatPack costs (it affects roughly half of all motion lines), so we measure it as part of the factor.

##### heatshrink (compression)

The second layer. It compresses whatever the previous layer produced (the packed bytes when MeatPack is on, the raw text when it is off). heatshrink is an LZSS compressor built for embedded systems: it keeps a sliding window of recently seen data (4 KiB as the slicer configures it) and encodes everything as either a literal byte or a back-reference.

I didn't find any side effects (thank god).

##### AES (encryption)

The third layer. After packing and compression, each G-code block is wrapped whole into an encrypted block: AES-128-CBC over the block's stored bytes, plus an authentication tag (HMAC). Metadata blocks stay unencrypted, so the printer can display file information without touching a key.

- **CRC is part of the price** Before a block is decrypted, its HMAC is verified. A read-and-compute pass over the block's bytes, paid for every block whenever encryption is on, but the firmware doesn't run the separate CRC read pass at all. This is a nice example of interaction between factors.

On the printer all of this runs in pure software: the STM32F427 has no cryptographic hardware. That is why we expect encryption to be the most expensive layer per byte.

AES has no content side effects. Decrypted bytes are bit-identical to what was encrypted, and nothing about it requires file preparation. It does change sizes slightly: ciphertext is padded to a multiple of 16 bytes and each block carries its authentication tags, so encrypted cells store a few more bytes per command.

Unlike the other three factors, encryption is not applied by the slicer: files are encrypted by separate tooling and are bound to a specific printer. This is because it is not yet officialy supported by Prusa, but the implementation and tooling is already present in BuddyFW releases.s

##### CRC (checksum)

<!---Cycles per command must be an amortized total — total cycles over the whole file divided by command count. That's what we planned anyway, and it attributes CRC correctly -->

The outermost layer: applied last when a block is created, checked first when the printer reads that block. A CRC32 checksum is computed over each block. It's header plus its final stored bytes, after packing, compression and encryption. The CRC is then appended to the block. During a print this repeats for every 64 KiB block the reader enters: verify the block, then decode it. It exists to catch damaged files.

- **The compute half is nearly free on the printer.** Verification uses the STM32's dedicated hardware CRC unit, so the main cost of this factor is the extra read of the block, not the checksum arithmetic.

##### Factor ordering

The four factors are not independent switches applied to the same data. They are layers, each one processes the output of the previous one. The order is fixed by the bgcode format itself. It is a property of the file format, not a choice this experiment can change, otherwise the results would be useless for real world application.

![Image](/assets/img/nswi131-final-2.png)

*Figure 2: The four encoding factors as nested layers over the identical ASCII G-code core. Each factor, when on, wraps the output of the layer inside it.*

When a factor is off, its layer is absent. The remaining layers keep the same relative order. This makes all 16 combinations well defined: the configuration "MeatPack + CRC, no heatshrink, no AES" means the text is packed, stored, and checksummed. Nothign else should change.

The layering is also why the factors cannot be expected to cost the same in every combination. Each layer changes the *amount* of data the next layer receives: MeatPack roughly halves the bytes that heatshrink must compress, and together they shrink the stored bytes that CRC and AES must process. A factor's per-command cost therefore depends on which layers sit above it. This is exactly the kind of interaction the factorial design measures instead of assuming.

#### Additional observational values

The factorial measures how expensive decoding is (in cycles per command), the decoder must be working in isolation. That answers Q1 and Q2. Q3 asks a different kind of question: can the decoder keep up with the printer during an actual print? That is a race between two rates. How fast decoding can *produce* commands versus how fast the printer *consumes* them. The consumer part of that race simply does not exist in the benchmark, because the benchmark never prints.

So a small second kind of measurement is needed, taken during a real print with the firmware's metrics streaming enabled. Three values, all already exposed by the firmware's own telemetry (no extra instrumentation):

- **Command consumption rate** - how fast the planner pulls commands from the buffer. This is the demand side of Q3. The characterization table already gives a slicer estimated figure per content class. A real print confirms it.
- **Decode task CPU share** - the per-task runtime percent. On a single core the decoder does not get the whole CPU during a print. It competes with motion, display and networking. This says how much CPU decoding actually gets, which scales down the supply figure.
- **Prefetch buffer occupancy** - how full the 8 KiB ring is. This is the starvation symptom itself: a buffer that stays full means supply handles demand. A buffer draining toward empty is the micro-stutter on the print.

#### Content types

The decode cost depends on what is being decoded, so the experiment runs the full factorial once per *content class*. I want three different kinds of prints. The contents of each file are picked to spread the characteristics that should influence the decoding complexity in some way: characters per command, redundancy, and commands per second.

The models I picked are all freely available on printables and STL files will be part of this project.

| Class      | Model      | What it stresses                                                                    |
|------------|------------|-------------------------------------------------------------------------------------|
| organic    | hemisphere | short curved segments, maximum commands per millimeter, low redundancy              |
| mechanical | cube       | long straight moves, regular infill, maximum redundancy, fewest commands per second |
| realistic  | 3DBenchy   | an ordinary print between the two extremes                                          |

##### Sizing the workloads

How big should the models be?

1.  **Enough blocks.** Block costs (the CRC read pass, block switching) are sampled once per 64 KiB. Target: at least ~40 G-code blocks, i.e. a canonical file of ≥ 2.5 MB.
2.  **Enough commands.** At ~25 bytes per normalized command, 2.5–4 MB gives 100–160 thousand commands per pass. This should be a stable per-run mean.
3.  **A bounded campaign.** 17 configurations \* 3 classes \* r repetitions is ~1,500 decode passes on the printer. At 2.5–4 MB per file this is reasonable to test given my time.

##### CRC handling

The CRC factor needs no files of its own. It toggles in the firmware. This means that we will generate 9 different files.

##### Process for generating files

1.  Import the STL (OpenSCAD export or fetched from public repository) into the slicer.
2.  Export a plain .gcode file, sliced with one fixed CORE One profile.
3.  Normalize the file with a created script. This means pure text cleanup (comments, spaces, newlines) with no knowledge of the bgcode format. The result is the canonical file, which is also the plain-.gcode configuration itself.
4.  Generate the four .bgcode variants (MeatPack × heatshrink) by invoking the `bgcode` tool. This tool is built from libbgcode, the same open-source library the slicer uses for its own exports. All format work (encoding, compression, block structure, headers, checksums) happens inside the library
5.  Rename the outputs to `.bgcode`. The firmware selects its reader by file extension alone.
6.  Encrypt copies of the four variants with the firmware repository's `utils/e2ee` tool, producing the four AES counterparts (encrypted files are bound to the test printer's key).
7.  Verify: each file's headers declare exactly the intended configuration, all nine files decode to identical command sequences (using the firmware's own reader code on a PC), and each file starts printing on the printer.

#### Content information

##### Cube

- **gcode path**: `./data/models/gcodes/canonical/cube.canonical.gcode`
- **mf path** (slicer project): `./data/models/3mf/cube.3mf`
- **scad path** (model): `./data/models/scad/cube.scad`
- **commands**: 118,882
- **size**: 2.72 MB
- **G-code blocks**: 42
- **estimated print time**: 3 h 57 m

![Image](/assets/img/nswi131-final-3.png)

*Figure 3: Rendered cube test model (60×60×240 mm) — long, highly repetitive straight moves; heatshrink's best case.*

**Generation**

It was created using OpenSCAD modelling software with the code:

``` scad
   cube([60, 60, 240]);
```

46.3 % of motion lines have odd length (this creates the doubled-newline share discussed in the MeatPack section). .

##### Hempishere

One profile tweak was needed for this class to work as designed: the slicer's *arc fitting* feature had to be turned off. With it on, the slicer replaces runs of short `G1` segments along curved paths with single `G2`/`G3` arc commands. Basically negating the characteristics this content class exists to test. Turning it off roughly tripled the command count while changing nothing about the print itself

- **gcode path**: `./data/models/gcodes/canonical/hemisphere.canonical.gcode`
- **mf path** (slicer project): `./data/models/3mf/hemispere.3mf`
- **scad path** (model): `./data/models/scad/hemispere.scad`
- **commands**: 127,514 commands
- **size**: 3.02 MB
- **G-code blocks**: 47
- **estimated print time**: 34 m

![Image](/assets/img/nswi131-final-4.png)

*Figure 4: Rendered hemisphere test model — many short curved segments; the highest-demand content class.*

52.5 % of motion lines have odd length (this creates the doubled-newline share discussed in the MeatPack section). .

##### Generation

It was created using OpenSCAD modelling software with the code:

``` scad
$fs = 0.3; $fa = 1;
difference() {
    sphere(d = 70);
    translate([0, 0, -35]) cube(70, center = true);   // flat bottom
}
```

##### 3D benchy

Benchy is a trademark 3D print. Everyone who ever printed something most likely printed 3D benchy as well. I thought it was appropriate to use it as our typical real life model.

- **gcode path**: `./data/models/gcodes/canonical/benchy.canonical.gcode`
- **mf path** (slicer project): `./data/models/3mf/3dbenchy.3mf`
- **stl url**: <https://www.printables.com/model/3161-3d-benchy>
- **commands**: 175,596
- **size**: 3.71 MB
- **G-code blocks**: 57
- **estimated print time**: 53 minutes

![Image](/assets/img/nswi131-final-5.png)

*Figure 5: Rendered 3DBenchy test model — a mixed real-world workload between the two extremes.*

Its command mix differs visibly from both extremes, it has nearly 20,000 speed change lines (`G1 F...`), reflecting a lot of speed adjustments real print usually has.

60.8 % of its motion lines have odd length. The highest doubled-newline share of the three classes. Thought that was interesting to share.

##### Characterization of the models

All numbers come from a small script (`./tools/scripts/characterize_gcode.py`) that parses each canonical file: it counts and classifies every command (extrusion move, travel, speedchange, ...), tracks the XY position across consecutive moves to compute how long each printed segment is, and measures command lengths. The consumption rate is commands divided by the print time (the slicers estimate). The real prints later in the experiment will give the exact number.

| property                 | hemisphere | cube       | benchy     |
|--------------------------|------------|------------|------------|
| commands                 | 127,514    | 118,882    | 175,596    |
| size (canonical)         | 3.02 MB    | 2.72 MB    | 3.71 MB    |
| mean command length      | 22.7 chars | 21.9 chars | 20.1 chars |
| XY extrusion moves       | 86.5 %     | 71.9 %     | 64.7 %     |
| mean extrusion segment   | 2.51 mm    | 26.34 mm   | 1.53 mm    |
| median extrusion segment | 1.02 mm    | 6.10 mm    | 0.64 mm    |
| estimated print time     | 34 min     | 237 min    | 53 min     |
| commands / second        | 62.5       | 8.4        | 55.2       |

The table tells three stories:

- **The classes really differ** A cube move is 6–10x longer than a move in the curved models. The cube draws long straight lines, the other two build curves out of tiny steps.
- **Commands look the same everywhere** 20–23 characters each. What changes between models is not what a command looks like, but how many of them you need per millimeter.
- **The printer consumes them at wildly different rates**: 8.4 per second for the cube, 62.5 for the hemisphere.

And one bit of a surprise for me: Benchy's segments are even *shorter* than the hemisphere's. The hemisphere was built to be the extreme case, but the ordinary print turned out just as demanding. Whatever the decoder struggles with, real prints will hit it too.

#### How does the design answer posed questions

We thus have 16 + 1 configurations of experiments, 3 content classes of files and $r$ repetitions. This will be cheap on the host and managable on the printer.

##### Answering the posed questions

I declared question in the introduction section that I would like to answer with this experiment. Let's reason if the factorial approach can do that: **Q1: How many CPU cycles per command (and per encoded byte) does each combination of encoding features cost on the target microcontroller?**

Each of 16 configurations gets a measured average and that is the literal answer to that question. We also measure interactions between the factors as a bonus

**Q2: Do these costs depend on the content of the printed model (many short curved segments vs. long straight moves)?**

This answered by running the same $2^4$ three times, once per defined G-code content and comparing the effects across runs. (e.g tests end up with three values of $q_{\text{meat}}$ - 25 (curvy), 12 (straight), 19 (mixed). If their confidence intervals don't overlap, MeatPack's cost demonstrably depends on content)

**Q3: How much headroom does the decoding stage retain over the printer's command consumption rate at high print speeds?**

This questions doesn't use the factorial or content machinery at all. It consumes one raw output (the PrusaSlicer default export) and does arithmetic on it. Our experiment design has extra observational values (per-task CPU%, consumption rate) that are present for answering this question.

### Expectations

This section voice my current opinions on how the tests will turn out. Provide a solid reasoning for these opinions. It serves as a base for what reasoning without empirical numbers would expect. If these expectation proves correct, the system behaves in an expected way, if it doesn't it means that something was overlooked or there is a mistake in reasoning. This can help both me and the reader truly understand the final outputs of the tests.

Everything here is about the response variable of the experiment: **cost per command, in CPU cycles**. The idea running through every prediction below is that a command is not a fixed unit of work. A short move like `G1X5Y5` and a long one like `G1X118.377Y95.766E.05220` are both one command, but the second carries far more bytes, and almost every decoding step is paid *per byte*. A longer command is therefore more work for every factor at once. Predictions are about cycles (not yet measured); where they lean on file sizes, those are the measured ratios from the Content section, used only as a starting point.

##### Which factor costs the most

I expect that encryption will be the most contributing factor to the overall price of decoding. Which is expected, it is the most complex operation done on the canonical files. The encoding and compression in for of Heatshrink and MeatPack will be most likely on a similar level of cost, both are run-and-done algorithms on the whole files with not that complex logic. CRC is the factor that is expected to be really negligible, as it performs the most primitive operation on the file out of all of the algos and is driven by a specialized hardware unit.

AES \>\> heatshrink \> MeatPack \>\> CRC

##### Which factors interact

I expect several interactions between the factors, and they all come from the same simple idea: some factors are paid **per stored byte**, and other factors **shrink the stored bytes**. So whenever a shrinking factor is on, the per-byte factors have less to chew through and get cheaper.

CRC and AES are the per-byte factors: CRC reads every stored byte to checksum it, AES decrypts every stored byte. heatshrink and MeatPack are the shrinking factors. So I would expect CRC to cost *less* when heatshrink or MeatPack is on, and the same for AES.

I expect one interaction to be much stronger than the rest: CRC together with AES. When encryption is on, the firmware already reads every block to check its authentication tag — and it folds the CRC check into that same read. So with AES on, turning CRC on costs almost nothing extra, while with AES off, CRC has to make its own separate read pass over the whole file. CRC's cost should therefore look large without encryption and nearly vanish with it.

MeatPack and heatshrink should interact too, for a different reason: MeatPack packs the text before heatshrink compresses it, so it changes what heatshrink has to work with. I am not sure of the direction here.

I expect the three- and four-way interactions to be essentially zero. I reason about this on a specific example: to get a three-way interaction, you'd need something like "heatshrink changes how MeatPack changes CRC's cost", but MeatPack and heatshrink both just reduce byte count, and CRC only cares about the final byte count. CRC doesn't experience this as a three-way relationship, just as "fewer bytes." I don't think that is any mechanism that would make them appear.

##### Whether the ranking depends on content

The experiment runs the same factorial on three very different content classes, so the natural question is whether the cost ranking itself shifts between them. I expect it partly does. MeatPack's cost is paid per character and heatshrink's savings depend on redundancy, so their *relative* standing should move between classes. The cube (long, highly repetitive lines) is heatshrink's best case, so heatshrink should look cheapest-per-byte there. The curved classes give it less to exploit. AES and CRC, being pure per-byte work, should instead track byte count identically across classes, with no genuine content sensitivity of their own beyond how many bytes each command carries. In short: I expect the *content* to move heatshrink and MeatPack around, but not to change AES's place at the top.

##### MeatPack double new line side effect

MeatPack files feed one extra empty line per odd-length G-line (half of motion lines). It makes MeatPack look more expensive, but it is currently a part of it's implementation, even though it is a bug. I am interested to see if it ups the cost by a measurable margin.

##### Domain model

The factorial model assumes the factors add cycles: a factor costs the same number of cycles whether the command was otherwise cheap or expensive. But the costs here could just as easily **multiply**. A factor increasing every command's cost by, let's say 20 % instead of adding a fixed number of cycles.

I expect multiplicative. Almost every stage is paid per byte. AES decrypts each byte, CRC checksums each byte, heatshrink and MeatPack process each byte or character. The commands also differ a lot in how many bytes they carry. If each factor works on bytes instead of "command" level. It should matter how long the command is. If it will be longer, all factors need to do that much more work and thus will cost that much more.

### Execution

In this section I will talk the approach to actually generating the files for testing. Preparing the environment and creating the harness.

#### Generating factored .bgcodes

To generate `.bgcode` files with individual factors switched on and off we use the same encoding library the slicer itself uses: [libbgcode](https://github.com/prusa3d/libbgcode), a small open-source library by Prusa, already mentioned several times in this write-up. The library ships its own command-line tool, which was compiled once and use unchanged.

The produced files should this be exactly what the slicer would produce if its hard-coded configuration allowed these combinations. Tooling:

- `./tools/bgcode_tool/bgcode` - the compiled libbgcode command-line tool
- `./tools/scripts/normalize_gcode.py` - the normalization script
- `./tools/scripts/verify_bgcode_headers.py` - file structure verification

##### Invoking the bgcode tool

``` bash
bgcode <file.gcode> --checksum=<n> --gcode_encoding=<n> --gcode_compression=<n> ...
```

Parameters take numeric indices, not names. The values used here:

| parameter                | values                                          | we use                                                               |
|--------------------------|-------------------------------------------------|----------------------------------------------------------------------|
| `checksum`               | 0 = None, 1 = CRC32                             | always 1 (files always carry CRC and the factor toggles in firmware) |
| `gcode_encoding`         | 0 = None, 1 = MeatPack, 2 = MeatPackComments    | 0 or 2 (2 is the slicers default)                                    |
| `gcode_compression`      | 0 = None, 1 = Deflate, 2 = HS 11,4, 3 = HS 12,4 | 0 or 3 (3 is the slicers default)                                    |
| `*_metadata_compression` | same list                                       | pinned to the slicer's defaults                                      |

``` bash
D=./data
for class in hemisphere cube benchy; do
  for cell in "M0_H0:0:0" "M1_H0:2:0" "M0_H1:0:3" "M1_H1:2:3"; do
    name="${cell%%:*}"; rest="${cell#*:}"; enc="${rest%%:*}"; comp="${rest##*:}"
    $D/tools/bgcode $D/models/gcodes/canonical/${class}.canonical.gcode \
        --checksum=1 --gcode_encoding=$enc --gcode_compression=$comp \
        --print_metadata_compression=1 --slicer_metadata_compression=1
    mv $D/models/gcodes/canonical/${class}.canonical_binary.gcode \
       $D/models/gcodes/variants/${class}_${name}.bgcode
  done
done
```

After generation, `verify_bgcode_headers.py` walks every produced file and checks it declares exactly the intended configuration: the file-wide checksum type, and that all G-code blocks uniformly carry the intended compression and encoding (the firmware requires this uniformity).All 12 files passed.

##### Generated files

You can find all of these generated files inside `./data/models/gcodes/variants`

| file                    | MeatPack | heatshrink | size    | vs. plain | G-code blocks |
|-------------------------|----------|------------|---------|-----------|---------------|
| hemisphere_M0_H0.bgcode | –        | –          | 3.02 MB | 1.000     | 47            |
| hemisphere_M1_H0.bgcode | ✓        | –          | 1.75 MB | 0.579     | 47            |
| hemisphere_M0_H1.bgcode | –        | ✓          | 1.28 MB | 0.425     | 47            |
| hemisphere_M1_H1.bgcode | ✓        | ✓          | 1.22 MB | 0.405     | 47            |
| cube_M0_H0.bgcode       | –        | –          | 2.72 MB | 1.000     | 42            |
| cube_M1_H0.bgcode       | ✓        | –          | 1.60 MB | 0.589     | 42            |
| cube_M0_H1.bgcode       | –        | ✓          | 0.44 MB | 0.161     | 42            |
| cube_M1_H1.bgcode       | ✓        | ✓          | 0.29 MB | 0.107     | 42            |
| benchy_M0_H0.bgcode     | –        | –          | 3.71 MB | 1.000     | 57            |
| benchy_M1_H0.bgcode     | ✓        | –          | 2.21 MB | 0.595     | 57            |
| benchy_M0_H1.bgcode     | –        | ✓          | 1.61 MB | 0.434     | 57            |
| benchy_M1_H1.bgcode     | ✓        | ✓          | 1.50 MB | 0.404     | 57            |

Two patterns can be noticed already: MeatPack's ratio is nearly the same in all three classes ($0.58$–$0.60$). It is mostly agnostic to the content. Every sliced motion line has nearly the same character composition regardless of geometry, at least across our three classes, which should cover the geometric range of ordinary FDM prints in my opinion. Heatshrink's ratio on the other hand spans $0.16$–$0.43$: the cube's regular infill compresses almost three times better than the curved classes, which was expected, and it is nice to see it confirmed here. These stored sizes directly determine how many bytes CRC and AES must process per command in each cell.

We can also see that having both compression and encoding applied compacts the gcode to a much smaller size. The enumeration of "much smaller" can vary based on the file's content, but given what we see here and from my experience, it will be atleast 2x times in most cases.

##### Verifying content equality

The factorial test provides valid measures only if every variant of a class contains exactly the same commands. This needs to be this is verified, not assumed. The verification must use the firmware's own decoder: libbgcode's decoder would modify the text on the way out, so its output proves nothing about what the printer sees.

The firmware repository already compiles its complete reader stack for PC as part of its unit tests. The same C++ files the printer runs. One small tests was added one to that tree (`tests/unit/common/gcode/reader/decode_equality.cpp`): it pulls characters through the reader one by one, exactly the way the printer's prefetch consumes it, assembles them into commands, skips comment and empty lines (as the firmware itself does), and compares the full command sequence of every variant against the canonical plain file.

All 15 files passed. Identical command sequences, command to command.

Here are the interesting numbers from that test:

| check              | expected                                                                       | observed                              |
|--------------------|--------------------------------------------------------------------------------|---------------------------------------|
| commands per class | 127,514 / 118,882 / 175,596 (normalization script)                             | same numbers from the firmware reader |
| comment lines      | exactly 1, only in the plain file (the producer line)                          | 1 / 0 / 0 / 0 / 0                     |
| extra empty lines  | only in MeatPack variants, one per odd-length G-line: 64,763 / 50,889 / 99,628 | exactly those counts                  |

##### Encrypting the AES variants

The encrypted variants are produced by the firmware repository's own tool (`utils/e2ee/encrypt_bgcode.py`), which takes an existing .bgcode and wraps its G-code blocks. This is the same tool the e2ee feature ships with.

Encrypted files are bound to one printer: a file encrypted for a printer can only be decrypted by that printer, and its private key never leaves the device. This creates a problem for verification. THe decode-equality check runs on a PC, which cannot decrypt files made for the real printer. So two sets exist, with strictly separated purposes:

- **Verification set** - encrypted for the *published test key* that ships with the firmware's unit tests. The PC has this key, so the equality check can decode these files. They exist only to prove that encryption preserves content. They are never measured and never touch the printer.
- **Measurement set** - encrypted for the test printer's own key, obtained through the printer's built-in *Export Public Key* function (the same mechanism the e2ee feature will eventually use in production). These are the actual experiment cells.

Both sets are produced by the same command, differing only in the public key passed in:

``` bash
python3 utils/e2ee/encrypt_bgcode.py --encrypt \
    -in variants/<class>_M#_H#.bgcode -out <set>/<class>_M#_H#_A.bgcode \
    -spk <slicer-signing-key> -ppubk <recipient-public-key> \
    -id decode-experiment --one-time-identity
```

The result of the verification run: all 12 test-key files decode to command sequences identical to the canonical file, including the meatpack empty line counts. Encryption does not touch content and this test confirmed it.

The measurement set is then produced the same way, with `-ppubk` set to the real printer's exported public key (`data/encryption/pubkey.der`). All 12 encrypted cleanly, and their structure was verified identical to the test-key set: an identity block, one key block, and the G-code blocks wrapped one to one, CRC32, metadata left plaintext.

Structure verification cannot confirm the files actually decrypt on the printer. That needs the printer's private key, which is private and is on the printer :D. This is checked directly with a smoke-test: one encrypted file is started as a print on the target printer and confirmed to reach the printing state. Without it, an AES file keyed for the wrong printer would fail to decrypt and the harness would record an empty run, silently dropping the AES factor, so it is a required gate before the campaign.

With this the full set of measurement files exists: per content class, one plain canonical file, four unencrypted .bgcode variants, and four encrypted variants - 27 files, covering every cell of the factorial (the CRC factor is toggled in firmware at run time).

### Preconditions, invariants

We have to define the state that is expected from the system before and during the experiments.

### Harness

Everything so far defined what to measure and what I expect. This section is how the measuring is actually done.

Before the mechanics, it is worth stating the three questions again and explain how each one is answered, because they are not all answered the same way, and one of them is not answered by the factorial at all.

**Q1 - what does each feature combination cost?**

Answered directly by the factorial. Each of the 16 configurations is decoded and timed; the response is cycles per command. This needs the decoder measured in isolation (no printing, no motion), so the numbers are clean.

**Q2 - does the cost depend on content?** The same factorial, run once per content class. Q2 is answered by comparing the effects across the three content classes: if a factors cost changes between the hemisphere, the cube and Benchy, its effect estimates will differ. Same harness, same measurement. It is just repeated over the three files and compared afterwards.

**Q3 - is there enough headroom?** This one is different. It is not about how expensive decoding is, but whether decoding keeps up with the printer during a real print. That is a race between the rate decoding can produce commands (supply) and the rate the printer consumes them (demand). Supply comes from the Q1 numbers (cycles per command and commands per second at 168 MHz). Demand does not come from the factorial at all: it only exists while actually printing, and is read from the firmware's telemetry (previous section). So Q3 combines a benchmark result with a separate observational measurement, rather than being a measurement of its own.

In short: **Q1 and Q2 are one controlled experiment**, I will refer to the experiment as **Q1Q2 experiment** (the benchmark harness, decoder in isolation). **Q3 is that result divided by a demand figure** (measured, or observed on a real print). The rest of this section describes the benchmark harness first, then the observational setup. I will refer to this experiment as **Q3 experiment**.

#### The Q12 benchmark harness

##### Source code whereabouts

This harness is written as part of the FW. I wrote it as an PR to the 6.9.0 version of Buddy FW and you can find it here: [schrodlm/Prusa-Firmware-Buddy#1](https://github.com/schrodlm/Prusa-Firmware-Buddy/pull/1) \[10\].

##### How a run starts

The harness is a benchmark mode built into the firmware, not a separate build. On boot a dedicated task looks on the USB stick for a plan file (`bench_plan.txt`). If it is not therek, a normal boot happens, the task exits after a short window and the printer behaves exactly as usual. If it is there, the task takes over: it works through the plan and never starts a print.

"Never starts a print" is the point of this design. If the benchmark ran during an actual print, the decode timings would be polluted by everything else competing for the single core (motion planning, the display, the print-progress overlay reading the file on a second handle, networking, etc.). Benchmark mode strips all of that away: the decoder runs essentially alone, so the cycle counts are the decoder's cost and nothing else. Then Q3 experiment tries to see how decoding fares with all the contention.

##### Files, cells and runs

Three words get used a lot from here on, and they are easy to confuse because the CRC factor is handled differently from the others. Defined once:

- **File** - a physical artifact on the USB stick. MeatPack, heatshrink and AES are baked into the file (they change its bytes), so there are 8 binary variants + 1 plain = **9 files per class, 27 in total**.
- **Cell** - one full configuration of all factors, including CRC. CRC is not a separate file. The firmware toggles it at run time, so each file becomes two cells (CRC off and on). That is **18 cells per class** (16 factorial + 2 plain), **54 in total**. "Cell" is factorial-design vocabulary I found in the books so I will use it throughout.
- **Run** - one measurement of one cell. Each cell is measured `r` times, so the campaign is **54 × `r` runs**, and the results file has one row per run.

So the chain is: 27 files and 54 cells (the CRC toggle doubles each file) and 54·`r` runs.

##### Plan (`bench_plan.txt` and `bench_manifest.json`)

I meantioned that the harness is essentialy a task that comes to life, if a `bench_plan.txt` is present on the USB during bootup of the printer. Let's define what this file is, how it is created and what it does.

###### What are the files

**`bench_plan.txt`**

A plain list of measurement runs, one per line, in the format `<filename> <crc>`. The filename is a cell of the experiment and the `crc` value (0 or 1) is the CRC factor, toggled by the firmware on that same file. Lines starting with `#` are comments, the generator records the seed and repetition count there for provenance, and the firmware skips them.

``` text
# make_bench_plan.py seed=42 reps=12
hemisphere_M1_H0.bgcode 1
benchy.canonical.gcode 0
cube_M1_H1_A.bgcode 1
hemisphere_M0_H0.bgcode 0
...
```

**`bench_manifest.json`**

it is a lookup table for the analysis afterwards, mapping each filename to its factor levels (which of MeatPack, heatshrink and AES are on), so the results can be interpreted without re-parsing filenames. The firmware never uses it.

``` json
"benchy_M0_H0_A.bgcode": { "class": "benchy", "meat": 0, "heat": 0, "aes": 1, ... }
```

###### How are these files created.

Both files are generated by `make_bench_plan.py`, never written by hand. This script takes the input files and a repetition count `r`, and expands them into every run the campaign needs: each file is scheduled once per CRC level (CRC doubles every file, since it is a run-time toggle rather than a separate file), and each of those is repeated `r` times. The runs are then written out in a fully **randomised** order under a fixed **seed**.

**Why randomization**

The benchmark runs for hours. Over hours, conditions drift (the board warms up, the USB stick's controller heats, flash timing shifts slightly). That drift is (hopefully) systematic: it should change slowly and monotonically over the run.

Randomizing dissolves this. If A's repetitions are scattered randomly throughout the whole harness, then A should experience the full range of these side effects, and so does every other cell. The drift still happens, but it now affects every cell equally, so it averages out of the comparison between cells. In the course's language: randomization converts a systematic error (bias) into a random one (noise) — and noise you can beat with repetition, bias you cannot.

###### Invoking the script

How the script was invoked

From the repo root, matching the naming and paths we set up:

``` bash
python3 tools/scripts/make_bench_plan.py \
    --files 'data/models/gcodes/variants/*.bgcode' \
            'data/models/gcodes/variants_printer/*_A.bgcode' \
            'data/models/gcodes/canonical/*.canonical.gcode' \
    --reps 12 --seed 42 --outdir bench/
```

##### How does harness time

The whole experiment rests on being able to time short bursts of code precisely, so it is worth stating exactly what does the timing.

The measurements use the **DWT cycle counter**. DWT is a hardware counter inside the Cortex-M4, enabled once at boot. It increments by one on every CPU clock cycle, driven by the same 168 MHz core clock that runs the code. It is free to read (a single register access) and costs nothing to run.

This gives the finest possible resolution, one tick is one CPU cycle, about 6 ns at 168 MHz. It is also the natural unit for this experiment: a result in *cycles* is a direct statement of CPU work, independent of clock speed, and only needs dividing by 168 MHz to become a time. Because the core is in-order and with no clock scaling, the tick rate never changes and there is nothing to calibrate, unlike a desktop counters like TSC (which I tested at the start of the semester), where frequency scaling and out-of-order execution complicate matters.

**Overflow.** The counter is 32 bits, so at 168 MHz it wraps back to zero every ~25.6 s. A single measured region must therefore be shorter than that. This is handled by timing **one line at a time**: each line's decode takes microseconds, far below the wrap, and the per-line cycle counts are accumulated into a 64-bit total. The whole file may take much longer than 25.6 s to process, but no individual timed interval ever does, so the total is exact. (Unsigned subtraction of the two 32-bit readings is also correct across a single wrap, which covers the cases of timer overflowing during the time of one measure).

**Read overhead.** Reading the counter twice around a region costs a few cycles. Since each measured region (one line) is hundreds to thousands of cycles, this overhead should be negligible. The measured operation should be orders of magnitude larger than the measurement itself.

##### What does harness measure

The question now is where the timing starts and stops. For each run the harness opens the file and streams it through the G-code reader one line at a time, exactly the way the printer's prefetch worker consumes it during a real print. The measured region is deliberately narrow: the per line decode loop, and nothing around it.

The cycle counter is read at the start of each line, characters are pulled from the reader until a full line is assembled, and the counter is read again. That per line interval is added to the run's running total. So `cycles_total` for a run is the summed decode cost of the whole file, and dividing by the command count gives the response variable: **cycles per command**.

Two things are deliberately left outside the timed region:

- **Stream setup** Opening the file, and for encrypted files the one-time identity check and RSA key-block decryption, happen *before* timing starts. This is a large, fixed, once-per-file cost (asymmetric crypto is slow) that the real firmware also pays once before a print, never per command. Timing it would swamp the per-command signal with a constant. We measure the **steady-state** decode cost: what each command costs once a print is already running, which is what the Q3 depends on.

- **Storage reads** The time physically spent reading bytes from the USB stick is measured separately and reported as its own column, so it can be subtracted out. The scope of this experiment is decode CPU cost. Storage latency is a separate question, I dont not want that blended in. How the split is done is the next section.

One detail about counting. A "command" is a non-empty line that is not a comment. Comment lines and the empty lines MeatPack produces after odd-length moves are still decoded and timed, but not counted as commands. This is intentional: that empty line work is real cost the printer pays during print and folding it into cycles-per-command is exactly how the MeatPack side effect gets attributed.

###### Separating storage from decoding

As I talked about, the per line timing above includes one thing the experiment does not want: when the reader needs more bytes, it reads them from the USB stick, and that storage time lands inside the measured interval. I do not want that so it has to be pulled back out.

The firmware reads files through a single low-level function (`read_r`, the FatFS read handler). Every byte the reader consumes eventually passes through it. During a measured run, that function is wrapped: it reads the cycle counter before and after each physical read and adds the elapsed cycles to a separate total. So while `cycles_total` counts everything in the decode loop, `cycles_io` counts just the storage reads inside it. The decode CPU cost is the difference:

$$
\text{decode cycles} = \text{cycles\_total} - \text{cycles\_io}
$$

##### Output of the harness

Each completed run appends one line to `bench_results.csv` on the USB stick. The file is flushed after every row, so a power cut costs at most the run in progress, on the next boot the harness counts the rows already present and resumes where it left off. The schema:

``` text
file,crc,rep,commands,cycles_total,cycles_io
hemisphere_M1_H0.bgcode,1,3,127514,412876540,71203991
...
```

- **file, crc** - which cell this row measures (the plan line that produced it).
- **rep** - which repetition, 1..r.
- **commands** - commands decoded in this run (a cross-check: it must match the known command count for that class).
- **cycles_total** - total cycles in the decode loop.
- **cycles_io** - cycles spent in storage reads, to be subtracted.

From these, the analysis computes the response variable for every run:

$$
y = \frac{\text{cycles\_total} - \text{cycles\_io}}{\text{commands}}
    \quad\text{(decode cycles per command)}
$$

Every row is one measured cell at one repetition, so the whole campaign is this file with 54\*r rows. The analysis (next section) joins each row to the manifest to recover its factor levels, then runs the factorial on `y`.

##### Choosing the number of repetitions

Every cell is measured `r` times, but what should `r` be? Too few and the confidence intervals are too wide to separate the factor effects, too many and the harness takes hours. The right `r` depends on how noisy the measurements are. That is not known until something is measured. This is a chicken and egg problem: sizing the experiment needs the noise, and the noise needs a measurement.

A **pilot run** should handle that. It is a small trial run whose only purpose is to estimate the noise, so the real campaign can be sized correctly instead of guessed. The procedure:

1.  Run every cell a small number of times (I use `r = 5`). (should be uunder two hours on the printer)
2.  From each cell's repetitions, estimate its variability as a coefficient of variation (standard deviation over mean).
3.  Plug that into the sample-size formula for a target interval width. For a 95 % confidence interval whose half-width is at most 1 % of the mean: $$
    r \ge \left(\frac{t_{\alpha/2,r-1}\cdot \text{CoV}}{0.01}\right)^2
    $$
4.  Compute this per cell and take the largest, so that even the noisiest cell meets the target, then every cell will.

###### Why and what does that mean?

We take one cell (say benchy, MeatPack on, everything else off). Its five runs each give a decode-cycles-per-command number, and we report their average as the cell's cost, but if I were measure again, the average would land somewhere slightly different. So the average is an estimate, and we need to know how trustworthy it is.

So we use this 95 % confidence interval. It is a band around the average, where the true cost very probably lies.

#### The Q3 observational measurement

The Q12 harness answers "how expensive is decoding". Q3 asks the different question of whether decoding keeps up with the printer during a real print. The answer is in rate decoding can *produce* commands (supply) and the rate the printer *consumes* them (demand).

**Supply**

Supply doesnt need new measurement, it comes straight from the Q12 result. The most realistic configuration (bgcode + MeatPack + heatshrink + CRC, no AES) has measured cost of `c` cycles per command, so at 168 MHz the decoder can produce `168e6 / c` commands per second if it had the whole CPU to itself.

**Demand**

only exists during an actual print, and is read from the firmware's own telemetry. During a normal print with metrics streaming enabled, three values are important:

- **consumption rate**: commands per second the planner actually pulls, the demand figure
- **decode task CPU share** what fraction of the single core the decoder actually gets while competing with motion, the display and networking, this scales the supply figure down from its ideal (all CPU for decoding)
- **prefetch buffer occupancy**: a buffer that stays full means supply comfortably exceeds demand, a buffer acutally slowly draining is the micro-stutter condition happening live

##### How the values are gathered

Unlike Q1Q2, this needs no custom harness. The firmware exposes all three values through its built-in **metrics subsystem**. Any named metric can be streamed off the printer at runtime over the network with the metrics gcodes:

- `M334 <ip> <port>` routes the feed to a collector (UDP, e.g. InfluxDB/Grafana)
- `M331 <metric>` enables each metric by name (`plan_cnt` in particular is off by default and must be enabled)

The three values map to metrics that already exist:

| value            | metric                     | what it is                   |
|------------------|----------------------------|------------------------------|
| consumption rate | `plan_cnt` / `sdpos`       | cumulative commands consumed |
| decode CPU share | per-task `runtime`         | FreeRTOS per-task runtime %  |
| buffer occupancy | `buffer_occupancy_percent` | ring-buffer fill %           |

##### What is printed, and why demand is fixed

Q3 is run on **one file: the hemisphere at its default encoding** (bgcode + MeatPack + heatshrink + CRC, no AES).

**path**: `./data/models/gcodes/variants/hemisphere_M1_H1.bgcode`

The hemisphere because it is the highest demand content class we have. It has the most commands per second of the three (see the characterization table), so if decoding keeps up here it keeps up on rest of the test files as well. The default encoding is used because Q3 is about what real users experience, not a synthetic worst case.

##### Maximazing demand

The hemisphere model was sliced with the same profile as the whole experiment: **`0.20mm SPEED @COREONE HF0.4`**. This is the fastest profile for CoreOne printer that an average user would use. It is provided by the slicer, so it is a good candidate for testing real world scenarios.

##### Collecting the telemetry

The Q3 values are read from the firmware's builtin metrics subsystem during a real print. The firmware emits each metric as a UDP datagram send to a configured host and port.

**The collector**

The consumer of this data is whatever you want, I used a Docker Compose deployment of a UDP metric-handler (which parses the frames), InfluxDB (time-series storage), and Grafana (querying and plotting). Setup script is shipped in the BuddyFW repository at `utils/metrics/`. I run on the Docker on a VM of my server which is **on the same LAN as the printer**. The printer points add that VM's static IPv4 address.

**Setup on the printer**

On the printer's GUI setting or via a serial communication. I did it via GUI since I was a bit lazy. Once configured, metrics stream into InfluxDB continuously and Grafana plots them live.

This is how the dashboard on a Grafana can look like:

![Image](/assets/img/nswi131-final-6.png)

*Figure 6: Grafana dashboard. Source: [grafana](https://grafana.com/blog/how-to-monitor-your-prusa-3d-printer-with-grafana/).*

### Outputs

#### Q12

The Q12 harness answers the two questions the whole experiment is built around: **which parts of decoding cost the most CPU (Q1)**, and **how those costs combine and interact (Q2)**. The response is cost per command in CPU cycles, with storage cost subtracted out so what remains is pure decoding.

##### Replication analysis

The reasoning for `r = 5` is in [Choosing the number of repetitions](#Choosing-the-number-of-repetitions). The pilot analysed with `analyze_decode.py --pilot` confirms `r = 5` was enough. Decoding is very repeatable, so at r = 5 the 95 % confidence interval is within $\pm 1%$ of the mean on 44 of 54 cells and $\pm 2 %$ on 53 of 54. The pilot is therefore kept as the final dataset.

##### The data

The full campaign output is committed with this write-up:

- **results**: `data/bench/Q1Q2/bench_results.csv` - one row per pass, 270 rows
- **plan**: `data/bench/Q1Q2/bench_plan.txt` - the (file, crc) run list the harness executed
- **manifest**: `data/bench/Q1Q2/bench_manifest.json` - the factor decoding (which file is which `meat`/`heat`/`aes` level) and rep counts

Each results row is a single measured pass. The schema is very minimal:

| column         | meaning                                                                               |
|----------------|---------------------------------------------------------------------------------------|
| `file`         | the .bgcode/.gcode variant being tested                                               |
| `crc`          | CRC verification on (1) or off (0) for this pass                                      |
| `rep`          | replication index within the cell (1..5)                                              |
| `commands`     | number of G-code commands in the file (the per-command divisor)                       |
| `cycles_total` | DWT cycles spent in the timed decode loop over the whole file                         |
| `cycles_io`    | of those, the cycles attributed to storage reads (subtracted out to isolate decoding) |

The factor levels (`meat`, `heat`, `aes`) are not stored in the CSV, they are recovered per row from the filename via the manifest, so the raw data stays close to what the firmware actually wrote. The file looks like this:

    file,crc,rep,commands,cycles_total,cycles_io
    hemisphere_M0_H0.bgcode,1,1,127514,2941013092,1635839544
    hemisphere_M1_H0.bgcode,1,1,127514,2098479458,948565833
    cube_M0_H1_A.bgcode,0,1,118882,1579318265,246455501
    benchy_M0_H0.bgcode,0,1,175596,2020289913,963042606
    benchy_M1_H0.bgcode,0,1,175596,1864134386,607182119
    ...

*Just a note, as you can see, we could theoretically get rid of the `bench_manifest.json` file and get the turned on factors from the file name, but I felt like this is more bulletproof. If the test was ever to be done again and new names should be provided.*

Rows are written in plan order, so a single file's five reps are scattered through the file rather than grouped. To make the data actually readable, here is one family (the benchy, first rep, CRC off), across all eight encoding combinations, with the decode cost per command derived as `(cycles_total - cycles_io) / commands`:

| meat | heat | aes | file                    | commands | cycles_total | cycles_io  | decode/cmd |
|------|------|-----|-------------------------|----------|--------------|------------|------------|
| 0    | 0    | 0   | `benchy_M0_H0.bgcode`   | 175596   | 2020289913   | 963042606  | 6020       |
| 0    | 0    | 1   | `benchy_M0_H0_A.bgcode` | 175596   | 4766557071   | 2049179020 | **15475**  |
| 0    | 1    | 0   | `benchy_M0_H1.bgcode`   | 175596   | 2604748535   | 438210925  | 12338      |
| 0    | 1    | 1   | `benchy_M0_H1_A.bgcode` | 175596   | 3769689265   | 900828186  | 16337      |
| 1    | 0    | 0   | `benchy_M1_H0.bgcode`   | 175596   | 1864134386   | 607182119  | 7158       |
| 1    | 0    | 1   | `benchy_M1_H0_A.bgcode` | 175596   | 3413686968   | 1170019204 | 12777      |
| 1    | 1    | 0   | `benchy_M1_H1.bgcode`   | 175596   | 2582443029   | 405551260  | 12397      |
| 1    | 1    | 1   | `benchy_M1_H1_A.bgcode` | 175596   | 3661235871   | 834479155  | 16098      |

Even in these raw rows the biggest factor is visible: turning AES on. It roughly doubles even triples decode/cmd, the single largest jump in the table, while the other factors move it far less. The rest of this section quantifies that across all three content classes.

##### Data quality

Before any interpretation: the run was clean. All 270 rows carry real cycle counts, every `(file, crc)` cell has its five contiguous reps, and `cycles_io <= cycles_total` holds throughout.

###### Replication noise

There is a measurement noise present. If we take one single cell and measure it 5 times. Those 5 numbers should be identical (nothing about factors changed between runs). In the real world scenarios they wiggle a little. That wiggle can't be explained by any factor, because nothing about the factors changed. It's just pure measurement noise. It accounts for **0.01 %** of total variation on benchy and **0.04 %** on cube.

One measurement is an exception: `hemisphere_M0_H0.bgcode` at `crc = 1`, rep 1, came in 19 % away from the average, most likely some scheduler hiccup landed inside that single pass, not sure why it would took that long, but alas. It is one contaminated point out of 80 for that class. It is not a systematic warm-up effect (the first rep is the cell maximum in only 9 of 54 cells). For that one cell a robust estimator (median over the five reps) is used and the outlier is excluded from its variance.

##### Q1 (which factor costs the most)

**Original question**: How many CPU cycles per command (and per encoded byte) does each combination of encoding features cost on the target microcontroller?

**Prediction:** `AES >> heatshrink > MeatPack >> CRC`.

**Reality:** only the top of the ranking holds, and the averaged table is why the rest looks broken. The numbers below are the `2q` from the [design](#The-model): `q` is a factor's signed deviation from the overall mean, so `2q` is the full off/on swing. How many cycles per command turning that factor on adds (positive) or removes (negative), averaged over every setting of the other three factors. So this table:

| factor `2q`    | benchy    | cube      | hemisphere |
|----------------|-----------|-----------|------------|
| **AES**        | **+5369** | **+4470** | **+5927**  |
| **heatshrink** | +3753     | −1274     | +4178      |
| CRC            | +691      | +562      | +764       |
| MeatPack       | −564      | −784      | −719       |

Taken at face value this breaks the prediction twice: MeatPack comes out *negative* (so it would rank below CRC, not above it), and heatshrink goes negative on the cube. But these averages lie by omission. A `2q` is an average over the other three factors' eight combinations, and that average only summarises a factor faithfully when its effect is roughly the same whatever else is on. That is true for AES and nothing else. For the other factors the effect changes sign or size depending on AES, so the single number describes no real configuration.

Splitting each factor's `2q` by whether AES is on exposes it (benchy shown; cube and hemisphere follow the same pattern, full tables in the report):

| factor     | `2q` with AES **off** | `2q` with AES **on** |
|------------|-----------------------|----------------------|
| heatshrink | +5508                 | +1998                |
| CRC        | +1023                 | +359                 |
| MeatPack   | **+419**              | **−1546**            |

Read only the AES-off column and the prediction is fine: with no encryption every factor is a positive cost and MeatPack is pretty cheap, something close to expected result: `AES ≫ heatshrink > MeatPack ≈ CRC`. What broke the averaged table is averaging over AES.

The reason is a single mechanism showing up four times: the response is dominated by **how many bytes reach the AES stage**. Heatshrink and MeatPack both shrink the byte stream, so with AES on they save decryption in a sense. MeatPack's unpacking cost flips to a negative net, and heatshrink's cost more than reverses on the highly-compressible cube. CRC shrinks nothing, so it stays a positive cost, just a smaller one once AES authentication read absorbs part of it.

This coupling is symmetric, and it's really one interaction seen from two sides: shrinking factors save AES work, which is the same statement as "AES is what makes their shrinking pay off." The sign table records it once, as the heatshrink–AES interaction.

###### Answer

**Per command.** A single G-code command costs roughly **6,000 to 18,500 decode cycles** depending on configuration — a ~3× span across the 16 cells. On benchy (all 16 cells are in the committed data, `data/bench/Q1Q2/bench_results.csv`):

- **cheapest — everything off** (`M0 H0 A0`, CRC off): **~6,060 cycles/command**
- **dearest — heatshrink + AES + CRC** (`M0 H1 A1 C1`): **~16,600 cycles/command**
- **field default** (bgcode + MeatPack + heatshrink + CRC, no AES): **~13,100 cycles/command**

At 168 MHz these are ~36 µs, ~99 µs, and ~78 µs of decode work per command. Cube and hemisphere span the same range (cheapest ~6,600–6,800, dearest ~17,300–18,400).

**Per encoded byte.** This is the more interesting half of the question, because *the per-byte cost is not constant*: it ranges from ~290 cycles/byte on the uncompressed benchy up to ~1,900 on the fully compressed one, a 5–6× swing. That is not the decoder getting slower, it is the denominator shrinking. Compression strips out the cheap, redundant bytes, but the decoding work is tied to the command being reconstructed, not to how few bytes it was stored in — so dividing by encoded bytes *inflates* the apparent per-byte cost exactly when the file is smallest. The meaningful unit is therefore **cost per command**, not cost per encoded byte: the printer pays per command it must execute, and the byte count is just how compactly that command happened to be stored. This is why every result in this section is normalised per command.

##### Q2 (how the costs combine)

**Original question**: Do these costs depend on the content of the printed model (many short curved segments vs. long straight moves)?

**Prediction (interactions):** shrinking factors make per-byte factors cheaper. The **CRC×AES** interaction should be the strongest. With AES on, the firmware already reads every block to check its authentication tag and folds the CRC check into that same pass, so CRC should cost a lot without encryption and almost nothing with it.

**Reality:** this is the cleanest confirmation in the dataset, and it lives in the I/O response, i.e. the read pass. CRC's off/on effect on **I/O** cycles/command:

| class      | CRC with AES **off** | CRC with AES **on** |
|------------|----------------------|---------------------|
| benchy     | **+3494**            | −15                 |
| cube       | +2844                | +136                |
| hemisphere | +3921                | +90                 |

With AES off, turning CRC on costs ~2800–3900 cycles/command, its own separate read pass over the whole file. With AES on, that cost collapses to essentially zero: the CRC ride-along on the authentication read is real and complete.

Now to the other predicted interaction: **heatshrink×AES**. It is present and, on cube, dominant. Heatshrink shrinks the file, so with AES on there is less ciphertext to decrypt. On a highly compressible model the decryption saved outweighs the decompression paid. The effect of heatshrink on decode cost, split by AES state on cube:

- AES **off**: heatshrink **+1930** cycles/command (you pay to decompress)
- AES **on**: heatshrink **−4479** cycles/command (you more than get it back in AES avoided)

The sign flips. That is why cube shows heatshrink as a small main effect (4.6 %) but a large HA interaction (29 %): heatshrink's value is really conditioned by whether AES is running. Benchy and hemisphere, which compress less dramatically, keep heatshrink net-positive.

Higher-order terms behave as predicted: three- and four-way interactions are all under 2 % and mostly under 0.1 %. There is no mechanism for "heatshrink changes how MeatPack changes CRC's cost" beyond fewer bytes, and the data agrees.

###### Answer

Yes, the cost depends on content, but not for every factor, and for one specific reason: **how well the model compresses**. The curved-vs-straight distinction from the question matters only because it changes compressibility, and compressibility changes interactions. Measured heatshrink compression by class: cube 6.2x, benchy 2.3x, hemisphere 2.4x. The cube's long, repetitive straight moves are heatshrink's ideal case; the curved models give it far less to exploit.

| factor     | benchy | cube  | hemisphere | content spread |
|------------|--------|-------|------------|----------------|
| AES        | +5369  | +4470 | +5927      | ~1500          |
| heatshrink | +3753  | -1274 | +4178      | ~5500          |
| MeatPack   | -564   | -784  | -719       | ~220           |
| CRC        | +691   | +562  | +764       | ~200           |

Only heatshrink genuinely depends on content. Everything else is essentially content-flat.

##### Whether the ranking depends on content

**Prediction:** content moves heatshrink and MeatPack around, but not AES's place at the top.

**Reality:** confirmed. AES is first in every class. What moves is the middle: on cube (long, repetitive lines = heatshrink best case) heatshrink's net effect flips negative because the AES-saving swamps its own cost, while on the curved classes it stays a positive cost. The per-byte factors (AES, CRC) track byte count across classes with no genuine content sensitivity of their own, the shrinking factors are where geometry shows up (as predicted).

##### MeatPack's double-newline side effect

**Prediction:** MeatPack emits one extra empty line per odd-length G-line, which should push its cost up by some measurable margin.

**Reality:** measurable but small, and it sits inside MeatPack's own (positive) cost. As Q1 shows, MeatPack on its own adds about +300–420 cycles/command. The extra empty lines are part of that: they are cheap to process but not free, and they contribute to MeatPack being a small net cost rather than a saving in the unencrypted case. The unpacking work and the empty lines together come to a few hundred cycles, an order of magnitude below the AES and heatshrink effects.

##### Domain model: additive or multiplicative

**Prediction:** multiplicative - every stage works per byte, and commands are different in length so a factor should scale a command's cost by some percentage rather than add a fixed number of cycles.

**Reality:** the rest of this subsection is intuition, not a formal result, I didn't run a test that cleanly separates the two models, so read it as reasoning about *why* things look the way they do, not proof. The short version: multiplicative underneath, but additive fits fine anyway.

The process really is multiplicative in my opinion: AES, CRC, heatshrink and MeatPack all chew through bytes, so a longer command means more work for every factor at once. Our `2^4` model, though, is additive. It adds up fixed `q` terms. So why does it fit? Because over a small enough range, adding a fixed amount and scaling by a percentage give almost the same answer. Within one content class the per-command cost only spans about 2.7×, and across that little window the straight-line (additive) model tracks the real curve closely. It's not that the process adds instead of scales, it's that at this range you can't tell the two apart.

Where the multiplicative side does peek through is the **interactions**. When two factors scale each other instead of acting independently, an additive model has to account for it with an interaction term, and here those terms are big (heatshrink×AES reaches 29% on the cube). It's a weak signal, but it fits the story: the cube compresses hardest and has the strongest interactions, so it's exactly where the additive approximation starts to show its seams. Everywhere else the commands are similar enough that additive is all you need.

#### Q3

**Question:** How much headroom does the decoding stage retain over the printer's command consumption rate at high print speeds?

##### Observed result

You can find the data in `./data/q3/raw/*.csv`. The demand side results were computed from it with `./data/q3/raw/analyze_q3.py`. The supply side numbers comes from Q1Q2.

The Q3 print was the hemisphere at the field-default encoding (bgcode + MeatPack + heatshrink + CRC, no AES), the highest-demand content class in the realistic (often used) configuration. Metrics were recorded over the print's steady-state stretch (the warm-up first layer and the end-of-print wind-down excluded):

| quantity                  | measured                      | source                            |
|---------------------------|-------------------------------|-----------------------------------|
| demand (consumption rate) | **68 commands/s**             | slope of `cmdcnt` over the window |
| prefetch-buffer occupancy | **80 % on average** (58–99 %) | `ftch_occ`, ~7,700 samples        |
| CPU load (whole core)     | **58 %** (46–75 %)            | `cpu_usage`                       |
| fetch duration            | **86 µs** mean (236 µs max)   | `ftch_dur`                        |

The demand of 68 commands/s is close to the 62.5 the slicer estimated for this class, confirming the estimate. The headroom answer is then pretty direct: at this demand the prefetch buffer stays about 80 % full and never drains toward empty, and roughly 40 % of the CPU is idle. Decoding keeps up with the printer, with comfortable margin, under realistic conditions. Because the hemisphere is the most demanding of the three content classes, this holds for the others too.

One limitation: the CPU figure is whole-core load, not the decode task's own share, so 58 % is an upper bound on the system's total load rather than a measurement of decoding specifically.

The other half of the question is supply, and that comes from [Q1Q2](#Q1Q2). This hemisphere model costs ~19,900 cycles per command (decoding plus its storage read). At the 168 MHz core, if decoding had the CPU to itself it could produce 168e6 / 19,900 ≈ 8,400 commands/s, against the 68 commands/s actually demanded, a theoretical headroom of about 120x.

That ideal is never fully available since the decoder shares the single core with motion, the display and networking, so it only ever gets a slice of the CPU. The observed metrics are exactly this ideal cut down to the real CPU share: ~40 % of the core idle and the buffer holding ~80 % full. A 120× margin, even after losing most of the CPU to other tasks, still leaves supply well above demand.

### Conclusion

I enjoyed that experiment, even though it cost me a lot more time than I initially expected. I learned new things about codebase I work with everyday at work and I find out more about how G-codes work. Trying out factorial design was also a good choice I would say, I was afraid I am forcing it a little bit and it is not that good of a fit. I had really fun time bending the firmware to do the benchmarking task and even more fun setting up the telemetry on my local server (this sentence is ironic). I am pretty sure this is not what a conclusion to a technical write-up should look like, but I felt pouring my hearth out at the end there a little bit. Now to the more technical stuff.

I set out to measure something that is normally invisible: the CPU price the printer quietly pays to turn a stored file back into motion commands. The factorial design turned that concept into a set of numbers, and the numbers were much cleaner than I expected going in.

The main lesson is that decoding cost is not really about "decoding" in the way I first imagined it, encoding tricks and compression schemes each pulling their own weight. It is almost entirely about encryption, and everything else matters only through how it changes the amount of work encryption has to do. It is why the factors refused to be ranked independently, why compression could make a file *cheaper* to process and why the intuitive picture (more layers, more cost) was wrong. Once the experiment forced the factors to interact on the same bench, the single dominant mechanism fell out on its own. *My tangent: The funniest thing about this, is that encryption is not even officially part of the firmware currently. It is present in the code, but not yet officialy released and bgcode format is years old now.*

The experiment also earned some trust in itself. The predictions written down beforehand mostly held, and where they didn't (MeatPack looking negative, the additive model fitting a per-byte process), it pointed at something real rather than a noise or an incorrect approach. The measurement turned out clean enough. The practical question underneath all of it: *"is any of this a problem for a real print"* has a boring answer: no, decoding has a large headroom.

I wrote this experiment in such a way that it should be reproducible on newer firmwares as well, so when the time comes and libgcode will go through a refactor, this can be a really useful benchmark to test the correctness.

#### References

\[1\] Electronic Industries Association. *EIA Standard RS-274-D: Interchangeable Variable Block Data Format for Positioning, Contouring, and Contouring/Positioning Numerically Controlled Machines.* 1980.

\[2\] ISO 6983-1:2009. *Automation systems and integration — Numerical control of machines — Program format and definitions of address words — Part 1: Data format for positioning, line motion and contouring control systems.*

\[3\] T. Kramer, F. Proctor, E. Messina. *The NIST RS274NGC Interpreter — Version 3.* NISTIR 6556, National Institute of Standards and Technology, 2000.

\[4\] Prusa Research. *libbgcode — Prusa Block & Binary G-code library.* <https://github.com/prusa3d/libbgcode>

\[5\] Atomic Object / S. Vokes. *heatshrink — data compression library for embedded, real-time systems.* <https://github.com/atomicobject/heatshrink>

\[6\] S. Mudge. *MeatPack — G-code packing algorithm.* <https://github.com/scottmudge/OctoPrint-MeatPack>

\[7\] STMicroelectronics. *STM32F427xx/STM32F429xx Datasheet.*

\[8\] Prusa Research. *Prusa-Firmware-Buddy* (public repository) — `src/common/media_prefetch/media_prefetch.hpp`, `src/common/gcode/meatpack.h`. <https://github.com/prusa3d/Prusa-Firmware-Buddy>

\[9\] R. Jain. *The Art of Computer Systems Performance Analysis: Techniques for Experimental Design, Measurement, Simulation, and Modeling.* Wiley, 1991. (2^k factorial designs, Ch. 18; 2^k r designs with replications, Ch. 22.)

\[10\] M. Schrödl. *G-code decode benchmark harness for Prusa-Firmware-Buddy* (fork of the official 6.9.0 release; branch `decode-benchmark-experiment`), pull request \#1. <https://github.com/schrodlm/Prusa-Firmware-Buddy/pull/1>
