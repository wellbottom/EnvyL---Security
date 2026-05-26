import { describe, expect, it } from "vitest";

import { phase0SmokeCheck } from "../src/demos/phase-0-toolchain.js";

describe("Phase 0 toolchain", () => {
  it("loads TypeScript through Vitest", () => {
    expect(phase0SmokeCheck()).toBe(2);
  });
});
