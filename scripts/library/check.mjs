import {habitats,wildlife} from "../../src/pictograms/coastal.mjs"
import {guide} from "./guide.mjs"
import {readFileSync,readdirSync} from "node:fs"
import {join} from "node:path"
import {strict as assert} from "node:assert"
import {createHash} from "node:crypto"
import {rasterise} from "../lib/render.mjs"
import {ROOT,SRC} from "../lib/paths.mjs"
const dir=join(ROOT,'library')
const {items,colors}=JSON.parse(readFileSync(join(dir,'catalog.json')))
assert.equal(readFileSync(join(dir,'ICONS.md'),'utf8'),guide({items,colors}),'Rebuild the icon index')
const tokenDoc=JSON.parse(readFileSync(join(SRC,'tokens/colors.json')))
const allowed=new Set(Object.values(tokenDoc).flatMap(section=>Object.values(section).map(x=>x.$value)))
const seen=new Set(),assets=new Set(),hashes=new Map()
let png=0,svg=0
for(const x of items){
 assert(!seen.has(x.id)&&/^[a-z0-9-]+$/.test(x.id),x.id)
 seen.add(x.id)
 for(const [palette,pair] of Object.entries(colors)){
  const name=palette+'/'+x.group+'/'+x.id
  const path=name+'.svg',s=readFileSync(join(dir,path),'utf8')
  assert(!/<(?:image|script|foreignObject)|data:|href=|url\(/i.test(s),path)
  assert(s.includes('<path '),path)
  const paints=[...new Set(s.match(/#[a-fA-F0-9]{6}/g))]
  assert(paints.length===2&&paints.every(c=>pair.includes(c)&&allowed.has(c)),path+': '+paints)
  assets.add(path);svg++
  for(const px of x.sizes){
   const f=name+'-'+px+'.png',r=rasterise(s,{width:px})
   const data=readFileSync(join(dir,f))
   assert(r.width===px&&r.height===px&&data.equals(Buffer.from(r.png())),f)
   let covered=0,edge=0
   for(let j=3;j<r.pixels.length;j+=4){
    if(r.pixels[j]<24)continue
    const i=(j-3)/4
    if(i<px||i>=px*(px-1)||i%px===0||i%px===px-1)edge++
    covered++
   }
   assert(covered>0&&covered<px*px,f)
   if(px===256){
    assert.equal(edge,0,f+' touches boundary')
    const hash=createHash('sha256').update(data).digest('hex')
    assert(!hashes.has(hash),f+' duplicates '+hashes.get(hash))
    hashes.set(hash,f)
   }
   assets.add(f);png++
  }
 }
}
for(const p of readdirSync(dir,{recursive:true}).filter(x=>/\.(svg|png)$/.test(x)))assert(assets.has(p),'Unexpected output '+p)
const original=JSON.parse(readFileSync(join(SRC,'pictograms/originals.json')))
assert.deepEqual(new Set(items.filter(a=>a.kind==='illustration').map(a=>a.id)),new Set([...original.map(x=>x.id), ...Object.keys(habitats), ...Object.keys(wildlife)]))
const keys='sites map record down right plus minus sun moon calendar close arrow quad line pin branch layers flow file check expand shrink hex leaf report menu search office fish sat'.split(' ')
keys.forEach(k=>assert(seen.has(k),'Missing cycle icon '+k))
console.log('Verified',seen.size,'icons,',svg,'two-ink SVGs,',png,'PNG renders,',keys.length,'prototype keys')
