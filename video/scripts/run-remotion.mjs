import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import chromium from '@sparticuz/chromium';

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const fallbackPath = path.join(currentDirectory, 'network-fallback.cjs');
const executablePath = await chromium.executablePath();
const remotionBinary = path.join(
  currentDirectory,
  '..',
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'remotion.cmd' : 'remotion',
);

const existingNodeOptions = process.env.NODE_OPTIONS?.trim();
const nodeOptions = [existingNodeOptions, `--require=${fallbackPath}`]
  .filter(Boolean)
  .join(' ');

const result = spawnSync(
  remotionBinary,
  [...process.argv.slice(2), `--browser-executable=${executablePath}`],
  {
    stdio: 'inherit',
    env: {...process.env, NODE_OPTIONS: nodeOptions},
  },
);

if (result.error) {
  throw result.error;
}

process.exit(result.status ?? 1);

