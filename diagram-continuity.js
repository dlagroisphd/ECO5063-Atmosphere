// Append the new extension without changing the previous saved document.
// Standard template instructions are normalized only in the new cumulative copy.
const parse = xml => {
 const d=new DOMParser().parseFromString(xml,'application/xml');
 if(d.querySelector('parsererror'))throw Error('XML Draw.io invalide.');
 return d;
};
export async function graph(xml){
 const d=parse(xml);let model=d.documentElement;
 if(model.localName==='mxfile'){
  const pages=[...model.children].filter(x=>x.localName==='diagram');
  if(pages.length!==1)throw Error('La continuité exige une carte à une seule page Draw.io.');
  model=pages[0].querySelector('mxGraphModel');
  if(!model){const raw=atob(pages[0].textContent.trim());const bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));model=parse(decodeURIComponent(await new Response(stream).text())).documentElement;}
 }
 if(model.localName!=='mxGraphModel'||!model.querySelector('root'))throw Error('Structure Draw.io non reconnue.');
 return model;
}
const cell=e=>e?.localName==='mxCell'?e:e?.querySelector?.('mxCell');
const id=e=>e.getAttribute('id')||cell(e)?.getAttribute('id');
const num=(e,k)=>Number(e.getAttribute(k)||0);
const legendText='Ajoutez les concepts et les liens. Indiquez le mécanisme sur chaque flèche. Trait plein : mécanisme établi ; pointillé : relation hypothétique ou conditionnelle (à préciser).';
const plain=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/gi,' ').replace(/\s+/g,' ').trim();
const isTemplateLegend=e=>{
 const c=cell(e),k=id(e);
 return /^(?:s[23]_)?legend(?:_ext\d+)?$/.test(k||'')&&c?.getAttribute('vertex')==='1'&&c.getAttribute('parent')==='1'
 &&plain(e.getAttribute('label')||c.getAttribute('value'))===legendText;
};
function bounds(entries){
 const byId=new Map(entries.map(e=>[id(e),e]));let right=-Infinity,left=Infinity;
 function rectangle(e,seen=new Set()){
  const k=id(e),c=cell(e),g=c?.querySelector('mxGeometry');
  if(!g||c.getAttribute('vertex')!=='1'||seen.has(k))return null;
  let x=num(g,'x'),y=num(g,'y'),w=Math.abs(num(g,'width')),h=Math.abs(num(g,'height'));
  const parent=byId.get(c.getAttribute('parent'));
  if(parent&&cell(parent)?.getAttribute('vertex')==='1'){
   const p=rectangle(parent,new Set([...seen,k]));if(!p)return null;
   if(g.getAttribute('relative')==='1'){
    x*=p.w;y*=p.h;
    const off=[...g.children].find(q=>q.localName==='mxPoint'&&q.getAttribute('as')==='offset');
    if(off){x+=num(off,'x');y+=num(off,'y');}
   }
   x+=p.x;y+=p.y;
  }else if(g.getAttribute('relative')==='1')return null;
  return {x,y,w,h};
 }
 for(const e of entries){
  const c=cell(e),g=c?.querySelector('mxGeometry');if(!g)continue;
  const r=rectangle(e);if(r){left=Math.min(left,r.x);right=Math.max(right,r.x+r.w);}
  if(c.getAttribute('edge')!=='1')continue;
  const p=byId.get(c.getAttribute('parent')),o=p?rectangle(p):null;
  for(const point of g.querySelectorAll('mxPoint')){
   if(point.getAttribute('as')==='offset')continue;
   const x=num(point,'x')+(o?.x||0);
   left=Math.min(left,x);right=Math.max(right,x);
  }
 }
 return {left:Number.isFinite(left)?left:0,right:Number.isFinite(right)?right:0};
}
export async function extendDiagram(previous,extension,n){
 const base=await graph(previous), ext=await graph(extension), root=base.querySelector('root'), er=ext.querySelector('root');
 const existing=[...root.children], incoming=[...er.children].filter(e=>!isTemplateLegend(e));
 const used=new Set(existing.map(id));
 if(!used.has('1'))throw Error('Calque principal absent dans la carte précédente.');
 const start='s'+n+'_start';
 const startGeometry=cell(incoming.find(e=>id(e)===start))?.querySelector('mxGeometry');
 const firstStart=cell(existing.find(e=>id(e)==='start'))?.querySelector('mxGeometry');
 if(!startGeometry)throw Error('Concept initial absent du gabarit de la séance '+n+'.');
 // Align independent headers; append right of all existing content.
 const dx=Math.ceil((bounds(existing).right+160-bounds(incoming).left)/10)*10;
 const dy=(firstStart?num(firstStart,'y'):num(startGeometry,'y'))-num(startGeometry,'y');
 const map=new Map([['0','0'],['1','1']]);
 for(const e of incoming){const k=id(e);if(map.has(k))continue;let next=k,i=0;while(used.has(next))next=k+'_ext'+(++i);used.add(next);map.set(k,next);}
 for(const e of incoming){const k=id(e);if(['0','1'].includes(k))continue;const copy=root.ownerDocument.importNode(e,true),c=cell(copy);if(copy.hasAttribute('id'))copy.setAttribute('id',map.get(k));if(c.hasAttribute('id'))c.setAttribute('id',map.get(k));for(const attr of ['parent','source','target'])if(c.hasAttribute(attr)){const target=map.get(c.getAttribute(attr));if(!target)throw Error('Référence inconnue dans le gabarit.');c.setAttribute(attr,target);}const g=c.querySelector('mxGeometry');if(g&&c.getAttribute('parent')==='1'){if(c.getAttribute('vertex')==='1'&&g.getAttribute('relative')!=='1'){g.setAttribute('x',String(num(g,'x')+dx));g.setAttribute('y',String(num(g,'y')+dy));}if(c.getAttribute('edge')==='1')for(const p of g.querySelectorAll('mxPoint')){if(p.getAttribute('as')==='offset')continue;if(p.hasAttribute('x'))p.setAttribute('x',String(num(p,'x')+dx));if(p.hasAttribute('y'))p.setAttribute('y',String(num(p,'y')+dy));}}root.append(copy);}
 base.setAttribute('page','0');return new XMLSerializer().serializeToString(base);
}
