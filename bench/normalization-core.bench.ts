// CodSpeed benchmarks for the pure normalization helpers exposed by
// @openclaw/normalization-core. These functions sit on hot config/normalization
// paths, so tracking their performance guards against regressions.
import { bench, describe } from "vitest";
import {
  asFiniteNumberInRange,
  parseStrictFiniteNumber,
  parseStrictInteger,
  resolveTimerTimeoutMs,
  timestampMsToIsoString,
} from "../packages/normalization-core/src/number-coercion.js";
import {
  normalizeFastMode,
  normalizeOptionalString,
  normalizeStringifiedEntries,
} from "../packages/normalization-core/src/string-coerce.js";
import {
  normalizeAtHashSlug,
  normalizeCsvOrLooseStringList,
  normalizeHyphenSlug,
  normalizeSortedUniqueStringEntries,
} from "../packages/normalization-core/src/string-normalization.js";

const RAW_STRINGS = Array.from({ length: 512 }, (_, index) =>
  index % 3 === 0 ? `  Value ${index}  ` : `value-${index % 64}`,
);

const MIXED_ENTRIES: unknown[] = Array.from({ length: 512 }, (_, index) => {
  switch (index % 5) {
    case 0:
      return `  entry ${index} `;
    case 1:
      return index;
    case 2:
      return index % 2 === 0;
    case 3:
      return "";
    default:
      return `entry-${index % 32}`;
  }
});

const SLUG_INPUTS = Array.from({ length: 256 }, (_, index) =>
  index % 2 === 0 ? `#General Channel ${index}!!` : `@Room__Name/${index} +tag`,
);

const CSV_INPUT = RAW_STRINGS.join(",");

const NUMERIC_TOKENS = Array.from({ length: 512 }, (_, index) =>
  index % 4 === 0 ? `${index}.${index}e1` : `${index}`,
);

describe("normalization-core string helpers", () => {
  bench("normalizeOptionalString over mixed strings", () => {
    for (const raw of RAW_STRINGS) {
      normalizeOptionalString(raw);
    }
  });

  bench("normalizeStringifiedEntries over mixed values", () => {
    normalizeStringifiedEntries(MIXED_ENTRIES);
  });

  bench("normalizeFastMode over loose flags", () => {
    for (const raw of ["on", "off", "auto", "yes", "0", "enabled", "nope"]) {
      normalizeFastMode(raw);
    }
  });

  bench("normalizeSortedUniqueStringEntries", () => {
    normalizeSortedUniqueStringEntries(MIXED_ENTRIES);
  });

  bench("normalizeCsvOrLooseStringList", () => {
    normalizeCsvOrLooseStringList(CSV_INPUT);
  });
});

describe("normalization-core slug helpers", () => {
  bench("normalizeHyphenSlug", () => {
    for (const raw of SLUG_INPUTS) {
      normalizeHyphenSlug(raw);
    }
  });

  bench("normalizeAtHashSlug", () => {
    for (const raw of SLUG_INPUTS) {
      normalizeAtHashSlug(raw);
    }
  });
});

describe("normalization-core number helpers", () => {
  bench("parseStrictInteger over numeric tokens", () => {
    for (const token of NUMERIC_TOKENS) {
      parseStrictInteger(token);
    }
  });

  bench("parseStrictFiniteNumber over numeric tokens", () => {
    for (const token of NUMERIC_TOKENS) {
      parseStrictFiniteNumber(token);
    }
  });

  bench("asFiniteNumberInRange with bounds", () => {
    for (let value = 0; value < 512; value += 1) {
      asFiniteNumberInRange(value, { min: 0, max: 256, maxExclusive: true });
    }
  });

  bench("resolveTimerTimeoutMs", () => {
    for (let value = 0; value < 512; value += 1) {
      resolveTimerTimeoutMs(value * 1000, 1000, 1);
    }
  });

  bench("timestampMsToIsoString", () => {
    for (let value = 0; value < 512; value += 1) {
      timestampMsToIsoString(value * 1_000_000);
    }
  });
});
