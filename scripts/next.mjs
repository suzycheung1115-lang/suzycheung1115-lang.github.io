// Runs `next <command>` with webpack.
//
// On Windows, Application Control on this PC blocks Next's native compiler
// (a downloaded .node file), and Next 16 fails to find its WebAssembly
// fallback on Windows by itself. This points it at the installed
// @next/swc-wasm-nodejs package. Turbopack needs the native compiler, so every
// environment uses webpack, which keeps local and CI builds the same.
import { spawn } from 'node:child_process';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const [command, ...rest] = process.argv.slice(2);
const env = { ...process.env };

if (process.platform === 'win32' && !env.NEXT_TEST_WASM_DIR) {
  env.NEXT_TEST_WASM_DIR = path.join(root, 'node_modules', '@next', 'swc-wasm-nodejs');
}

const nextBin = path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next');
const child = spawn(process.execPath, [nextBin, command, '--webpack', ...rest], { stdio: 'inherit', env, cwd: root });
child.on('exit', (code) => process.exit(code ?? 1));
