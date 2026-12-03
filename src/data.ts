import type { Theme } from './theme'
export type Dog = { name:string; age:string; breed:string; shelter:string; distance:string; tags:string[]; tint:(t:Theme)=>string; ring:(t:Theme)=>string; matches:boolean; info:string; likes:string; photo:string; alt:string }
export const dogs: Dog[] = [
  { name:'Luna', photo:'/images/luna.jpg', alt:'Luna, a tan and white mixed-breed dog, sitting on a sunny patio', age:'3 yrs', breed:'Mixed breed, medium', shelter:'Rifugio Amici a 4 Zampe', distance:'4 km', tags:['Good with kids','Vaccinated','House trained'], tint:t=>t.sTint, ring:t=>t.sun, matches:true, info:'3 yrs · Mixed breed · Medium', likes:'38 likes this week' },
  { name:'Otto', photo:'/images/otto.jpg', alt:'Otto, a senior beagle, lying on a blanket', age:'7 yrs', breed:'Beagle', shelter:'ENPA Milano', distance:'9 km', tags:['Calm','Senior','Good with cats'], tint:t=>t.vTint, ring:t=>t.violet, matches:false, info:'7 yrs · Beagle · Senior', likes:'12 likes this week' },
  { name:'Brina', photo:'/images/brina.jpg', alt:'Brina, a black and white border collie mix, standing on grass', age:'1 yr', breed:'Border collie mix', shelter:'Canile di Segrate', distance:'14 km', tags:['High energy','Needs garden','Puppy'], tint:t=>t.mTint, ring:t=>t.mint, matches:true, info:'1 yr · Border collie mix', likes:'51 likes this week' },
  { name:'Pepe', photo:'/images/pepe.jpg', alt:'Pepe, a Jack Russell terrier, sitting on a wooden bench', age:'5 yrs', breed:'Jack Russell', shelter:'ENPA Milano', distance:'6 km', tags:['Playful','Vaccinated'], tint:t=>t.cTint, ring:t=>t.coral, matches:false, info:'5 yrs · Jack Russell', likes:'27 likes this week' },
]

/** Photo by dog name, including Nina who only appears in matches. */
export const photoOf = (name: string) => `/images/${name.toLowerCase()}.jpg`
