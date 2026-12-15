import { strict as assert } from 'node:assert'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { ROOT } from '../lib/paths.mjs'

const read = file => readFileSync(join(ROOT, file), 'utf8')
const tokens = JSON.parse(read('src/tokens/colors.json'))
const css = read('design/foundation.css')
const demo = read('design/index.html')
const docs = read('design/README.md')
const loading = read('design/loading.css')
const {items} = JSON.parse(read('library/catalog.json'))
const values = role => [...css.matchAll(new RegExp('--mm-'+role+': (#[a-f0-9]{6});','g'))].map(m=>m[1])
const {brand,ground,accent} = tokens

assert.deepEqual(values('action'), [brand.blue.$value,accent.seaglass.$value])
assert.deepEqual(values('on-action'), [brand.white.$value,ground.abyss.$value])
assert.deepEqual(values('surface'), [brand.white.$value,ground.trench.$value])
assert.deepEqual(values('page'), [ground.mist.$value,ground.sand.$value,ground.abyss.$value])
assert.deepEqual(values('text'), [accent.ink.$value,ground.mist.$value])
function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map(c=>parseInt(c,16)/255)
  const [r,g,b] = channels.map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4)
  return .2126*r + .7152*g + .0722*b
}
function contrast(a,b,min) {
  const [dark,light] = [luminance(a),luminance(b)].sort((x,y)=>x-y)
  assert((light+.05)/(dark+.05)>=min, a+' and '+b+' below '+min)
}
for (const theme of [0,1]) {
  const value = role => values(role)[theme]
  contrast(value('action'),value('on-action'),4.5)
  const pages = theme ? values('page').slice(-1) : values('page').slice(0,2)
  for(const background of [...pages,value('surface')]) {
    for(const role of ['text','muted','highlight']) contrast(value(role),background,4.5)
    for(const role of ['focus','control-line']) contrast(value(role),background,3)
  }
}
for(const match of css.matchAll(/url\("([^"]+)"\)/g)) assert(existsSync(join(ROOT,'design',match[1])))
const mark = demo.match(/<svg [^>]+>[\s\S]*?<\/svg>/)[0]
assert(docs.includes(mark),'Documented loader differs from preview')
assert.equal(mark.match(/<polygon /g).length,7)
assert(!loading.includes('infinite'))
assert(loading.includes('prefers-reduced-motion: no-preference'))
assert(demo.includes('3 of '+items.filter(i=>i.group==='habitat').length+' habitat illustrations'))
for(const id of ['fringing-reef','seagrass-meadow','mangrove']) {
  assert(items.some(x=>x.id===id && x.group==='habitat' && x.kind==='illustration'))
  for(const variant of ['lagoon','white']) assert(existsSync(join(ROOT,'library',variant,'habitat',id+'.svg')))
}
console.log('Verified brand roles, foreground contrast, fonts, loader example and habitat references.')
