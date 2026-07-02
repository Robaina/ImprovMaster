#!/usr/bin/env node
/**
 * Regenerates the PWA icon set in public/ from public/favicon.svg.
 * Requires ImageMagick (`convert`). Run: npm run icons
 */
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const svg = path.join(root, 'public', 'favicon.svg');
const out = (name) => path.join(root, 'public', name);

const targets = [
  { file: 'pwa-192x192.png', size: 192 },
  { file: 'pwa-512x512.png', size: 512 },
  { file: 'apple-touch-icon.png', size: 180 },
];

for (const { file, size } of targets) {
  execFileSync('convert', ['-background', 'none', '-density', '300', svg, '-resize', `${size}x${size}`, out(file)]);
  console.log(`✓ ${file}`);
}

// Maskable icon: same artwork on a full-bleed background with safe-zone padding.
execFileSync('convert', [
  '-background', '#0f1016', '-density', '300', svg,
  '-resize', '400x400',
  '-gravity', 'center', '-extent', '512x512',
  out('pwa-maskable-512x512.png'),
]);
console.log('✓ pwa-maskable-512x512.png');
