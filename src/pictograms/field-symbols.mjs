// MariMap field and organisation artwork on the shared 32-unit grid.
// Contours and accent lines sit under the two filled silhouettes.
const bead=(x,y,r=1.6)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`
const swell='M2 25q3-3 7 0t7 0 7 0 7 0v3q-3 3-7 0t-7 0-7 0-7 0Z'
const bed='M2 26q6-5 14-2t14 0v4q-5 3-14 0T2 30Z'
const sprout='M15 15C7 15 3 10 3 4q10-1 12 11Z M17 12C18 4 24 2 29 3q-2 10-12 9Z'
const roots='M14 13h4v4q1 3 5 4t6 8h-4q-1-4-7-6v6h-4v-6q-6 2-7 6H3q1-6 6-8t5-4Z'
const fan='M14 24v-5l-7-4V9H3V5h4v4h4v4l3 2V7h-3V3h5v5l3-3V2h3v5l-4 4v5l5-3v-3h4v5l-9 5v4Z'
const gear='M26.67 13.34 29.83 13.81 29.83 18.19 26.67 18.66 26.16 20.21 25.43 21.67 27.33 24.23 24.23 27.33 21.67 25.43 20.21 26.16 18.66 26.67 18.19 29.83 13.81 29.83 13.34 26.67 11.79 26.16 10.33 25.43 7.77 27.33 4.67 24.23 6.57 21.67 5.84 20.21 5.33 18.66 2.17 18.19 2.17 13.81 5.33 13.34 5.84 11.79 6.57 10.33 4.67 7.77 7.77 4.67 10.33 6.57 11.79 5.84 13.34 5.33 13.81 2.17 18.19 2.17 18.66 5.33 20.21 5.84 21.67 6.57 24.23 4.67 27.33 7.77 25.43 10.33 26.16 11.79Z'
const person=bead(12,10,5)+'M2 26q0-9 10-9t10 9v1H2Z'
const lock='M5 15h22v11q0 3-3 3H8q-3 0-3-3Z'
export const fieldSymbols={
 restoration:{
 'coral-reef':['','M25 10V6l3-3M8 16v4',fan,bed+bead(4,19)+bead(26,19,2)],
 'coral-outplant':['M16 19V8m0 7-6-4V6m6 11 6-5V8','','M4 28l4-7h16l4 7H4Z',bead(10,6,2.4)+bead(16,5,2.5)+bead(22,8,2.4)+'M25 13h2v4h3l-4 4-4-4h3Z'],
 'nursery-tree':['M16 4v23M5 9h22M3 19h26','M7 9v5m8-5v4m9-4v5M6 19v4m19-4v4','M10 29l2-4h8l2 4Z'+bead(16,4,2.6),[7,15,24].map(x=>bead(x,14,2.2)).join('')+bead(6,24,2.3)+bead(25,24,2.3)],
 'fragment-plug':['M16 18V7m0 6-6-4V5m6 10 7-5V4','M11 17c-12 2-9 6 5 6s17-5 5-6','M12 22h8l-1 8h-6Z',bead(10,5,2.1)+bead(16,6,2.1)+bead(23,4,2.1)],
 'coral-splitting':['M9 18v-6L4 8V5m5 7 3-5m10 11v-6l5-4V5m-5 7-3-4','M16 3v2m0 8v3m0 6v6','M3 23q6-5 11 0v4H3Zm16 0q5-5 10 0v4H19Z',bead(4,5)+bead(12,7)+bead(27,5)+bead(19,8)],
 'reef-module':['','M4 28h24','M2 25l7-15h14l7 15H20a4 4 0 1 0-8 0Z','M9 10l7-7 7 7Z'+bead(11,15,2)+bead(21,15,2)],
 seagrass:['','','M12 25Q15 7 5 4q14 1 11 20ZM18 25C16 9 23 3 28 2q-7 7-6 23Z',bed+'M8 25Q8 16 2 11q9 2 9 14Zm15 1q-2-10 7-12-5 4-4 12Z'],
 'seagrass-plug':['M16 18q-2-9 3-15','M3 22h4m18 0h4','M7 18h18l-4 11H11Z', 'M13 16Q4 14 3 5q9 1 10 11ZM19 16q1-9 10-10-2 8-10 10ZM12 21h8l-2 4h-4Z'],
 'seed-dispersal':['M6 5q5 1 9 7','','M17 14Q4 14 3 3q12-2 14 11Z'+bead(11,20)+bead(19,17,2)+bead(25,11,2.5),bed+bead(24,20)+bead(27,5)],
 'mangrove-roots':['','',roots,'M9 16c-9 0-9-11 0-10 2-6 12-6 14 0 9-1 9 10 0 10Z'],
 propagule:['M16 11v9','M4 22h6m12 0h6','M16 11q6 16-1 19-4-5 1-19Z',sprout],
 'tidal-channel':['','M17 5c7 9-7 13-6 21m-4-5 4 5 5-4','M2 3h10C17 12 3 16 5 29H2Zm21 0h7v26H17c-2-10 13-16 6-26Z',bead(9,8)+bead(24,24)],
 'sediment-trap':['M12 20v8h8v-8M8 28h16','','M4 10h24l-8 10h-8Z',bead(9,5)+bead(16,6,2.4)+bead(23,3)+bead(16,24,2)+'M10 13h12l-3 3h-6Z'],
 'reference-site':['M16 3 28 10v12l-12 7-12-7V10Z','M16 7v5m0 8v5M8 16h4m8 0h4',bead(16,16,3),''],
 'survival-check':['M15 14v10M5 27q6-5 12-1','',sprout,'M17 21l3-3 3 3 6-7 2 3-8 10Z'],
 'cohort-tag':['M3 5q6-6 11 2','','M4 9l10-4 15 14-10 11L4 16Z',bead(10,12,2.3)+'M13 18l2-2 6 6-2 2Zm4-4 2-2 6 6-2 2Z'],
 'site-recovery':['M6 24V4M11 19q4-6 9-4t8-6','M23 8h6v6','M6 4q5-3 11 0v7q-6-3-11 0Z',swell],
 'coral-larvae':['M16 27v-6m0 3-7-5m7 5 7-5','M4 12q5-3 12 0t12 0',bead(6,6,2)+bead(15,4,2.5)+bead(23,8,1.7),bead(9,19,2.4)+bead(16,18,2.4)+bead(23,19,2.4)+bed],
 'invasive-removal':['M4 27 27 4','','M2 15Q9 5 21 13l8-5v15l-8-5q-9 8-19-3Z','M7 26 26 4l2 2-19 22Z'+bead(9,14,1.8)],
 'shoreline-stabilisation':['','M17 5q3-3 6 0t6 0M21 11q2-2 4 0t4 0','M2 8h10l10 17h8v4H2Z',bead(6,15,2.5)+bead(12,20,2.4)+bead(7,25,2.7)],
 },
 organisation:{
 'organisation':['M3 28h26M20 10l7 3v12','M8 10h4m-4 5h4m-4 5h4','M4 27V7l14-5v25Z','M8 9h5v3H8Zm0 6h5v3H8Zm0 6h5v3H8Zm13-7 4 2v10h-4Z'],
 settings:['','',gear,bead(16,16,6)+'M13 16a3 3 0 1 1 6 0a3 3 0 1 1-6 0Z'],
 'project-settings':['M3 24V7q0-3 3-3h6l4 5h10q2 0 2 3','M9 15h7m-7 5h4',bead(23,22,6),bead(23,22,2.6)],
 members:['M20 7a4 4 0 0 1 0 8m4 3q6 2 5 8','',person,bead(22,11,3.8)],
 invite:['M21 12h9m-4.5-4.5v9','',person,bead(25,23,3)],
 roles:['M5 5l11-3 11 3v11q-1 8-11 14Q6 24 5 16Z','',bead(16,11,3.4),'M10 20q0-5 6-5t6 5l-6 5Z'],
 permissions:['M10 15V9a6 6 0 0 1 12 0v6','',lock,bead(16,20,2.6)+'M15 20h2v6h-2Z'],
 'share-access':['M8 15 23 7M8 17l15 8','',bead(7,16,4),bead(24,7,4)+bead(24,25,4)],
 'audit-history':['M4 14A12 12 0 1 1 5 22M3 7v7h7','M16 9v8l5 3','',bead(16,17,2.4)],
 'integration':['M12 12 6 6m14 4 4-4M7 24l4-4','M15 16h12',bead(6,6,3)+bead(6,25,3)+bead(25,6,3),bead(15,16,5)+bead(28,16,2)],
 'workspace-switch':['M3 12V5h22m4 15v7H7','M21 2l4 3-4 4M11 23l-4 4 4 3',bead(9,16,3.8),bead(22,16,3.8)],
 notifications:['M13 28q3 3 6 0','','M5 24q3-4 3-10a8 8 0 0 1 16 0q0 6 3 10Z',bead(23,8,5)],
 'project-folder':['M3 25V7q0-3 3-3h6l5 5h10q2 0 2 3v13q0 3-3 3H6q-3 0-3-3Z','M4 19q5-4 12 0t12 0','',bead(21,14)],
 'organisation-profile':['M5 15v12h22V15M3 10l13-7 13 7','M11 27v-6q5-6 10 0v6',bead(16,13,3.5),''],
 'data-permissions':['M3 8a10 4 0 1 1 20 0 10 4 0 1 1-20 0ZM3 8v15q0 4 10 4M3 16q3 3 10 3','M20 20v-3a3 3 0 0 1 6 0v3','M17 20h12v9H17Z',bead(23,24,1.6)],
 'preferences':['M4 8h24M4 16h24M4 24h24','',bead(10,8,3.8)+bead(12,24,3.8),bead(22,16,3.8)],
 'personal-profile':[bead(16,16,13),'',bead(16,12,4.4),'M7 24q2-6 9-6t9 6q-9 7-18 0Z'],
 'language':[bead(16,16,13)+'M4 16h24','M16 3q-10 13 0 26 10-13 0-26Z'],
 'help-centre':[bead(16,16,13),'M11 12a5 5 0 1 1 7 4q-2 1-2 3','',bead(16,24,1.7)],
 'api-key':[bead(10,11,7)+'M15 16l12 12m-5-5 4-4m-1 7 4-4','', '',bead(9,10,2)],
 }
}
