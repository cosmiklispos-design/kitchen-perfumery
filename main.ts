import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const entry = `La Vie Est Belle inspired-by (original, not the proprietary formula): 30.00 g, ~20% strength.
Weigh (0.01 g scale; cosmetic accords/oils):
Top: blackcurrant 0.45 g, pear 0.60 g.
Heart: iris 0.75 g, jasmine 0.90 g, orange blossom 0.60 g.
Base: praline 1.05 g, vanilla 0.75 g, patchouli 0.30 g, tonka bean 0.60 g.
Perfumer's alcohol 24.00 g. Total: 30.00 g.
`;

const steps = `
Stir the base in a glass beaker, then the heart, then the top. Add alcohol slowly, stir 1 minute, funnel into a dark spray bottle and shake gently.
Macerate 14 days cool and dark, shaking daily for 7 days, then rest. If cloudy, chill overnight and coffee-filter once. Label and date it.
Safety: patch-test inside the elbow, wait 24 hours before wearing; stop if itching or redness appears, and avoid broken skin, eyes and flames.
`;

const text = entry + steps.trimStart();

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${[...text].length} characters)`);
