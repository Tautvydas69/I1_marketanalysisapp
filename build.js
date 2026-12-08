import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
const read=p=>readFile(new URL(p,import.meta.url),'utf8');
const [html,css,model,app]=await Promise.all(['index.html','styles.css','model.js','app.js'].map(read));
const bundled=html.replace('<link rel="stylesheet" href="styles.css">',()=>`<style>${css}</style>`).replace('<script type="module" src="app.js"></script>',()=>`<script type="module">${model.replaceAll('export ','')}\n${app.replace(/^import .*?;\n/,'')}</script>`);
await writeFile(new URL('gut-vs-data.html',import.meta.url),bundled);
await mkdir(new URL('dist/',import.meta.url),{recursive:true});
await Promise.all(['index.html','styles.css','model.js','app.js','gut-vs-data.html'].map(p=>copyFile(new URL(p,import.meta.url),new URL(`dist/${p}`,import.meta.url))));
console.log('Built static website in dist/ for public hosting.');
console.log('Built gut-vs-data.html — open directly in a browser.');
