import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// The server root (one level up from utils/), so env loading works no matter
// which directory the process was started from.
const serverRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Load the first file that exists. Real environment variables (Render, Docker,
// CI) always win, so a missing file in production is expected and harmless.
for (const file of ['.env.local', '.env']) {
  const fullPath = path.join(serverRoot, file);
  if (fs.existsSync(fullPath)) {
    dotenv.config({ path: fullPath });
    break;
  }
}
