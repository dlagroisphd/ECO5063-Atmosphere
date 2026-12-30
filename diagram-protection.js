import {graph} from './diagram-continuity.js?v=018';
import {isTutorMark,stripTutorMarks as stripForAnnotations} from './diagram-markup.js?v=018';
const cell=e=>e?.localName==='mxCell'?e:e?.querySelector('mxCell');
const id=e=>e.getAttribute('id')||cell(e)?.getAttribute('id');
const entries=m=>[...m.querySelector('root').children];
const content=e=>cell(e)?.hasAttribute('vertex')||cell(e)?.hasAttribute('edge')||!['0','1'].includes(id(e))&&cell(e)?.getAttribute('parent')!=='0';
const keys=['editable','movable','resizable','deletable','rotatable','bendable','disconnectable','cloneable','locked'];
const styleMap=s=>new Map(s.split(';').filter(Boolean).map(x=>{const i=x.indexOf('=');return i<0?[x,null]:[x.slice(0,i),x.slice(i+1)];}));
const styleString=m=>[...m].map(([k,v])=>v===null?k:k+'='+v).join(';')+';';
const serial=m=>new XMLSerializer().serializeToString(m);
function canonical(e){return JSON.stringify([e.localName,[...e.attributes].map(a=>[a.name,a.name==='style'?[...styleMap(a.value)].sort():a.value]).sort((a,b)=>a[0].localeCompare(b[0])),[...e.childNodes].filter(n=>n.nodeType===1||n.nodeType===3&&n.textContent.trim()).map(n=>n.nodeType===1?canonical(n):n.textContent)]);}
function index(model){
 const all=new Map();
 for(const e of entries(model)){const k=id(e);if(!k||all.has(k))throw Error('Identifiant Draw.io absent ou dupliqué.');all.set(k,e);}
 return all;
}
// A locked node does not lock the surrounding canvas. Guard the entire
// earlier section as well, using the coordinates of the active template.
function geometryNumber(e,k){
 const n=Number(e.getAttribute(k)||0);
 if(!Number.isFinite(n))throw Error('Coordonnée de carte invalide.');
 return n;
}
function geometryIndex(all){
 const memo=new Map();
 const point=(g,kind)=>[...g.children].find(p=>p.localName==='mxPoint'&&p.getAttribute('as')===kind);
 function rect(k,seen=new Set()){
  if(memo.has(k))return memo.get(k);
  if(seen.has(k))throw Error('Groupe de concepts invalide.');
  const c=cell(all.get(k)),g=c?.querySelector('mxGeometry');
  if(!g||c.getAttribute('vertex')!=='1')return null;
  let x=geometryNumber(g,'x'),y=geometryNumber(g,'y'),w=geometryNumber(g,'width'),h=geometryNumber(g,'height');
  const parent=c.getAttribute('parent'),pc=cell(all.get(parent));
  if(pc?.getAttribute('edge')==='1')return null; // edge labels checked against their edge below
  if(pc?.getAttribute('vertex')==='1'){
   const p=rect(parent,new Set([...seen,k]));if(!p)return null;
   if(g.getAttribute('relative')==='1'){x*=p.w;y*=p.h;const off=point(g,'offset');if(off){x+=geometryNumber(off,'x');y+=geometryNumber(off,'y');}}
   x+=p.x;y+=p.y;
  }else if(g.getAttribute('relative')==='1')return null;
  const r={x,y,w,h};memo.set(k,r);return r;
 }
 return {rect,point};
}
function sectionBoundary(old,all){
 if(!old)return null;
 const ids=index(old),n=[...ids.keys()].some(k=>/^s2_zone1(?:_ext[0-9]+)?$/.test(k))?3:2;
 const prefix='s'+n+'_';
 const zone=[...all.keys()].find(k=>k===prefix+'zone1'||k.startsWith(prefix+'zone1_ext'));
 if(!zone)throw Error('Repère de la séance active absent : contactez le tuteur.');
 const r=geometryIndex(all).rect(zone);
 if(!r)throw Error('Position de la séance active inconnue.');
 // Horizontal Atmosphere templates have a session heading; support the
 // older vertical test maps without granting access to the previous area.
 const horizontal=[...all.keys()].some(k=>k===prefix+'sessionHeading'||k.startsWith(prefix+'sessionHeading_ext'));
 return {n,axis:horizontal?'x':'y',cut:horizontal?r.x-80:r.y-15};
}
function validateSection(all,p){
 if(!p.section)return;
 const {n,axis,cut}=p.section,{rect,point}=geometryIndex(all),size=axis==='x'?'w':'h';
 const err=()=>{throw Error('Zone des séances précédentes verrouillée. Déplacez ou supprimez le concept/la flèche hors de cette zone et travaillez dans la séance '+n+'.');};
 const check=v=>{if(!Number.isFinite(v)||v<cut-0.01)err();};
 const edgeMemo=new Map();
 function edgeMin(k,seen=new Set()){
  if(edgeMemo.has(k))return edgeMemo.get(k);
  if(seen.has(k))err();
  const c=cell(all.get(k)),g=c?.querySelector('mxGeometry');
  if(!g)err();
  const parent=rect(c.getAttribute('parent')),o=parent?.[axis]||0;
  const values=[];
  for(const [attr,kind] of [['source','sourcePoint'],['target','targetPoint']]){
   const terminal=c.getAttribute(attr);
   if(terminal){
    if(p.inherited.has(terminal))err(); // no new student links to an older session
    const r=rect(terminal);
    if(r)values.push(r[axis]);
    else if(cell(all.get(terminal))?.getAttribute('edge')==='1')values.push(edgeMin(terminal,new Set([...seen,k])));
    else err();
   }else{
    const q=point(g,kind);if(!q)err();values.push(o+geometryNumber(q,axis));
   }
  }
  // Also protect the route of a connector, not just its endpoints.
  for(const q of g.querySelectorAll('mxPoint')){
   if(q.getAttribute('as')==='offset'||q.getAttribute('as')==='sourcePoint'&&c.hasAttribute('source')||q.getAttribute('as')==='targetPoint'&&c.hasAttribute('target'))continue;
   values.push(o+geometryNumber(q,axis));
  }
  const min=Math.min(...values);check(min);edgeMemo.set(k,min);return min;
 }
 for(const [k,e] of all){
  if(p.baseline.has(k))continue;
  const c=cell(e),g=c?.querySelector('mxGeometry');
  if(c?.getAttribute('edge')==='1'){edgeMin(k);continue;}
  if(c?.getAttribute('vertex')!=='1')continue;
  const r=rect(k);
  if(r){
   // Include the left/top extent of a rotated shape.
   const angle=(Number(styleMap(c.getAttribute('style')||'').get('rotation'))||0)*Math.PI/180;
   const extent=(Math.abs(Math.cos(angle))*r[size]+Math.abs(Math.sin(angle))*r[axis==='x'?'h':'w'])/2;
   check(r[axis]+r[size]/2-extent);
  }else{
   const parent=c.getAttribute('parent');
   if(cell(all.get(parent))?.getAttribute('edge')!=='1'||!g||p.inherited.has(parent))err();
   const off=point(g,'offset'),offset=off?geometryNumber(off,axis):0;
   check(edgeMin(parent)+Math.min(0,offset)-Math.abs(geometryNumber(g,axis==='x'?'width':'height'))/2);
  }
 }
}
// Every captain receives a fresh server-based guard. In session 1 previous=null:
// tutor marks are still protected; no ordinary concepts from this session are locked.
export async function protection(previous,current){
 const old=previous?await graph(previous):null,model=await graph(current),all=index(model);
 const inherited=new Set(old?entries(old).filter(content).map(id):[]);
 const section=sectionBoundary(old,all);
 const annotationIds=new Set([...all].filter(([,e])=>isTutorMark(e)).map(([k])=>k));
 // Include any child label or grouped content of the marks, recursively.
 const children=new Map();
 for(const [k,e] of all){const parent=cell(e)?.getAttribute('parent');if(!children.has(parent))children.set(parent,[]);children.get(parent).push(k);}
 const queue=[...annotationIds];
 for(let i=0;i<queue.length;i++)for(const k of children.get(queue[i])||[])if(!annotationIds.has(k)){annotationIds.add(k);queue.push(k);}
 const baseline=new Map([...all].filter(([k])=>inherited.has(k)||annotationIds.has(k)).map(([k,e])=>[k,e.cloneNode(true)]));
 // Preserve ancestors, including layers, so a mark cannot be indirectly moved,
 // hidden, removed or regrouped. The ordinary main layer remains editable.
 const annotationAncestors=new Set(annotationIds);
 for(const k of annotationIds){let p=cell(all.get(k))?.getAttribute('parent');while(p&&p!=='0'&&all.has(p)&&!annotationAncestors.has(p)){annotationAncestors.add(p);p=cell(all.get(p))?.getAttribute('parent');}}
 for(const e of baseline.values()){let p=cell(e)?.getAttribute('parent');while(p&&p!=='0'&&all.has(p)&&!baseline.has(p)){const a=all.get(p);baseline.set(p,a.cloneNode(true));p=cell(a)?.getAttribute('parent');}}
 const locked=new Set([...baseline].filter(([,e])=>content(e)).map(([k])=>k));
 // The flags only exist in the captain's local editor. Saving strips them.
 for(const [k,e] of all){if(!locked.has(k))continue;const c=cell(e),s=styleMap(c.getAttribute('style')||'');for(const key of keys)s.set(key,key==='locked'?'1':'0');c.setAttribute('style',styleString(s));}
 return {baseline,locked,inherited,section,annotationIds,annotationAncestors,xml:locked.size?serial(model):current};
}
export async function validateProtected(xml,p){
 const model=await graph(xml),all=index(model);
 const message=(k,missing=false)=>p.annotationAncestors?.has(k)
   ? 'Annotation du tuteur '+(missing?'supprimée':'modifiée')+' — annulez cette modification dans Draw.io (Ctrl+Z).'
   : (missing?'Élément antérieur supprimé : ':'Modification d’un élément protégé : ')+k;
 for(const [k,original] of p.baseline){
  const e=all.get(k);if(!e)throw Error(message(k,true));
  if(p.locked.has(k)){
   const c=cell(e),o=cell(original),s=styleMap(c.getAttribute('style')||''),before=styleMap(o.getAttribute('style')||'');
   for(const key of keys){if(before.has(key))s.set(key,before.get(key));else s.delete(key);}
   if(s.size||o.hasAttribute('style'))c.setAttribute('style',s.size?styleString(s):'');else c.removeAttribute('style');
  }
  if(canonical(e)!==canonical(original))throw Error(message(k));
 }
 for(const [k,e] of all){
  if(!p.baseline.has(k)&&p.locked.has(cell(e)?.getAttribute('parent')))throw Error('Ajout dans un groupe protégé interdit. Créez le concept à l’extérieur du groupe.');
  if(isTutorMark(e)&&!p.annotationIds?.has(k))throw Error('Seul le tuteur peut ajouter une annotation dédiée. Annulez cet ajout (Ctrl+Z).');
 }
 validateSection(all,p);
 return p.locked.size?serial(model):xml;
}

