---
lang: en
title: "NSWI131 04 pin memory access"
---
# Analyze Memory Accesses (with Pin)

## Assignment

### Overview

The goal of this assignment is to provide some opportunity to play with binary program instrumentation.
The tool of choice is [Pin](http://software.intel.com/en-us/articles/pintool).

To familiarize yourself with Pin, take a look at the examples in the `source/tools` directory.
Notable examples include:

- `icount.cpp` - straightforward instruction counting for single threaded processes,
- `inscount2_mt.cpp` - basic block optimized instruction counting with thread local storage,
- `inscount2_vregs.cpp` - basic block optimized instruction counting with virtual scratch register,
- `opcodemix.cpp` - straightforward static and dynamic instruction mix profiling,
- `dcache.cpp` - cache simulation with solid memory access instrumentation.

### Assignment

Write a Pin instrumentation tool that will analyze memory accesses of a program.
The assignment offers three alternatives with different point grades, pick one.

#### Basic Level (-2 points)

Intercept all memory accesses of the program and produce a histogram of the values read and written.
For example, if a program writes `0x12345678` into an integer variable, your instrumentation should
count that as writing `0x12` once, `0x34` once, `0x56` once, and `0x78` once.

The output of the tool should be a CSV, JSON or YAML file with the number of reads and writes
performed for each of the 256 possible values. Including a script to produce a histogram
is a plus.

#### Standard Level (baseline)

Intercept all memory accesses of the program and identify locations where non aligned accesses happen.
Each location where a non aligned access happens should only be listed once, the locations should be
identified by function name (if available), instruction address in code, and instruction disassembly.

#### Advanced Level (+2 points)

Intercept all memory accesses of the program and the invocations of the `mmap` (and `mremap` and `munmap`)
function that allocate anonymous memory, and, at the end of the program, print:

- the total amount of memory that was allocated,
- the amount of memory that was allocated but never accessed (neither read nor written),
- the amount of memory that was written but never read,
- the amount of memory that was read before being written,
- the amount of memory that was not read after last write.

(Feel free to come up with other similar statistics as you see fit.)

### Hints

A somewhat hidden function called `PIN_InitSymbols` must be called for function name resolution to work.

Your tool does not have to support programs with multiple threads, but thread safety is a plus.

Remember that your tool implementation uses a runtime library provided by Pin,
rather than the standard runtime library, and must limit interaction with
the system to what this library provides. See PinCRT documentation.

There are limits to what the instrumentation can do in terms of intercepting memory accesses.
Discussing those limits and including a working example that illustrates those limits is a plus.

### What to Submit

A report in `SOLUTION.md` showing the output of your tool and explaining the basic design of your implementation.

The implementation of your instrumentation, together with a build file. Ideally,
use the makefile scripts from the Pin distribution examples, so that setting
`PIN_ROOT` to the Pin distribution and doing `make` works.

## Solution

I decided to tackle Standard Level (baseline) mentioned in the assignment.

I first learned how PIN works and what API it provides using examples and pretty good Doxygen generated documentation. I then copied the project MyPinTool that is intended to be the baseline for any custom implementation as it provides the necessary makefile structure.

### Implementation
The implementation was rather straightforward at the start as the example provided me with most of what I needed. I had bit of a trouble correctly grasping some ideas of when and how the instrumentation takes place.

The API is very C-like so it was not that easy to work with, but I think I got the handle of it.

I used red-black tree maps (`std::map`) to save the memory accesses, because I could not make `std::unordered_map` work. As I learned PIN tool provides it's own custom implementation of `glibc` as not to clash with one owned by process and has some weird implementation quirks added to it.

### Design
The design is pretty simple. Tool tries to intercept every possible memory acces (reads and writes), to which PIN already provides a good infrastructure. Then with some simple aligned access check I determine if the access is unaligned, if it is it gets saved into a map. If any subsequent access from the same instruction address would come, it is ignored.

### How to run
```bash
cd UnalignedAccessPinTool
make PIN_ROOT=<PIN_KIT_ROOT_PATH>
<PIN_BINARY_PATH> -t obj-intel64/UnalignedAccessPinTool.so -- /bin/ls 
```

### Output
For a simple tool like `ls` it reports following output:
```bash
/home/schrodlm/mff/pin-external-4.2-99776-g21d818fa2-gcc-linux/pin -t obj-intel64/UnalignedAccessPinTool.so -- /bin/ls                                                                                                      vyhodnocovani 14:22:17
===============================================
This application is instrumented by UnalignedAccessPinTool
===============================================
makefile  makefile.nopincc  makefile.rules  MyPinTool-clang.vcxproj  obj-intel64  pin.log  UnalignedAccessPinTool.cpp
===============================================
UnalignedAccessPinTool analysis results: 
Total memory reads: 180279
Unaligned memory reads: 157
Instr Address: 0x5600718b7ee0 | Func: error_at_line | Disasm: movdqu xmm0, xmmword ptr [rax]
Instr Address: 0x5600718b8090 | Func: error_at_line | Disasm: movdqu xmm0, xmmword ptr [rbp]
Instr Address: 0x5600718b80bb | Func: error_at_line | Disasm: movups xmmword ptr [rbp], xmm0
Instr Address: 0x7fa72a041247 | Func: __freelocale | Disasm: mov qword ptr [r12+0x9], rax
Instr Address: 0x7fa72a041251 | Func: __freelocale | Disasm: mov word ptr [r12+0x11], ax
Instr Address: 0x7fa72a0418d8 | Func: __freelocale | Disasm: mov dword ptr [rax], 0x5359532f
Instr Address: 0x7fa72a041948 | Func: __freelocale | Disasm: mov rsi, qword ptr [rcx]
Instr Address: 0x7fa72a04194f | Func: __freelocale | Disasm: mov qword ptr [rdi-0x8], rsi
Instr Address: 0x7fa72a041959 | Func: __freelocale | Disasm: mov r8, qword ptr [rcx+rsi*1-0x8]
Instr Address: 0x7fa72a04195e | Func: __freelocale | Disasm: mov qword ptr [rdx+rsi*1-0x8], r8
Instr Address: 0x7fa72a047034 | Func: ngettext | Disasm: mov qword ptr [rax], rdx
Instr Address: 0x7fa72a047037 | Func: ngettext | Disasm: mov rdx, qword ptr [rip+0x16fc50]
Instr Address: 0x7fa72a04703e | Func: ngettext | Disasm: mov qword ptr [rax+0x6], rdx
Instr Address: 0x7fa72a094902 | Func: fputs_unlocked | Disasm: movups xmmword ptr [rbx+0x8], xmm1
Instr Address: 0x7fa72a094906 | Func: fputs_unlocked | Disasm: movups xmmword ptr [rbx+0x18], xmm1
Instr Address: 0x7fa72a094ede | Func: _IO_file_close_it | Disasm: movups xmmword ptr [rbx+0x8], xmm0
Instr Address: 0x7fa72a094ee2 | Func: _IO_file_close_it | Disasm: movups xmmword ptr [rbx+0x18], xmm0
Instr Address: 0x7fa72a094ee6 | Func: _IO_file_close_it | Disasm: movups xmmword ptr [rbx+0x28], xmm0
Instr Address: 0x7fa72a095cdb | Func: _IO_file_overflow | Disasm: movups xmmword ptr [rbx+0x8], xmm0
Instr Address: 0x7fa72a098087 | Func: _IO_enable_locks | Disasm: movups xmmword ptr [rdi+0x8], xmm0
Instr Address: 0x7fa72a0980a0 | Func: _IO_enable_locks | Disasm: movups xmmword ptr [rdi+0x18], xmm0
Instr Address: 0x7fa72a0980a4 | Func: _IO_enable_locks | Disasm: movups xmmword ptr [rdi+0x28], xmm0
Instr Address: 0x7fa72a0980a8 | Func: _IO_enable_locks | Disasm: movups xmmword ptr [rdi+0x38], xmm0
Instr Address: 0x7fa72a0980ac | Func: _IO_enable_locks | Disasm: movups xmmword ptr [rdi+0x48], xmm0
Instr Address: 0x7fa72a0980b0 | Func: _IO_enable_locks | Disasm: movups xmmword ptr [rdi+0x58], xmm0
Instr Address: 0x7fa72a0a2bb6 | Func: pthread_mutexattr_settype | Disasm: movups xmmword ptr [rsp+0x14], xmm0
Instr Address: 0x7fa72a0a2bbb | Func: pthread_mutexattr_settype | Disasm: movups xmmword ptr [rsp+0x24], xmm0
Instr Address: 0x7fa72a0ad13d | Func: __default_morecore | Disasm: movups xmmword ptr [rbp+0x68], xmm0
Instr Address: 0x7fa72a0ee65f | Func: getgroups | Disasm: movq qword ptr [rbx+0x2c], xmm0
Instr Address: 0x7fa72a11009c | Func: tcgetattr | Disasm: mov qword ptr [r8+0x24], 0x0
Instr Address: 0x7fa72a1100a4 | Func: tcgetattr | Disasm: mov qword ptr [r8+0x29], 0x0
Instr Address: 0x7fa72a1100ce | Func: tcgetattr | Disasm: movq qword ptr [r8+0x34], xmm0
Instr Address: 0x7fa72a1100d4 | Func: tcgetattr | Disasm: movdqu xmm0, xmmword ptr [rsp+0x11]
Instr Address: 0x7fa72a1100da | Func: tcgetattr | Disasm: movups xmmword ptr [r8+0x11], xmm0
Instr Address: 0x7fa72a16db20 | Func: _dl_mcount_wrapper | Disasm: vpcmpeqb ymm1, ymm0, ymmword ptr [rdi]
Instr Address: 0x7fa72a16e095 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm2, ymmword ptr [rsi]
Instr Address: 0x7fa72a16e099 | Func: _dl_mcount_wrapper | Disasm: vpcmpeqb ymm2, ymm2, ymmword ptr [rdi]
Instr Address: 0x7fa72a16e509 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm0, ymmword ptr [rsi]
Instr Address: 0x7fa72a16e517 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm1, ymmword ptr [rsi+rdx*1-0x20]
Instr Address: 0x7fa72a16e51d | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymmword ptr [rdi], ymm0
Instr Address: 0x7fa72a16e521 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymmword ptr [rdi+rdx*1-0x20], ymm1
Instr Address: 0x7fa72a16e548 | Func: _dl_mcount_wrapper | Disasm: movzx esi, word ptr [rsi+rdx*1-0x2]
Instr Address: 0x7fa72a16e555 | Func: _dl_mcount_wrapper | Disasm: mov ecx, dword ptr [rsi+rdx*1-0x4]
Instr Address: 0x7fa72a16e559 | Func: _dl_mcount_wrapper | Disasm: mov esi, dword ptr [rsi]
Instr Address: 0x7fa72a16e55b | Func: _dl_mcount_wrapper | Disasm: mov dword ptr [rdi+rdx*1-0x4], ecx
Instr Address: 0x7fa72a16e55f | Func: _dl_mcount_wrapper | Disasm: mov dword ptr [rdi], esi
Instr Address: 0x7fa72a16e562 | Func: _dl_mcount_wrapper | Disasm: vmovdqu xmm0, xmmword ptr [rsi]
Instr Address: 0x7fa72a16e566 | Func: _dl_mcount_wrapper | Disasm: vmovdqu xmm1, xmmword ptr [rsi+rdx*1-0x10]
Instr Address: 0x7fa72a16e56c | Func: _dl_mcount_wrapper | Disasm: vmovdqu xmmword ptr [rdi], xmm0
Instr Address: 0x7fa72a16e570 | Func: _dl_mcount_wrapper | Disasm: vmovdqu xmmword ptr [rdi+rdx*1-0x10], xmm1
Instr Address: 0x7fa72a16e580 | Func: _dl_mcount_wrapper | Disasm: mov rcx, qword ptr [rsi+rdx*1-0x8]
Instr Address: 0x7fa72a16e585 | Func: _dl_mcount_wrapper | Disasm: mov rsi, qword ptr [rsi]
Instr Address: 0x7fa72a16e588 | Func: _dl_mcount_wrapper | Disasm: mov qword ptr [rdi], rsi
Instr Address: 0x7fa72a16e58b | Func: _dl_mcount_wrapper | Disasm: mov qword ptr [rdi+rdx*1-0x8], rcx
Instr Address: 0x7fa72a16e591 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm2, ymmword ptr [rsi+rdx*1-0x20]
Instr Address: 0x7fa72a16e597 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm3, ymmword ptr [rsi+rdx*1-0x40]
Instr Address: 0x7fa72a16e59d | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymmword ptr [rdi], ymm0
Instr Address: 0x7fa72a16e5a1 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymmword ptr [rdi+0x20], ymm1
Instr Address: 0x7fa72a16e5a6 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymmword ptr [rdi+rdx*1-0x20], ymm2
Instr Address: 0x7fa72a16e5ac | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymmword ptr [rdi+rdx*1-0x40], ymm3
Instr Address: 0x7fa72a16e5d6 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm1, ymmword ptr [rsi+0x20]
Instr Address: 0x7fa72a16e5e4 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm2, ymmword ptr [rsi+0x40]
Instr Address: 0x7fa72a16e5e9 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm3, ymmword ptr [rsi+0x60]
Instr Address: 0x7fa72a16e619 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymmword ptr [rdi+rdx*1-0x20], ymm4
Instr Address: 0x7fa72a16e61f | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymmword ptr [rdi+rdx*1-0x40], ymm5
Instr Address: 0x7fa72a16e625 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymmword ptr [rdi+rdx*1-0x60], ymm6
Instr Address: 0x7fa72a16e62b | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymmword ptr [rdi+rdx*1-0x80], ymm7
Instr Address: 0x7fa72a16e66b | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm5, ymmword ptr [rsi+rdx*1-0x20]
Instr Address: 0x7fa72a16e671 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm6, ymmword ptr [rsi+rdx*1-0x40]
Instr Address: 0x7fa72a16e67e | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm7, ymmword ptr [rsi+rdx*1-0x60]
Instr Address: 0x7fa72a16e684 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm8, ymmword ptr [rsi+rdx*1-0x80]
Instr Address: 0x7fa72a16e6a0 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm1, ymmword ptr [rsi]
Instr Address: 0x7fa72a16e6a4 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm2, ymmword ptr [rsi+0x20]
Instr Address: 0x7fa72a16e6a9 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm3, ymmword ptr [rsi+0x40]
Instr Address: 0x7fa72a16e6ae | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm4, ymmword ptr [rsi+0x60]
Instr Address: 0x7fa72a16e6f5 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm5, ymmword ptr [rsi+0x20]
Instr Address: 0x7fa72a16e6fa | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm6, ymmword ptr [rsi+0x40]
Instr Address: 0x7fa72a16e707 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm7, ymmword ptr [rsi+0x60]
Instr Address: 0x7fa72a16e70c | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm8, ymmword ptr [rsi+rdx*1-0x20]
Instr Address: 0x7fa72a16e720 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm1, ymmword ptr [rsi+0x60]
Instr Address: 0x7fa72a16e725 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm2, ymmword ptr [rsi+0x40]
Instr Address: 0x7fa72a16e72a | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm3, ymmword ptr [rsi+0x20]
Instr Address: 0x7fa72a16e72f | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm4, ymmword ptr [rsi]
Instr Address: 0x7fa72a16f004 | Func: _dl_mcount_wrapper | Disasm: vmovdqu xmmword ptr [rdi+rdx*1-0x10], xmm0
Instr Address: 0x7fa72a16f216 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm0, ymmword ptr [rsi]
Instr Address: 0x7fa72a16f248 | Func: _dl_mcount_wrapper | Disasm: mov word ptr [rdi], cx
Instr Address: 0x7fa72a16f250 | Func: _dl_mcount_wrapper | Disasm: mov ecx, dword ptr [rsi+rdx*1-0x3]
Instr Address: 0x7fa72a16f254 | Func: _dl_mcount_wrapper | Disasm: vmovd dword ptr [rdi], xmm0
Instr Address: 0x7fa72a16f258 | Func: _dl_mcount_wrapper | Disasm: mov dword ptr [rax-0x3], ecx
Instr Address: 0x7fa72a16f9c6 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm0, ymmword ptr [rdi]
Instr Address: 0x7fa72a16f9ca | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm1, ymmword ptr [rsi]
Instr Address: 0x7fa72a170020 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm0, ymmword ptr [rdi+rdx*1]
Instr Address: 0x7fa72a170025 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm1, ymmword ptr [rsi+rdx*1]
Instr Address: 0x7fa72a1701ca | Func: _dl_mcount_wrapper | Disasm: vmovq xmm0, qword ptr [rdi]
Instr Address: 0x7fa72a1701ce | Func: _dl_mcount_wrapper | Disasm: vmovq xmm1, qword ptr [rsi]
Instr Address: 0x7fa72a17069f | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm2, ymmword ptr [rdi]
Instr Address: 0x7fa72a1708df | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm2, ymmword ptr [rdi]
Instr Address: 0x7fa72a170ac7 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm0, ymmword ptr [rdi]
Instr Address: 0x7fa72a170acb | Func: _dl_mcount_wrapper | Disasm: vpcmpeqb ymm1, ymm0, ymmword ptr [rsi]
Instr Address: 0x7fa72a170b40 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm0, ymmword ptr [rdi+0x20]
Instr Address: 0x7fa72a170b45 | Func: _dl_mcount_wrapper | Disasm: vpcmpeqb ymm1, ymm0, ymmword ptr [rsi+0x20]
Instr Address: 0x7fa72a170e30 | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm0, ymmword ptr [rdi+rdx*1]
Instr Address: 0x7fa72a170e35 | Func: _dl_mcount_wrapper | Disasm: vpcmpeqb ymm1, ymm0, ymmword ptr [rsi+rdx*1]
Instr Address: 0x7fa72a171259 | Func: _dl_mcount_wrapper | Disasm: vpcmpeqb ymm1, ymm0, ymmword ptr [rdi]
Instr Address: 0x7fa72a17233d | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm0, ymmword ptr [rdi]
Instr Address: 0x7fa72a172341 | Func: _dl_mcount_wrapper | Disasm: vpcmpeqb ymm1, ymm0, ymmword ptr [rsi]
Instr Address: 0x7fa72a172e41 | Func: _dl_mcount_wrapper | Disasm: vpcmpeqb ymm1, ymm0, ymmword ptr [rdi]
Instr Address: 0x7fa72a17310d | Func: _dl_mcount_wrapper | Disasm: vmovdqu ymm1, ymmword ptr [rdi]
Instr Address: 0x7fa73e60a373 | Func: __vdso_getrandom | Disasm: mov qword ptr [rbx+0xc], 0x0
Instr Address: 0x7fa73e6113a9 | Func: _dl_exception_free | Disasm: mov esi, dword ptr [r14+0x11]
Instr Address: 0x7fa73e612f5e | Func: _dl_exception_free | Disasm: movdqu xmm1, xmmword ptr [rax+0x20]
Instr Address: 0x7fa73e61e0ce | Func: _dl_deallocate_tls | Disasm: movups xmmword ptr [rdx+0x2d8], xmm0
Instr Address: 0x7fa73e625918 | Func: _dl_audit_symbind_alt | Disasm: mov qword ptr [rdi-0xd], r12
Instr Address: 0x7fa73e62591c | Func: _dl_audit_symbind_alt | Disasm: mov qword ptr [rdi-0x8], rbp
Instr Address: 0x7fa73e626f74 | Func: _dl_mcount | Disasm: movups xmmword ptr [rip+0x19b5d], xmm0
Instr Address: 0x7fa73e62960c | Func: _dl_mcount | Disasm: movups xmmword ptr [rbp-0x68], xmm0
Instr Address: 0x7fa73e629610 | Func: _dl_mcount | Disasm: movups xmmword ptr [rbp-0x58], xmm0
Instr Address: 0x7fa73e629614 | Func: _dl_mcount | Disasm: movups xmmword ptr [rbp-0x48], xmm0
Instr Address: 0x7fa73e62b22c | Func: _dl_mcount | Disasm: movdqu xmm0, xmmword ptr [r13+0x2f8]
Instr Address: 0x7fa73e62e8e0 | Func: _dl_mcount | Disasm: mov rcx, qword ptr [rsi]
Instr Address: 0x7fa73e62e8e3 | Func: _dl_mcount | Disasm: mov rax, qword ptr [rdi]
Instr Address: 0x7fa73e62e8eb | Func: _dl_mcount | Disasm: mov rcx, qword ptr [rsi+rdx*1-0x8]
Instr Address: 0x7fa73e62e8f0 | Func: _dl_mcount | Disasm: mov rax, qword ptr [rdi+rdx*1-0x8]
Instr Address: 0x7fa73e62eb89 | Func: _dl_mcount | Disasm: movups xmm0, xmmword ptr [rsi]
Instr Address: 0x7fa73e62eb92 | Func: _dl_mcount | Disasm: movups xmm1, xmmword ptr [rsi+rdx*1-0x10]
Instr Address: 0x7fa73e62eb97 | Func: _dl_mcount | Disasm: movups xmmword ptr [rdi], xmm0
Instr Address: 0x7fa73e62eb9a | Func: _dl_mcount | Disasm: movups xmmword ptr [rdi+rdx*1-0x10], xmm1
Instr Address: 0x7fa73e62ebd0 | Func: _dl_mcount | Disasm: mov rcx, qword ptr [rsi+rdx*1-0x8]
Instr Address: 0x7fa73e62ebd5 | Func: _dl_mcount | Disasm: mov rsi, qword ptr [rsi]
Instr Address: 0x7fa73e62ebd8 | Func: _dl_mcount | Disasm: mov qword ptr [rdi], rsi
Instr Address: 0x7fa73e62ebdb | Func: _dl_mcount | Disasm: mov qword ptr [rdi+rdx*1-0x8], rcx
Instr Address: 0x7fa73e62ebe1 | Func: _dl_mcount | Disasm: movups xmm2, xmmword ptr [rsi+rdx*1-0x10]
Instr Address: 0x7fa73e62ebe6 | Func: _dl_mcount | Disasm: movups xmm3, xmmword ptr [rsi+rdx*1-0x20]
Instr Address: 0x7fa73e62ebeb | Func: _dl_mcount | Disasm: movups xmmword ptr [rdi], xmm0
Instr Address: 0x7fa73e62ebee | Func: _dl_mcount | Disasm: movups xmmword ptr [rdi+0x10], xmm1
Instr Address: 0x7fa73e62ebf2 | Func: _dl_mcount | Disasm: movups xmmword ptr [rdi+rdx*1-0x10], xmm2
Instr Address: 0x7fa73e62ebf7 | Func: _dl_mcount | Disasm: movups xmmword ptr [rdi+rdx*1-0x20], xmm3
Instr Address: 0x7fa73e62ec09 | Func: _dl_mcount | Disasm: movups xmm1, xmmword ptr [rsi+0x10]
Instr Address: 0x7fa73e62ed80 | Func: _dl_mcount | Disasm: movups xmmword ptr [rdi+rdx*1-0x10], xmm0
Instr Address: 0x7fa73e62ed92 | Func: _dl_mcount | Disasm: movups xmmword ptr [rdi], xmm0
Instr Address: 0x7fa73e62ed95 | Func: _dl_mcount | Disasm: movups xmmword ptr [rdi+0x10], xmm0
Instr Address: 0x7fa73e62eda2 | Func: _dl_mcount | Disasm: movups xmmword ptr [rax+0x20], xmm0
Instr Address: 0x7fa73e62eda6 | Func: _dl_mcount | Disasm: movups xmmword ptr [rax+0x30], xmm0
Instr Address: 0x7fa73e62edd8 | Func: _dl_mcount | Disasm: movups xmmword ptr [rdi], xmm0
Instr Address: 0x7fa73e62eddb | Func: _dl_mcount | Disasm: movups xmmword ptr [rdi+0x10], xmm0
Instr Address: 0x7fa73e62eddf | Func: _dl_mcount | Disasm: movups xmmword ptr [rdi+0x20], xmm0
Instr Address: 0x7fa73e62ede3 | Func: _dl_mcount | Disasm: movups xmmword ptr [rdi+0x30], xmm0
Instr Address: 0x7fa73e62ee13 | Func: _dl_mcount | Disasm: mov qword ptr [rdi+rdx*1-0x8], rsi
Instr Address: 0x7fa73e62f503 | Func: _dl_mcount | Disasm: movdqu xmm0, xmmword ptr [rdi]
Instr Address: 0x7fa73e62f538 | Func: _dl_mcount | Disasm: movdqu xmm0, xmmword ptr [rdi+0x10]
Instr Address: 0x7fa73e62f551 | Func: _dl_mcount | Disasm: movdqu xmm0, xmmword ptr [rdi+0x20]
Instr Address: 0x7fa73e62f56e | Func: _dl_mcount | Disasm: movdqu xmm0, xmmword ptr [rdi+0x30]
Instr Address: 0x7fa73e62f716 | Func: _dl_mcount | Disasm: movlpd xmm1, qword ptr [rdi]
Instr Address: 0x7fa73e62f71a | Func: _dl_mcount | Disasm: movlpd xmm2, qword ptr [rsi]
Instr Address: 0x7fa73e62f71e | Func: _dl_mcount | Disasm: movhpd xmm1, qword ptr [rdi+0x8]
Instr Address: 0x7fa73e62f723 | Func: _dl_mcount | Disasm: movhpd xmm2, qword ptr [rsi+0x8]
Instr Address: 0x7fa73e630d46 | Func: _dl_mcount | Disasm: movdqu xmm4, xmmword ptr [rax]
===============================================
```

This seems pretty reasonable. Most of the unaligned accesses are vector instructions: 
- `movdqu`: Move Double Quadword Unaligned
- `movups`: Move Unaligned Packed Single-Precision
- `vmovdqu`: Vector Move Double Quadword Unaligned (AVX)

and you can also see some odd hardcoded offsets like: 
```bash
Instr Address: 0x7fa72a041247 | Func: __freelocale | Disasm: mov qword ptr [r12+0x9], rax
``` 
which are most likely some packed structs.
