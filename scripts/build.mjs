import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=f=>readFile(path.join(root,f),'utf8');
const esc=s=>s.replace(/<\/script/gi,'<\\/script');
const htmlEsc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const [source,template,lib,core,worker,lang,...notices]=await Promise.all([
 read('src/index.html'), read('src/template.json'),
 read('node_modules/tesseract.js/dist/tesseract.min.js'),
 read('node_modules/tesseract.js-core/tesseract-core-lstm.wasm.js'),
 read('node_modules/tesseract.js/dist/worker.min.js'),
 readFile(path.join(root,'node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz')),
 read('node_modules/tesseract.js/LICENSE.md'),
 read('node_modules/tesseract.js-core/LICENSE'),
 read('node_modules/tesseract.js/dist/tesseract.min.js.LICENSE.txt'),
 read('node_modules/tesseract.js/dist/worker.min.js.LICENSE.txt')
]);
const substitutions=[
 ['/*__TEMPLATE__*/null',esc(JSON.stringify(JSON.parse(template)))],
 ['/*__OCR_LIB__*/',esc(lib)],
 ['/*__OCR_WORKER__*/""',esc(JSON.stringify(core+'\n'+worker))],
 ['/*__OCR_LANG__*/""',JSON.stringify(lang.toString('base64'))],
 ['__OCR_LICENSES__',htmlEsc(notices.join('\n\n'))]
];
let result=source;
for(const [marker,val] of substitutions){if(!result.includes(marker))throw Error('Missing build marker '+marker);result=result.replace(marker,()=>val)}
await mkdir(path.join(root,'dist'),{recursive:true});await writeFile(path.join(root,'dist/Reimbursement_Creator.html'),result);
console.log('Built dist/Reimbursement_Creator.html; '+Buffer.byteLength(result)+' bytes.');
