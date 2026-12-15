// Original two-ink illustration plates. The 100-unit drawing area leaves an
// optical margin inside the common 32-unit viewBox. A = primary, B = accent.
const shape = (d, ink = 'A', opacity = 1) => `<path d="${d}" fill="${ink}" opacity="${opacity}"/>`
const line = (d, ink = 'A', width = 2, opacity = 1) =>
  `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`
const place = (transform, art) => `<g transform="${transform}">${art}</g>`
const oval = (x,y,w,h=w,ink='A',opacity=1) =>
  shape(`M${x-w} ${y}a${w} ${h} 0 1 0 ${2*w} 0a${w} ${h} 0 1 0 -${2*w} 0Z`,ink,opacity)
const repeat = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('')
const fish = (x,y,k=1,ink='A') => place(`translate(${x} ${y}) scale(${k})`,
  shape('M0 0Q5-6 13-1L18-4 17 0 18 4 13 1Q5 6 0 0Z',ink))
const tuft = (x,y,k=1,ink='A') => place(`translate(${x} ${y}) scale(${k})`,
  shape('M-3 0C-2-16-13-19-12-34Q-3-24 0-7C0-23-8-34 4-49 0-30 6-21 2-7Q8-32 19-33C10-24 6-13 4 0Z',ink))
const coral = (x,y,k=1,ink='A') => place(`translate(${x} ${y}) scale(${k})`,
  line('M0 0Q-1-18 2-34M0-12Q-15-17-14-31M-13-24Q-20-24-20-33M-6-16Q-5-26-8-31M1-23Q13-26 13-39M2-31L-3-39M0-7Q19-13 20-29M15-16L13-24',ink,4.2))
const shoal = shape('M2 85Q16 74 31 79T58 78Q72 71 98 85Z')
const ripples = line('M4 82q10-2 19 0t20 0 21 0 18 0 14 0M19 89h18m6 0h19m11 0h8','B',2.4)

const mangrove =
  // Knotted trunk, two generations of arching prop roots and a lobed crown.
  line('M53 51Q29 55 27 80M56 52Q74 55 79 82M47 64Q36 65 34 85M61 65Q71 69 70 85','B',3.3) +
  shape('M44 56Q48 45 37 40L17 32 19 27Q36 35 44 34L38 23 43 21 50 36 58 16 62 20 56 35 79 25 81 30Q53 41 55 51L59 59 51 66Z') +
  line('M50 49C45 70 17 52 13 83M50 50C53 65 86 53 89 83M49 57C49 65 39 69 40 86M53 53C52 72 62 65 61 85M31 61Q21 70 23 84M71 61Q82 68 80 82M51 58L50 81','A',4.2) +
  shape('M6 38Q0 28 11 24Q7 15 24 16Q29 5 41 10Q50 2 62 9Q73 5 78 17Q92 14 91 25Q102 29 94 39Q85 46 72 39Q65 48 53 40Q44 48 31 40Q20 46 16 40Z','B') +
  shape('M4 32Q12 25 18 31Q25 23 35 27Q39 17 54 24Q65 13 74 25Q88 18 92 30Q101 31 94 39Q85 46 72 39Q65 48 53 40Q44 48 31 40Q20 46 16 40Q3 44 4 32Z') +
  line('M15 23l4-1m8-3 5-2m11-3 5-1m17 3 4 1','A',2.5,.7) +
  shape('M10 33q-8-4-7-11 9 2 7 11ZM27 26q-1-8 9-9-2 8-9 9ZM52 22q-9-4-7-10 8 0 7 10ZM75 24q-2-9 9-9-1 7-9 9ZM87 31q2-9 11-8-3 9-11 8Z') +
  line('M25 35l4-2m11 2 5-3m18-1 5 1m11-1 3 2','B',2.4) + ripples

