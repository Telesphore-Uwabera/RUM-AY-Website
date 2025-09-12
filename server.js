// Root server.js file for Render deployment
// This file redirects to the backend server

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { spawn } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Change to backend directory and start the server
process.chdir(join(__dirname, 'backend'));

// Start the backend server
const server = spawn('node', ['server.js'], {
  stdio: 'inherit',
  cwd: join(__dirname, 'backend')
});

server.on('error', (err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

server.on('exit', (code) => {
  console.log(`Server exited with code ${code}`);
  process.exit(code);
});
