import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, basename } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

for (const entry of readdirSync(inputDir, { withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith('.in')) continue;

  const inputPath = join(inputDir, entry.name);
  const outputPath = join(outputDir, `${basename(entry.name, '.in')}.out`);
  const input = readFileSync(inputPath, 'utf8');
  const lines = input.split('\n');
  if (input.endsWith('\n')) lines.pop();
  const seen = new Set();
  const outputLines = [];

  for (let index = lines.length - 1; index >= 0; index--) {
    const line = lines[index];
    if (!seen.has(line)) {
      seen.add(line);
      outputLines.push(line);
    }
  }

  outputLines.reverse();
  const output = outputLines.length === 0 ? '' : `${outputLines.join('\n')}\n`;
  writeFileSync(outputPath, output, 'utf8');
}
