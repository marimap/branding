import {productSymbols} from './product-symbols.mjs'
import {fieldSymbols} from './field-symbols.mjs'
// 32-unit optical grid. Ink, companion stroke, optional ink fill, companion fill.
// Rounded endpoints, small survey stations and a shallow swell tie the controls to the field set.
const wave='M3 25q3-3 7 0t7 0t7 0q3 2 5 0'
const dot=(x,y,r=2)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`
const box='M8 4h16q4 0 4 4v16q0 4-4 4H8q-4 0-4-4V8q0-4 4-4Z'
const leaf='M16 14Q6 16 5 6q9-1 11 8ZM16 14q0-11 11-11-1 10-11 11Z'
const coral='M16 25V10m0 9-7-5V8m0 6-5-3V7m12 9 7-5V6m0 5 5-2V5m-12 8-4-5V4m4 6 3-4V3'
const fish='M3 16C8 8 17 6 23 14l6-4v12l-6-4C17 26 8 24 3 16Z'
const frame='M4 11V7q0-3 3-3h4m10 0h4q3 0 3 3v4m0 10v4q0 3-3 3h-4m-10 0H7q-3 0-3-3v-4'
const page='M8 3h11l7 7v16q0 3-3 3H8q-3 0-3-3V6q0-3 3-3Zm11 0v7h7'
const hex='M16 2 28 9v14l-12 7-12-7V9Z'
const cam='M4 9h6l2-4h8l2 4h5q2 0 2 3v12q0 3-3 3H6q-3 0-3-3V12q0-3 1-3Z'
export const families={
 ...productSymbols,
 navigation:{
  sites:['M5 26h22M7 21l5-6 6 4 7-10','M5 8a4 4 0 1 1 8 0c0 3-4 7-4 7S5 11 5 8Z',dot(9,8,1.35),dot(25,9,2.4)],
  map:['M3 8l9-4 8 4 9-4v20l-9 4-8-4-9 4ZM12 4v20m8-16v20','M6 17c5-7 11 5 20-5'],
  calendar:[box+'M4 12h24M10 3v5m12-5v5','M9 21q3-5 7-2t7-2'],
  report:['M5 5v21h23M10 21v-4m7 4v-8m7 8v-5','M9 11c7-8 9 4 18-6'],
  office:['M4 28h24M7 27V6l12-3v24m0-16 7 3v13M12 10h2m-2 5h2m-2 5h2','M4 28q4-3 8 0t8 0t8 0'],
  network:['M10 10l10 3m-9 9 10-6M7 12l1 7',dot(7,8,4)+dot(24,14,4)+dot(9,24,4)],
  portfolio:['M3 11q0-3 3-3h20q3 0 3 3v13q0 3-3 3H6q-3 0-3-3ZM11 8V5q0-2 2-2h6q2 0 2 2v3','M3 14q13 10 26 0M16 17v4'],
  layers:['M3 11 16 4l13 7-13 7ZM3 21l13 7 13-7','M3 16l13 7 13-7'],
  pin:['M26 13c0 7-10 16-10 16S6 20 6 13a10 10 0 1 1 20 0Z',dot(16,13,4)],
  hex:[hex,'M4 9l12 7 12-7M16 16v14','',dot(16,16,2.5)],
  overview:[box,'M4 17h24M14 4v13M9 23q3-3 7 0t7 0'],
  library:['M4 7q6-3 12 1 6-4 12-1v19q-6-3-12 1-6-4-12-1ZM16 8v19','M8 13h4m-4 5h4m8-5h4m-4 5h4'],
 },
 controls:{
  plus:['M5 16h22','M16 5v22'],minus:['M6 16h20','',dot(6,16,1.65),dot(26,16,1.65)],
  arrow:['M4 16h23','M18 7l9 9-9 9'],right:['M11 6l10 10-10 10','', '',dot(11,6,1.5)],
  down:['M6 11l10 10 10-10','','',dot(6,11,1.5)],
  close:['M7 7l18 18','M25 7 7 25'],check:['M4 17l8 8L28 7','','',dot(28,7,2)],
  menu:['M4 8h24M4 24h24','M4 16h15','',dot(26,16,2)],
  search:[dot(14,14,10)+'M21 21l7 7','M9 16q2-3 5-1t5-1'],
  expand:['M5 13V5h8m6 22h8v-8','M5 19v8h8m6-22h8v8'],
  shrink:['M12 4v8H4m16 16v-8h8','M4 20h8v8m8-24v8h8'],
  sun:[dot(16,16,6),'M16 3v3m0 20v3M3 16h3m20 0h3M7 7l2 2m14 14 2 2M7 25l2-2M23 9l2-2'],
  moon:['M27 21A12 12 0 0 1 11 5a12 12 0 1 0 16 16Z','M22 4v8m-4-4h8'],
  file:[page,'M10 17h11m-11 5h7'],
  record:['M24 18v7q0 3-3 3H7q-3 0-3-3V9q0-3 3-3h9','M12 16 24 4q2-2 4 0t0 4L16 20l-6 2Z'],
  upload:['M4 21v4q0 3 3 3h18q3 0 3-3v-4','M16 21V4m-7 7 7-7 7 7'],
  download:['M4 22v3q0 3 3 3h18q3 0 3-3v-3','M16 4v16m-7-7 7 7 7-7'],
  undo:['M5 12h14a8 8 0 0 1 0 16h-5','M12 5l-7 7 7 7'],
  filter:['M4 9h6m7 0h11M4 23h12m7 0h5',dot(13,9,3)+dot(19,23,3)],
 },
 surveys:{
  fish:[fish,'M13 10q5 6 0 12',dot(9,15,1.45)],
  leaf:['M5 24C1 7 18 7 27 4c0 15-6 25-22 20Z','M4 28Q10 19 21 11M13 18v-6m0 6 7 1'],
  quad:[box+'M4 12h24M4 20h24M12 4v24m8-24v24','', '',dot(16,16,2.4)],
  line:['M6 22 22 6l5 5-16 16Z','M11 17l3 3m2-8 3 3m2-8 3 3'],
  branch:['M8 26V6M8 21c0-7 15-1 15-13',dot(8,5,2.5)+dot(8,26,2.5)+dot(23,6,2.5)],
  flow:['M6 9h14q6 0 6 7t-6 7H8','M11 4 6 9l5 5', '',dot(6,23,3)],
  sat:['M13 10l9 9-5 5-9-9ZM12 9 6 3 2 7l6 6m14 7 6 6-4 4-6-6','M20 9q3 0 3 3m-3-9q9 0 9 9M9 24l-4 4'],
  transect:['M5 25 27 7M4 20l6 8M22 4l6 7','M11 16l4 5m2-10 4 5', '',dot(16,16,2.4)],
  bathymetry:['M3 8q3-3 7 0t7 0t7 0q3 2 5 0M3 28q6 0 10-5t8-4 8-5','M8 13v9m-3-3 3 3 3-3'],
  'repeat-visit':['M4 15a12 12 0 0 1 22-5l1 2m1 5A12 12 0 0 1 6 22l-1-2','M27 5v7h-7M5 27v-7h7', '',dot(16,16,2)],
  'sample-frame':[frame,'M11 12h10v9H11z',dot(16,16.5,1.7)],
  'sensor-logger':['M9 11h14v16q0 2-2 2H11q-2 0-2-2ZM13 16h6M16 11V9','M11 8q5-4 10 0M6 6q10-8 20 0',dot(16,23,2)],
  'water-sample':['M10 4h12M12 4v9L5 24q-2 5 4 5h14q6 0 4-5l-7-11V4','M9 19q3-2 7 0t7 0','',dot(17,24,1.6)],
  'species-lookup':[dot(13,13,10)+'M20 20l8 8','M6 13q5-7 11-1l3-2v6l-3-2q-6 6-11-1Z'],
  'core-sample':['M11 3h10v20l-5 6-5-6ZM8 3h16','M11 10h10m-10 6h10m-10 6h10'],
  'survey-plan':[hex,'M9 19l5-8 8 7',dot(9,19,1.8)+dot(14,11,1.8)+dot(22,18,1.8)],
  'plot-census':['M4 12 16 6l12 6v10l-12 6-12-6ZM16 28v-8','M10 15v4m6-8v4m6-1v4'],
  'belt-transect':['M4 20 20 4l8 8-16 16ZM8 24l16-16','M4 14l5 5M14 4l5 5M13 21l4 4M23 11l4 4'],
  'edna':['M9 4q-5 8 7 12t7 12M23 4q5 8-7 12T9 28','M9 7h14m-12 5h10M9 25h14m-12-5h10'],
  'stem-diameter':['M11 3v26M21 3v26M5 10h22v12H5Z','M9 10v5m5-5v3m5-3v5m4-5v3'],
  'canopy-cover':['M16 28V18m0 4-6-5m6 5 6-5','M10 19q-10-2-5-10 2-3 6-2 5-9 10 0 7-1 7 6 0 5-5 6'],
  'bleaching-check':['M13 27V12m0 9-7-5v-6m7 6 5-5V5m-5 10-3-7V4','M23 6v13a5 5 0 1 0 4 0V6q-2-3-4 0Z','',dot(25,23,1.8)],
  'tide-gauge':['M12 24V4h8v20M12 9h4m-4 5h6m-6 5h4',wave],
 },

 ...fieldSymbols,
 imagery:{
  camera:[cam,dot(16,17,5),'',dot(25,12,1.4)],
  'photoquadrat':[frame,dot(16,16,7),dot(16,16,2),''],
  'point-label':[frame+'M16 8v4m8 4h-4m-4 8v-4m-8-4h4',dot(16,16,3)],
  'semantic-mask':[frame,'M7 20Q9 9 15 12t9-3','', 'M7 23q4-10 9-8t9-2v11H7Z'],
  'instance-mask':[frame,dot(12,13,4)+dot(21,19,4)],
  polygon:['M7 9 22 5l5 15-12 8L4 20Z','', '',dot(7,9)+dot(22,5)+dot(27,20)+dot(15,28)+dot(4,20)],
  brush:['M10 16 24 3q5-2 5 4L17 21ZM10 16q-6 0-5 6 0 4-2 6 14 1 14-7','M7 24q4 0 5-3'],
  eraser:['M5 16 17 4q2-2 4 0l7 7L13 26H9l-5-6q-1-2 1-4Z','M10 11l10 9m-6 6h14'],
  'positive-click':[dot(16,16,12),'M10 16h12m-6-6v12'],
  'negative-click':[dot(16,16,12),'M10 16h12'],
  'assisted-label':['M4 8v16q0 4 4 4h16M8 22l4-7 6 3 5-4','M22 3q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6Z','',dot(12,15)+dot(18,18)],
  'batch-label':['M3 10v15q0 4 4 4h15M9 4h18v18H9Z','M13 13l4 4 6-8'],
  'visibility':['M2 16q14-21 28 0-14 21-28 0Z',dot(16,16,5)],
  'split-view':[box+'M16 4v24','M8 21l4-7m8 4 4-7'],
  'label-review':[dot(14,14,10)+'M21 21l7 7','M9 14l4 4 6-8'],
  'mask-boundary':[frame,'M7 16h6V9h6v11h6','',dot(13,16,1.6)+dot(19,9,1.6)],
  'image-queue':['M8 4h20v19H8ZM4 9v18h18','M9 19l5-6 4 4 3-3 6 6','',dot(22,9,2)],
 },
 data:{
  'spreadsheet':[box+'M4 12h24M12 4v24','M12 20h16M20 12v16'],
  paste:['M10 6H5v22h15v-4M10 3h10v6H10Z','M16 14h12v10H16zM20 19h4'],
  'number':['M11 5 7 27m18-22-4 22','M5 12h23M3 20h23'],
  'text':['M5 10V6h22v4M16 6v20','M10 26h12'],
  'dropdown':[box,'M10 13l6 6 6-6'],
  'coordinate':[dot(16,16,10),'M16 2v7m0 14v7M2 16h7m14 0h7',dot(16,16,2)],
  'missing-value':['M10 4H5v24h5M22 4h5v24h-5','M12 12a4 4 0 1 1 6 3q-2 1-2 4','',dot(16,23,1.5)],
  'read-only':['M5 13h22v15H5ZM10 13V9a6 6 0 0 1 12 0v4','M16 19v4','',dot(16,19,1.6)],
  'data-source':['M5 8a11 4 0 1 1 22 0 11 4 0 1 1-22 0ZM5 8v16c0 6 22 6 22 0V8','M5 16c0 6 22 6 22 0'],
  'provenance':['M10 8h5q5 0 5 5v6M10 24h7',dot(7,8,3)+dot(7,24,3)+dot(21,23,4)],
  'warning':['M14 5q2-3 4 0l11 20q1 3-2 3H5q-3 0-2-3Z','M16 12v6',dot(16,23,1.5)],
  'sign-off':[page,'M9 22q7-15 6-6t5 2l2 2'],
  'conflict':['M4 5h5l14 22h5M4 27h5l5-8m4-6 5-8h5','M25 2l3 3-3 3m0 16 3 3-3 3'],
  'attach':['M16 8v14q0 3 3 3t3-3V8Q22 3 16 3T10 8v14q0 7 8 7t9-7V12','M4 10v8M1.5 14h5'],
  'sync':['M5 14V8h20m2 10v6H7','M21 3l5 5-5 5M11 19l-5 5 5 5'],
  'link':['M15 9l3-3a6 6 0 1 1 9 9l-4 3M9 14l-4 4a6 6 0 1 0 9 9l4-4','M10 22l12-12']
 }
}
