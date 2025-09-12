// Root server.js file for Render deployment
// This file imports and starts the backend server

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Import and start the backend server from the correct path
import('./backend/server.js').catch(err => {
  console.error('Failed to start backend server:', err);
  process.exit(1);
});
