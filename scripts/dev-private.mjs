import { spawn } from 'node:child_process';
import path from 'node:path';

const viteBin = path.resolve(process.cwd(), 'node_modules/vite/bin/vite.js');

const child = spawn(process.execPath, [viteBin, '--host', '127.0.0.1', '--port', '5173'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    BIHARVERSE_PRIVATE_ASSETS: 'true',
  },
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
