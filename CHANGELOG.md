# Changelog

This file records the notable changes to pcre2-wasm-utf16, newest first. Each entry says what changed for a user, in one or two sentences, with the issue link. The reasons for larger design choices are in [`docs/adr/`](docs/adr/README.md).

A release changes `Unreleased` to `x.y.z — YYYY-MM-DD`, and adds a new `Unreleased` above it ([CONTRIBUTING](CONTRIBUTING.md#releases)).

---

## Unreleased

---

## 0.2.1 — 2026-12-22

### Fixed

- **`substitute()` throws when its output is too large** ([#64](https://github.com/Bimmiest/pcre2-wasm-utf16/issues/64)). An output of 2^31 UTF-16 code units or more made the size of the buffer wrap, and the call returned a wrong string. It now throws `RegexMatchError` with code -48, as each other allocation past the memory limit does.

---

## 0.2.0 — 2026-10-26

### Added

- **`maxMemoryBytes`**, an option of `init` and `initSync` ([#12](https://github.com/Bimmiest/pcre2-wasm-utf16/issues/12)). It sets the most wasm memory an instance can use, from 2 MiB to 1 GiB. An allocation past it throws `RegexMatchError` with PCRE2's no-memory code.

### Changed

- **The module imports its memory** ([#12](https://github.com/Bimmiest/pcre2-wasm-utf16/issues/12)). `init` and `initSync` make it, so code that loads the package is not affected. Code that instantiates `pcre2.wasm` without the package must give it `env.memory`: an initial 2 MiB and a maximum of at most 1 GiB.

---

## 0.1.0 — 2026-09-28

The first release as a standalone repository. The package was developed in
[propslab](https://github.com/Bimmiest/propslab) as `packages/pcre2-wasm`
([propslab#380](https://github.com/Bimmiest/propslab/pull/380)) and moved here
unchanged, so that propslab and other consumers can install it by name.

- **PCRE2 10.48**, the 16-bit library in UTF mode, so every offset is a JS
  string index. Built reproducibly from the pinned release with clang 18 and
  `wasm-ld`, with no emscripten and no JS glue; CI rebuilds the module and
  checks it is byte-identical to the committed one.
- **`Regex`** with `exec`, `test`, `matchAll` (advancing as `pcre2_next_match`
  does), `substitute` (PCRE2's replacement syntax), `replace` (a callback per
  match) and `free`. Matches are shaped like a `RegExpExecArray` with the `d`
  flag.
- **Match, depth and heap limits**, surfaced as `RegexMatchError` with PCRE2's
  error code; a rejected pattern throws `RegexSyntaxError` with its offset.
- **Installing** is from a tag:
  `npm install github:Bimmiest/pcre2-wasm-utf16#v0.1.0`.
