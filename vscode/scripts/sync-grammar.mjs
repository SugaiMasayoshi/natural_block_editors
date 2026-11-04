// The grammar lives in ../grammar, shared with every editor; the extension
// can only ship what is inside its own folder, so it gets a copy.
import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('syntaxes', { recursive: true });
copyFileSync('../grammar/nblk.tmLanguage.json', 'syntaxes/nblk.tmLanguage.json');
