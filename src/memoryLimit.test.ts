// The host's limit on the module's memory (#12). The module imports its
// memory, so the loader creates it with the maximum the host asks for.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'vitest';
import { init, initSync, MAX_MEMORY_BYTES, Regex, RegexMatchError } from './index.ts';

const bytes = readFileSync(new URL('../pcre2.wasm', import.meta.url));
const MiB = 1024 * 1024;

test('refuses a limit outside 2 MiB to the module maximum', async () => {
  for (const maxMemoryBytes of [0, 2 * MiB - 1, MAX_MEMORY_BYTES + 1, Number.NaN]) {
    assert.throws(() => initSync(bytes, { maxMemoryBytes }), RangeError);
    await assert.rejects(init(bytes, { maxMemoryBytes }), RangeError);
  }
});

test('an allocation past the limit fails as a no-memory RegexMatchError, and the instance keeps working', () => {
  initSync(bytes, { maxMemoryBytes: 4 * MiB });
  const re = new Regex('a+');
  // 3 Mi code units are 6 MiB in UTF-16: more than the limit.
  assert.throws(
    () => re.exec('a'.repeat(3 * MiB)),
    (error: unknown) => error instanceof RegexMatchError && error.code === -48,
  );
  assert.equal(re.exec('xaay')?.index, 1);
  re.free();
});

// The size of an allocation is 32 bits in the module: at 2^31 code units the
// byte count passes 2^32 and wraps to a small one (#64).
test('substitute() with an output of 2^31 code units or more fails as no memory', () => {
  initSync(bytes);
  const re = new Regex('a+');
  // Groups, not literal text: PCRE2 counts a group in one step.
  for (const copies of [32768, 32769, 65535]) {
    assert.throws(
      () => re.substitute('a'.repeat(65536), '$0'.repeat(copies)),
      (error: unknown) => error instanceof RegexMatchError && error.code === -48,
    );
  }
  assert.equal(re.substitute('a', 'b'), 'b');
  re.free();
});

test('without a limit the module may grow to its maximum, so the same subject fits', () => {
  initSync(bytes);
  const re = new Regex('a+');
  assert.equal(re.exec('a'.repeat(3 * MiB))?.index, 0);
  re.free();
});
