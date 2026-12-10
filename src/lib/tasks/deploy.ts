import { execFileSync } from 'node:child_process';
import { cpSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const STATIC_REPO = '../greatbacon.github.io';
const BUILD_DIR = 'build';
// everything else in the Pages repo is replaced by the build on each deploy
const KEEP = ['.git', 'CNAME'];

const run = (cmd: string, args: string[]) => execFileSync(cmd, args, { stdio: 'inherit' });
const git = (...args: string[]) => run('git', ['-C', STATIC_REPO, ...args]);
const gitOutput = (...args: string[]) =>
	execFileSync('git', ['-C', STATIC_REPO, ...args], { encoding: 'utf8' }).trim();

const origin = gitOutput('remote', 'get-url', 'origin');
if (!/greatbacon\/greatbacon\.github\.io(\.git)?$/.test(origin)) {
	throw new Error(`${STATIC_REPO} points at ${origin}`);
}

const dirty = gitOutput('status', '--porcelain', '--ignored');
if (dirty) {
	throw new Error(`${STATIC_REPO} has uncommitted, untracked or ignored files:\n${dirty}`);
}

rmSync(BUILD_DIR, { recursive: true, force: true });
run('npm', ['run', 'build']);

git('pull');
for (const name of readdirSync(STATIC_REPO)) {
	if (!KEEP.includes(name)) rmSync(join(STATIC_REPO, name), { recursive: true, force: true });
}
cpSync(BUILD_DIR, STATIC_REPO, { recursive: true });
git('add', '--all');
git('commit', '-m', `new deploy ${Date.now()}`);
git('push');
