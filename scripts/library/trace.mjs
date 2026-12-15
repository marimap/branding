// One-time import of the owner's illustration collection. No source artwork is overwritten.
// node scripts/library/trace.mjs <brand/icons> <legacy marimap/public/assets/images/icons>
import {readFileSync,readdirSync,writeFileSync,mkdirSync} from "node:fs"
import {join,extname,basename} from "node:path"
import {createHash} from "node:crypto"
import {execFileSync} from "node:child_process"
import sharp from "sharp"
import {SRC} from "../lib/paths.mjs"
const [dir,extra]=process.argv.slice(2)
if(!dir||!extra)throw Error('Provide both source directories')
const root=join(SRC,'pictograms')
const sha=b=>createHash("sha256").update(b).digest("hex")
const coll=new Intl.Collator('en',{numeric:true})
const files=readdirSync(dir).filter(s=>/\.(webp|png|jpg)$/i.test(s)).sort(coll.compare)
// Explicitly selected illustrations only. No logos, travel content or size variants.
const groups={
 wildlife:'crab dolphin fish lobster manta_ray mola_mola moray nudibranch octopus orca sea_sponge seahorse starfish tresher_shark turtle whale_shark whale',
 fieldwork:'artificial_reef coral_nursery kelp_monitoring lionfish_monitoring micro_fragmentation reef_monitoring_2 reef_monitoring seagrass_monitoring underwater_photography diver_multiple',
 habitat:'hard_coral kelp_forest marine_ecology soft_coral mangrove'
}
const renames={tresher_shark:'thresher-shark',mola_mola:'ocean-sunfish',
 fish:'reef-fish',moray:'moray-eel',micro_fragmentation:'microfragmentation',
 reef_monitoring_2:'diver-survey',diver_multiple:'dive-team'}
const selected=Object.entries(groups).flatMap(([k,v])=>v.split(' ').map(x=>[k,x]))
function trace(mask,w,h){
 const ppm=Buffer.concat([Buffer.from('P5\n'+w+' '+h+'\n255\n'),mask])
 const xml=execFileSync('potrace',['-s','-t','3','-O','0.35','-a','1','-o','-','-'],{input:ppm,maxBuffer:16000000}).toString()
 return [...xml.matchAll(/<path d="([^"]+)"/g)].map(m=>m[1].replace(/\s+/g,' ')).join(' ')
}
// Extract nested coverage contours. Absolute values are converted to ink levels in build.mjs.
async function vector(data,name){
 const {data:raw,info:{width:w,height:h}}=await sharp(data).ensureAlpha().raw().toBuffer({resolveWithObject:true})
 const n=w*h,level=Buffer.alloc(n)
 let lo=256,hi=0,ink=0

 const ramp=[0,44,82,125,158,182,211,245,256]
 for(let i=0;i<n;i++){
   const j=i*4
   if(raw[j+3]<112)continue
   const l=(2*raw[j]+5*raw[j+1]+raw[j+2])/8
   const k=9-ramp.findIndex(x=>l<x)
   level[i]=k
   lo=Math.min(lo,k);hi=Math.max(hi,k);ink++
 }
 if(!ink)throw Error('Empty source '+name)
 const layers=[]
 for(let k=lo;k<=hi;k++){
   let count=0
   const mask=Buffer.alloc(n,255)
   for(let i=0;i<n;i++)if(level[i]>=k){mask[i]=0;count++}
   if(count<4||layers.at(-1)?.count===count)continue
   const d=trace(mask,w,h)
   if(d)layers.push({d,count,k})
 }
 if(!layers.length)throw Error('Empty trace '+name)
 const solid=layers.filter((layer,i)=>layer.count-(layers[i+1]?.count??0)>ink*0.006)
 const picked=solid.length?solid:layers
 return {w,h,layers:picked.map(({d,k})=>[k,d])}
}
const catalog=[],known=new Map()
for(const [group,name] of selected){
 const items=files.filter(x=>basename(x,extname(x))===name)
 const origin=items.length?'brand/icons':'legacy-marimap'
 const src=items.length?dir:extra
 const source=items.find(s=>s.endsWith('.png'))||items.find(s=>s.endsWith('.webp'))||name+'.png'
 const raw=readFileSync(join(src,source)),hash=sha(raw)
 const inputs=(items.length?items:[source]).map(file=>({file,sha256:sha(readFileSync(join(src,file)))}))
 if(known.has(hash)){known.get(hash).inputs.push(...inputs);continue}
 const id=renames[name]||name.replaceAll('_','-')
 const ref={id,group,origin,source,inputs}
 const file=join(root,group,id+'.json')
 mkdirSync(join(root,group),{recursive:true})
 writeFileSync(file,JSON.stringify(await vector(raw,source))+'\n')
 catalog.push(ref);known.set(hash,ref)
 console.log(id)
}
writeFileSync(join(root,'originals.json'),JSON.stringify(catalog,null,2)+'\n')
