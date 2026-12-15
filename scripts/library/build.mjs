import {habitats,wildlife,paintPlate} from "../../src/pictograms/coastal.mjs"
import {guide} from "./guide.mjs"
import {readFileSync, writeFileSync, mkdirSync} from "node:fs"
import {join} from "node:path"
import {ROOT,SRC} from "../lib/paths.mjs"
import {rasterise} from "../lib/render.mjs"
import {families} from "../../src/pictograms/symbols.mjs"
const read=path=>JSON.parse(readFileSync(path,'utf8'))
const {brand,accent}=read(join(SRC,'tokens/colors.json'))
const blue=brand.blue.$value,light=brand['blue-light'].$value,navy=brand.navy.$value
const colors={blue:[blue,light],navy:[navy,blue],white:[brand.white.$value,light],lagoon:[navy,accent.seaglass.$value]}
const lib=join(ROOT,'library')
const vectorRoot=join(SRC,'pictograms')
const items=[]
function save(dest,bytes){
 const path=join(lib,dest)
 mkdirSync(join(path,'..'),{recursive:true})
 writeFileSync(path,bytes)
}
function emit(id,group,kind,paint){
 const prefix=group+'/'+id, label=id.replaceAll('-',' ')
 if(items.some(x=>x.id===id))throw Error('Repeated id '+id)
 const sizes=kind==='symbol'?[24,48,64,256,1024]:[64,256,1024]
 items.push({id,label,group,kind,sizes})
 for(const [variant,palette] of Object.entries(colors)){
   const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32"><title>${label}</title>${paint(...palette)}</svg>\n`
   save(`${variant}/${prefix}.svg`,svg)
   for(const px of sizes)save(`${variant}/${prefix}-${px}.png`,rasterise(svg,{width:px}).png())
 }
}
for(const [group,entries] of Object.entries(families)){
 for(const [id,parts] of Object.entries(entries)){
  emit(id,group,'symbol',(ink,companion)=>parts.map((d,i)=>{
   if(!d)return ''
   const color=i%2?companion:ink
   const attr=i<2?`stroke="${color}" fill="none" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"`:`fill="${color}"`
   return `<path ${attr} d="${d}"/>`
  }).join(''))
 }
}
for(const {id,group} of read(join(vectorRoot,'originals.json'))){
 // Keep the original trace for provenance. Its stable public ID now uses the new plate.
 if(group==='habitat'&&id==='mangrove')continue
 const {w,h,layers}=read(join(vectorRoot,group,id+'.json'))
 const scale=3/Math.max(w,h)
 const transform=`translate(${16-5*w*scale} ${16+5*h*scale}) scale(${scale} -${scale})`
 emit(id,group,'illustration',(ink,companion)=>{
  const geometry=layers.map(([,d],i)=>{
    const t=i/(layers.length-1||1)
    const attr=i===0||t===1?'':` fill-opacity="${Math.min(.86,.12+.66*t).toFixed(2)}"`
    return `<path fill="${i||layers.length===1?ink:companion}"${attr} d="${d}"/>`
  }).join('')
  return `<g transform="${transform}">${geometry}</g>`
 })
}
for(const [group,plates] of Object.entries({habitat:habitats,wildlife})){
 for(const [id,plate] of Object.entries(plates)){
  emit(id,group,'illustration',(a,b)=>paintPlate(plate,a,b))
 }
}
const manifest={colors,svg:'{variant}/{group}/{id}.svg',png:'{variant}/{group}/{id}-{size}.png',items}
save('ICONS.md',guide(manifest))
save('catalog.json',JSON.stringify(manifest,null,2)+'\n')
const template=readFileSync(join(ROOT,'scripts/library/catalog.html'),'utf8')
save('index.html',template.replace('/*CATALOG*/',JSON.stringify(manifest)))
console.log(items.length+' distinct icons in '+Object.keys(colors).length+' palettes')
