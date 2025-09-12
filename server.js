// Root server.js file for Render deployment
// This file imports and starts the backend server

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Change to backend directory
process.chdir(join(__dirname, 'backend'));

// Import and start the backend server
import('./backend/server.js').catch(err => {
  console.error('Failed to start backend server:', err);
  process.exit(1);
});
