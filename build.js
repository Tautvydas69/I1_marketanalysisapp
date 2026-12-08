import {readFile,writeFile} from 'node:fs/promises';
const read=p=>readFile(new URL(p,import.meta.url),'utf8');
const [html,css,model,app]=await Promise.all(['index.html','styles.css','model.js','app.js'].map(read));
const bundled=html.replace('<link rel="stylesheet" href="styles.css">',()=>`<style>${css}</style>`).replace('<script type="module" src="app.js"></script>',()=>`<script type="module">${model.replaceAll('export ','')}\n${app.replace(/^import .*?;\n/,'')}</script>`);
await writeFile(new URL('gut-vs-data.html',import.meta.url),bundled);
console.log('Built gut-vs-data.html — open directly in a browser.');
