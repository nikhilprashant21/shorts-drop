const fs=require('fs');
const {mathjax}=require('mathjax-full/js/mathjax.js');const {TeX}=require('mathjax-full/js/input/tex.js');const {SVG}=require('mathjax-full/js/output/svg.js');const {liteAdaptor}=require('mathjax-full/js/adaptors/liteAdaptor.js');const {RegisterHTMLHandler}=require('mathjax-full/js/handlers/html.js');const {AllPackages}=require('mathjax-full/js/input/tex/AllPackages.js');
const ad=liteAdaptor();RegisterHTMLHandler(ad);
const doc=mathjax.document('',{InputJax:new TeX({packages:AllPackages}),OutputJax:new SVG({fontCache:'none'})});
const F=JSON.parse(fs.readFileSync('episode.json')).formulas;
for(const[k,v]of Object.entries(F)){const n=doc.convert(v,{display:true});let s=ad.innerHTML(n);s=s.replace(/currentColor/g,'#1b1712');fs.writeFileSync('tex/'+k+'.svg',s);}
console.log('ok');
