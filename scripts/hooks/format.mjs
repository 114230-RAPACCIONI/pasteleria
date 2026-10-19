#!/usr/bin/env node
/**
 * Hook PostToolUse (Edit|Write): formatea con Prettier el archivo que Claude acaba de tocar.
 * Lee el JSON del hook por stdin. Nunca falla ni bloquea: si algo no aplica, sale en silencio.
 * Solo usa la biblioteca estándar de Node y el prettier local del proyecto.
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

const FORMATTABLE = new Set(['.ts', '.tsx', '.js', '.mjs', '.json', '.css', '.html', '.md']);
const SKIP_DIRS = ['node_modules', 'dist', 'coverage', '.git'];

let raw = '';
process.stdin.setEncoding('utf8');
for await (const chunk of process.stdin) raw += chunk;

try {
  const input = JSON.parse(raw);
  const file = input?.tool_input?.file_path;
  if (typeof file !== 'string') process.exit(0);

  const project = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const absolute = path.resolve(file);
  const relative = path.relative(project, absolute);

  const outside = relative.startsWith('..') || path.isAbsolute(relative);
  const skipped = relative.split(path.sep).some((part) => SKIP_DIRS.includes(part));
  if (outside || skipped || !FORMATTABLE.has(path.extname(absolute))) process.exit(0);

  const prettier = path.join(project, 'node_modules', '.bin', 'prettier');
  if (!existsSync(prettier) || !existsSync(absolute)) process.exit(0);

  execFileSync(prettier, ['--write', '--log-level', 'silent', absolute], { stdio: 'ignore' });
} catch {
  // Un hook de formato nunca debe interrumpir el trabajo.
}
process.exit(0);
