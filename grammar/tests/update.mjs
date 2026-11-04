import { writeFileSync } from 'node:fs';

import { expectedPath, shapes } from './shapes.mjs';

writeFileSync(expectedPath, shapes);
console.log(`wrote ${expectedPath.pathname}`);
