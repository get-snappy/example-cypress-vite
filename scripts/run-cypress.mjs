import { spawn } from 'node:child_process';

const server = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', '4176', '--strictPort'], {
  stdio: 'inherit',
});

async function waitForServer(url, timeoutMs = 15_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // keep waiting
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

try {
  await waitForServer('http://127.0.0.1:4176');
  const cy = spawn('npx', ['cypress', 'run', '--headless'], { stdio: 'inherit' });
  const exitCode = await new Promise((resolve) => cy.on('exit', resolve));
  server.kill('SIGTERM');
  process.exit(exitCode ?? 1);
} catch (err) {
  server.kill('SIGTERM');
  console.error(err);
  process.exit(1);
}
