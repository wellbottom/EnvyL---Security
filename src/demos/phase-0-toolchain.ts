export function phase0SmokeCheck(): number {
  return 1 + 1;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log("[Phase 0] TypeScript runtime is working");
  console.log(`[Phase 0] Smoke check 1 + 1 = ${phase0SmokeCheck()}`);
}
