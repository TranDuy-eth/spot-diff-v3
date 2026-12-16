// Afterimage's make.fun entry point. Package the offline game and its four browser
// captures using the judge's canonical dossier format and source ordering.
import { copyFileSync, cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, readGameTree, type DossierCaps } from './vendor/makefun-game.ts';

const repository = resolve(fileURLToPath(new URL('.', import.meta.url)));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const sourceDirectory = join(repository, 'game');
const sourceScreenshots = join(repository, 'screenshots');

// The text cap must match the judge so it produces the same canonical dossier.
const dossierCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 240 * 1024 },
  game_max_files: 899,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function getCaptureNames(): string[] {
  const shots: { name: string; query: string }[] = JSON.parse(readFileSync(join(repository, 'shots.json'), 'utf8'));
  const names = readdirSync(sourceScreenshots).sort();
  if (shots.length !== 4 || shots.some(({ name, query }, index) =>
    name !== names[index] || !new RegExp(`^${index + 1}-[a-z-]+\\.jpg$`).test(name) ||
    new URLSearchParams(query).get('shot') !== '1') || names.length !== 4) {
    throw new Error('screenshots/ must match the four ordered JPEG captures in shots.json.');
  }
  return names;
}

function packageAfterimage(): void {
  const relativeOutput = relative(repository, output).split(/[\\/]/);
  if (!relativeOutput[0] || ['game', 'screenshots'].includes(relativeOutput[0])) {
    throw new Error('Set MAKEFUN_OUTPUT_DIR to a separate packaging directory.');
  }
  const tree = readGameTree(sourceDirectory, dossierCaps);
  const sourceBytes = tree.files.reduce((total, file) => total + (file.cls === 'source' ? file.bytes : 0), 0);
  if (sourceBytes >= 140000) throw new Error(`Game source is ${sourceBytes} bytes. The budget is below 140,000.`);
  const names = getCaptureNames();
  const targetShots = join(output, 'screenshots');
  mkdirSync(targetShots, { recursive: true });
  cpSync(sourceDirectory, join(output, 'game'), { recursive: true });
  for (const name of names) copyFileSync(join(sourceScreenshots, name), join(targetShots, name));
  const dossier = buildDossier(output, dossierCaps);
  const packaged = buildDossier(repository, dossierCaps);
  if (!Buffer.from(dossier).equals(packaged)) {
    throw new Error('The output directory contains stale game or screenshot files. Use a fresh packaging directory.');
  }
  if (dossier.length >= 1.5 * 1024 * 1024) throw new Error(`Dossier is ${dossier.length} bytes and must be below 1.5 MiB.`);
  writeFileSync(join(output, 'dossier.json'), dossier);
}

try {
  packageAfterimage();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