// In annotation-only mode every ordinary cell is protected, not the marks.
// Validate the scientific content against the exact starting snapshot; only
// the extracted marks are ever committed by this editor.
export async function annotationProtection(current){
 const model=await graph(current),base=await graph(await stripForAnnotations(current)),all=index(model),baseline=index(base);
 const locked=new Set([...baseline].filter(([,e])=>content(e)).map(([k])=>k));
 for(const k of locked){const c=cell(all.get(k)),s=styleMap(c.getAttribute('style')||'');for(const key of keys)s.set(key,key==='locked'?'1':'0');c.setAttribute('style',styleString(s));}
 return {baseline,locked,xml:serial(model),annotationOnly:true};
}
export async function validateAnnotationOnly(xml,p){
 const model=await graph(xml),all=index(model);
 for(const k of p.locked){
  const e=all.get(k);if(!e)throw Error('Concept supprimé : annulez cette modification (Ctrl+Z).');
  const c=cell(e),o=cell(p.baseline.get(k)),s=styleMap(c.getAttribute('style')||''),before=styleMap(o.getAttribute('style')||'');
  for(const key of keys){if(before.has(key))s.set(key,before.get(key));else s.delete(key);}
  if(s.size||o.hasAttribute('style'))c.setAttribute('style',s.size?styleString(s):'');else c.removeAttribute('style');
 }
 const base=index(await graph(await stripForAnnotations(serial(model))));
 if(base.size!==p.baseline.size||[...p.baseline].some(([k,e])=>!base.has(k)||canonical(e)!==canonical(base.get(k))))throw Error('Mode annotations : seuls les repères du tuteur sont modifiables. Annulez les changements aux concepts ou flèches (Ctrl+Z).');
 return serial(model);
}
