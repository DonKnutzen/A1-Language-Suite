#!/usr/bin/env node
/* Rebuilds spanisch/service-worker.js ASSETS and CACHE from the assets referenced in spanisch/index.html. */
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'..','spanisch');
const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
const refs=[...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(m=>m[1]).filter(u=>!/^(?:https?:|data:|\.\.\/$)/.test(u)&&!u.endsWith('/')&&u!=='../');
const assets=['./','./index.html','./manifest.json',...refs.filter(u=>u!=='manifest.json').map(u=>u.startsWith('../')?u:'./'+u)];
const unique=[...new Set(assets)];
const stamp=(html.match(/app\.js\?v=([\w.-]+)/)||[])[1]||'dev';
const sw=fs.readFileSync(path.join(dir,'service-worker.js'),'utf8')
  .replace(/^const CACHE=.*$/m,`const CACHE="spanisch-a1-${stamp}";`)
  .replace(/^const ASSETS=.*$/m,`const ASSETS=${JSON.stringify(unique)};`);
fs.writeFileSync(path.join(dir,'service-worker.js'),sw);
console.log(`spanisch service worker: ${unique.length} assets, cache spanisch-a1-${stamp}`);