export const habitats = {
  mangrove,
  'seagrass-meadow':
    tuft(14,79,.73,'B') + tuft(52,80,1.14,'B') + tuft(79,81,.85,'B') +
    tuft(31,83,1.48) + tuft(67,83,1.15) + tuft(88,81,.52) + tuft(11,83,.51) +
    tuft(44,81,.68,'B') + tuft(57,82,.57) + shoal +
    line('M17 86q12 4 21 1t19 0 22 1M30 88l-4 5m23-6-2 6m14-5 4 4','B',2.3) +
    fish(57,22,.96) + fish(76,31,.7,'B') + oval(12,32,1.6,1.6,'B') + oval(16,25,2.4),
  'fringing-reef':
    coral(24,78,.97,'B') + coral(66,72,1.4) + coral(86,79,.57,'B') +
    oval(42,72,19,12,'B') + oval(46,66,8,7,'B') +
    line('M33 70l3-3m5 7 4-4m4-5 2-1','A',2.3) + shoal +
    fish(12,24,1.32) + fish(32,34,.72,'B') + fish(8,38,.51),
  'mangrove-nursery':
    line('M10 15Q39 23 28 44T14 85M68 14Q55 28 67 48T84 88M23 16Q42 18 47 41T44 87','B',6) +
    shape('M3 9Q26 16 52 5Q79 17 97 7V18Q87 19 82 30 73 58 94 84L87 87Q64 56 75 28 43 35 58 88H52Q35 41 61 19L44 20Q16 30 29 88H21Q14 62 20 33L6 66 2 63 17 23 3 21Z') +
    fish(28,48,.84,'B') + fish(34,61,-.58) + fish(59,60,.75) + fish(63,72,.54,'B') + ripples,
  'salt-marsh':
    tuft(17,68,.93) + tuft(33,67,1.28,'B') + tuft(74,70,.85,'B') + tuft(81,69,.96) +
    line('M14 67L8 16m17 50-2-40m55 42 4-45','A',1.8) +
    line('M8 16l1 11m14-1 1 10m58-13-1 8','B',4.4) +
    shape('M2 63Q18 57 45 64 54 68 21 78L2 84ZM98 60Q69 57 57 68 44 79 67 84H98Z') +
    shape('M38 61C87 59 10 69 57 85H28C22 74 72 67 38 61Z','B'),
  'sandy-bottom':
    shape('M3 74Q23 50 51 62Q75 53 97 72Q55 94 3 74Z','B') +
    shape('M3 74Q24 62 48 71T97 72Q52 98 3 74Z') +
    line('M17 73q11-3 21 0m7 4q10 3 23 0','B',2.3) +
    line('M10 54q15-9 28-4m25 1q14-5 26 3','A',2) +
    fish(35,32,1.3) + fish(58,21,.73,'B') + oval(33,60,2) + oval(57,68,1.8),
  'rocky-shore':
    shape('M1 78L9 56 24 53 34 29 52 23 61 44 73 39 86 60 94 62 99 78Z') +
    shape('M24 53L34 29 52 23 42 44ZM73 39L86 60 61 58ZM9 56L24 53 21 67Z','B') +
    line('M33 64Q51 46 53 56L44 72M68 68l9-3','B',2.4) + ripples,
}

