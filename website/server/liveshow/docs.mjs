import { readFileSync } from 'node:fs';

// Read the installed package's generated documentation, never a maintained copy.
export const index=JSON.parse(readFileSync(new URL(import.meta.resolve('visdelta/docs/index.json')),'utf8'));
export const sections=index.documents.filter(document=>document.source).flatMap(document=>
  readFileSync(new URL(import.meta.resolve(document.path)),'utf8').split(/(?=^#{1,4} )/m)
    .map((text,index)=>({id:`${document.path}:${index}`,title:text.split('\n')[0],text,source:document.path})));
