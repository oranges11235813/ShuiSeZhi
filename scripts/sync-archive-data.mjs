import { readFile, writeFile } from 'node:fs/promises';

const source = new URL('../data/traditional-colors.json', import.meta.url);
const target = new URL('../data/traditional-colors.js', import.meta.url);
const data = JSON.parse(await readFile(source, 'utf8'));
const banner = '/* Generated fallback mirror for file:// preview. Canonical data lives in traditional-colors.json. */\n';
await writeFile(target, banner + 'window.SHUI_SE_TRADITIONAL_COLORS = ' + JSON.stringify(data) + ';\n', 'utf8');
console.log('Synced traditional-colors.js from traditional-colors.json (' + data.colors.length + ' colours).');

