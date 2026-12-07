// Claude Code SessionStart hook for this repo. What it prints becomes part
// of a new session's context, so the agent starts knowing where things stand.
//
// In cloud sessions it also installs dependencies first. It reads local
// files and git only, never the network, and it must never fail a session start.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = process.env.CLAUDE_PROJECT_DIR || path.resolve(import.meta.dirname, '..');
const remote = process.env.CLAUDE_CODE_REMOTE === 'true';
const sh = (cmd) => {
  try {
    return execSync(cmd, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
};
const out = [];

// 1. Dependencies (cloud only; local installs are left to Suzy).
let deps = fs.existsSync(path.join(root, 'node_modules', 'next')) ? 'installed' : 'missing (run npm ci)';
if (remote && deps !== 'installed') {
  try {
    execSync('npm ci --no-audit --no-fund', { cwd: root, stdio: ['ignore', 'ignore', 'inherit'], timeout: 280_000 });
    deps = 'installed by this hook (npm ci)';
  } catch {
    deps = 'npm ci FAILED: run it and read the error';
  }
}

// 2. Git state.
const branch = sh('git rev-parse --abbrev-ref HEAD') || 'unknown';
const commits = sh('git log --oneline -5');
const dirty = sh('git status --short');

// 3. Content state, read from content/.
const read = (f) => {
  try {
    return fs.readFileSync(path.join(root, f), 'utf8');
  } catch {
    return '';
  }
};
const photoPaths = [...read('content/photos.ts').matchAll(/'(\/img\/[^']+)'/g)].map((m) => m[1]);
const missing = photoPaths.filter((p) => !fs.existsSync(path.join(root, 'public', p)));
const projectsSrc = read('content/projects.ts');
const allProjects = [...projectsSrc.matchAll(/slug: '([^']+)'/g)].map((m) => m[1]);
const withPages = [...projectsSrc.matchAll(/slug: '([^']+)'[\s\S]*?(?=\n  \{ slug:|\n  \{\n|\n\];)/g)]
  .filter((m) => m[0].includes('page: {'))
  .map((m) => m[1]);

// 4. Is the Suzy AI plugin installed for this session's user?
const configDir = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
const suzyAi = fs.existsSync(path.join(configDir, 'plugins', 'cache', 'suzy-ai'));

out.push(
  '# Project briefing: YAN portfolio',
  '',
  'Suzy\'s interior-design portfolio, a static Next.js 16 site. Read CLAUDE.md (project rules) and README.md (structure) before changing anything.',
  '- Repo: https://github.com/suzycheung1115-lang/suzycheung1115-lang.github.io (push as suzycheung1115-lang)',
  '- Live: https://suzycheung1115-lang.github.io, deployed by .github/workflows/deploy.yml on every push to main',
  '- Design source: the "作品集 · 高奢排版方向" canvas, https://claude.ai/artifact/2dQB83JwXEz8eveLudV6Em',
  `- Session: ${remote ? 'cloud' : 'local'}; branch ${branch}; dependencies ${deps}`,
  `- Uncommitted changes: ${dirty ? dirty.split('\n').length + ' file(s)' : 'none'}`,
  '',
  'Recent commits:',
  commits || '(none)',
  '',
  `Projects: ${allProjects.length} in Selected Works. With their own page: ${withPages.join(', ') || 'none'}.`,
  `Photos: ${photoPaths.length - missing.length} of ${photoPaths.length} in place. ${missing.length ? 'Missing ones render as placeholders. Originals go in photos-src/, then npm run photos.' : ''}`,
  '',
  'Commands: npm run dev, npm run build (static output in out/), npm run typecheck, npm run photos.',
  '',
  suzyAi
    ? 'Suzy AI plugin: installed. Follow its standing instructions and skills.'
    : 'Suzy AI plugin: NOT installed for this session, so Suzy\'s standing instructions are missing. Tell Suzy. Fix: in the cloud environment\'s settings, list suzycheung-dot/suzy-ai under Repositories and use scripts/cloud-setup.sh as the setup script, then start a new session. Until then, read https://github.com/suzycheung-dot/suzy-ai/blob/main/AGENTS.md.',
);

process.stdout.write(out.join('\n') + '\n');