const eye = (x,y) => oval(x,y,3.8,3.8,'B') + oval(x,y,2.1)
const spots = (...points) => points.map(([x,y,r=1.6])=>oval(x,y,r,r,'B')).join('')
const feathers = line('M24 49q10-11 23-5M31 53q6-6 15-6','B',1.8)
const legs = line('M43 57l5 8-3 27h-7m10-33 10 16-2 17h8','A',2.4)
const spine = (a,h) => place(`rotate(${a} 50 50)`,shape(`M48 51L50 ${h} 52 51Z`))
export const wildlife = {
  manatee:
    shape('M18 45Q23 19 58 26C72 29 77 35 86 39Q95 40 95 51L90 55Q94 66 78 65Q71 63 64 66 41 75 20 57C17 67 5 69 3 55Q1 37 10 34 15 34 18 45Z','B') +
    shape('M3 47Q11 54 18 49C41 61 47 60 66 54Q76 51 84 58L91 56Q92 66 78 65Q71 63 64 66 41 75 20 57C17 67 5 69 3 55Z') +
    shape('M63 47Q63 59 47 72C43 83 66 80 70 54Z') +
    oval(80,45,2) + oval(91,48,1.5) + line('M82 53q3 4 9 2M29 36q11-7 24-5','A',1.8,.72),
  'spotted-eagle-ray':
    line('M59 50C83 52 78 85 98 88','A',2) +
    shape('M3 43Q9 40 15 39L72 4C68 28 59 34 64 46Q75 53 53 54L39 95Q30 68 13 54L4 51Z') +
    shape('M4 51Q24 50 39 85L39 95Q28 67 13 54Z','B') +
    spots([21,41],[30,35],[39,31],[51,23],[58,18],[28,45],[38,41,2.2],[48,34],[54,41],[49,47],[40,50],[34,55],[42,60],[37,68],[40,75],[24,51],[15,46]),
  'queen-angelfish':
    shape('M18 42Q28 26 54 22L83 9 70 35Q87 44 96 33L94 69Q80 60 71 64L81 88 47 76Q25 72 15 60L4 54Z','B') +
    shape('M5 51Q20 36 33 32C59 15 80 48 78 53Q77 64 67 67L77 82 50 70Q20 71 4 54Z') +
    shape('M24 38Q44 43 26 65L21 63Q33 49 19 40ZM34 53Q44 44 60 50L43 59Z','B') +
    line('M43 33q14-3 23 8M48 65l15-3','B',2.4) + eye(16,49) + spots([32,37],[36,36],[40,37]),
  parrotfish:
    shape('M5 47C12 33 30 29 51 34Q66 39 79 42L97 31Q92 50 97 64L78 56 52 66Q18 71 5 55L9 52 3 51Z','B') +
    shape('M22 35Q39 18 61 33L79 42 57 39ZM5 55Q26 66 55 56L79 52 96 61 78 57 68 65 54 67 43 73 32 67Q13 66 5 55ZM28 48L48 52 31 56Z') +
    line('M7 45q13-9 24-4M14 54q15 1 11-9M5 51h6','A',2.1) +
    repeat(5,i=>place(`translate(${38+i*7} ${41+i*.65})`,line('M0 0q5 3 0 6m3 1q4 3 0 6','A',1.5,.75))) + oval(17,46,2.3),
  'nurse-shark':
    shape('M2 54Q7 39 39 41L53 27Q58 26 59 43L68 42Q76 32 77 44Q84 47 98 28Q93 53 81 53L88 61 71 54 52 57 47 61 38 59 24 74 28 58Q2 60 2 54Z') +
    shape('M2 54Q15 54 28 51L24 57 17 58ZM39 56Q48 48 75 50L49 57Z','B') +
    line('M21 45l-1 5m5-5-1 5m5-5-1 5','B',1.6) + line('M9 55l-1 6m6-5v4','A',1.6) + spots([12,49]),
  'blue-heron':
    legs + shape('M3 58Q22 38 45 38L59 32C59 26 43 29 52 14Q57 5 71 14L95 20 71 20Q64 25 58 19C55 25 89 36 58 59Q46 67 30 57Z','B') +
    shape('M3 58Q31 27 60 43Q53 58 36 59L20 62 25 56ZM49 10Q57 6 69 13L50 15 35 22ZM70 14L98 20 69 20Z') +
    feathers + oval(64,15,2) + line('M58 31q9 6 1 14','A',2),
  flamingo:
    line('M36 55L42 92h-8M46 55l-6 21 24-9 3 5','A',2.4) +
    shape('M5 57Q14 36 39 37L56 45Q58 59 40 61L24 57Z','B') +
    line('M51 52C74 45 43 30 64 15Q74 8 80 17','B',6.5) +
    shape('M4 57Q20 39 39 45L17 58ZM78 20Q88 9 94 27L88 33Q91 24 78 23Z') +
    oval(79,16,6.6,6,'B') + oval(80,15,1.7) + line('M20 50l13-4','B',1.7),
  'long-spined-urchin':
    repeat(36,i=>spine(i*10,3+(i*7)%17)) + oval(50,50,21) +
    repeat(12,i=>place(`rotate(${i*30} 50 50)`,line('M50 43L50 30m0-4v-5','B',1.6))) +
    oval(50,50,6,6,'B') + oval(50,50,3.4),
  'queen-conch':
    shape('M3 74Q11 57 30 48L26 40 39 41 42 27 51 37 62 24 67 35 87 27 84 40 98 44 86 52Q98 78 74 81T34 74Z','B') +
    shape('M3 74Q9 61 30 48L26 40 39 41 42 27 50 38 60 31Q71 34 74 45C52 42 40 71 3 74ZM37 73Q76 41 88 57Q57 54 67 76Z') +
    line('M17 59l7 6m3-12 9 7m3-14 8 6m6-12 5 5','B',2.6) +
    line('M70 52q8-10 15-12M76 67l7-1','A',2.6),
  jellyfish:
    repeat(5,i=>place(`translate(${23+i*13} 43)`,line(`M0 0c-14 11 15 13 2 24s10 14 2 ${19-4*(i%3)}`,i%2?'A':'B',i%2?4:2.5))) +
    shape('M12 43C15-3 81-4 88 43Q82 52 72 45 60 52 49 45 37 52 27 45 17 51 12 43Z','B') +
    shape('M12 43Q33 31 88 43Q82 52 72 45 60 52 49 45 37 52 27 45 17 51 12 43Z') +
    line('M24 30q4-11 17-13M48 16h3','A',3.3,.7),
  butterflyfish:
    shape('M3 53L19 44Q27 14 52 17 76 18 79 45L96 37 93 66 78 58Q65 86 39 78 22 75 14 58Z','B') +
    shape('M18 46L32 23 39 19 24 68 16 60ZM46 19Q75 19 79 45L83 57 73 66 70 46ZM40 77L73 65Q63 81 40 77Z') +
    oval(61,37,8,8,'B') + oval(61,37,5.5) + eye(23,49) +
    line('M40 43l15 12m-19-4 13 11m-16-3 10 9','A',1.9),
  lionfish:
    shape('M12 49 4 16 21 40 20 5 31 34 37 3 43 32 57 9 53 38 75 19 66 42 95 32 80 50 97 70 64 61 77 84 45 66 45 97 29 67 13 88 17 62Z','B') +
    shape('M4 56Q18 31 40 36L69 46 92 43 80 53 92 62 66 57Q44 71 5 61Z') +
    line('M21 40l6 21m3-24 8 26m3-25 8 23m2-18 6 15m3-13 4 10','B',3.8) +
    line('M15 49L9 29m24 13L36 18m10 22 8-21m-23 42 9 23','A',1.7) + eye(14,52),
}

export function paintPlate(plate, primary, accent) {
  const recoloured = plate.replaceAll('="A"', `="${primary}"`).replaceAll('="B"', `="${accent}"`)
  return `<g transform="translate(1 1) scale(.3)">${recoloured}</g>`
}
