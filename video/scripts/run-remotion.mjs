import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const fallbackPath = path.join(currentDirectory, 'network-fallback.cjs');
const remotionBinary = path.join(
  currentDirectory,
  '..',
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'remotion.cmd' : 'remotion',
);

const extraArgs = [];
if (process.platform === 'linux') {
  const {default: chromium} = await import('@sparticuz/chromium');
  const executablePath = await chromium.executablePath();
  extraArgs.push(`--browser-executable=${executablePath}`);
}

const existingNodeOptions = process.env.NODE_OPTIONS?.trim();
const nodeOptions = [existingNodeOptions, `--require=${fallbackPath}`]
  .filter(Boolean)
  .join(' ');

const result = spawnSync(remotionBinary, [...process.argv.slice(2), ...extraArgs], {
  stdio: 'inherit',
  env: {...process.env, NODE_OPTIONS: nodeOptions},
});

if (result.error) {
  throw result.error;
}

process.exit(result.status ?? 1);
