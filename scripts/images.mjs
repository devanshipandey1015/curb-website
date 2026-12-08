import {readdirSync,writeFileSync} from 'node:fs';
const files=readdirSync(new URL('../public/images/',import.meta.url)).filter(f=>!f.startsWith('.'));
writeFileSync(new URL('../src/data/images.ts',import.meta.url),`export const imageFiles: string[] = ${JSON.stringify(files)};\n`);
