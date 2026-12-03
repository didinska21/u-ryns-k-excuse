import { mkdirSync, writeFileSync } from 'node:fs';

const line = "I read your three paragraphs at a seance and asked the spirits for help replying. The Ouija board spelled 'k,' then my dead grandmother moved the planchette to 'new phone who dis.'";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line, 'utf8');
console.log(line);
