/* Academic record — taken from the grade cards. Add a row when a new semester is declared. */
export type Sem = {
  roman: string
  held: string
  ay: string
  year: string
  sgpi: number
  pct: number
  credits: number
  crgp: number
  marks: string
  declared: string
  img: string
}

export const SEMS: Sem[] = [
  { roman: 'I',   held: 'Nov 2024', ay: '2024–25', year: 'First Year',  sgpi: 9.55,  pct: 85.03, credits: 22, crgp: 210, marks: '659 / 775', declared: '12 Dec 2024', img: '/academics/sem1.webp' },
  { roman: 'II',  held: 'May 2025', ay: '2024–25', year: 'First Year',  sgpi: 9.91,  pct: 87.62, credits: 22, crgp: 218, marks: '701 / 800', declared: '26 May 2025', img: '/academics/sem2.webp' },
  { roman: 'III', held: 'Nov 2025', ay: '2025–26', year: 'Second Year', sgpi: 9.86,  pct: 86.93, credits: 22, crgp: 217, marks: '652 / 750', declared: '11 Dec 2025', img: '/academics/sem3.webp' },
  { roman: 'IV',  held: 'May 2026', ay: '2025–26', year: 'Second Year', sgpi: 10.0,  pct: 90.0,  credits: 21, crgp: 210, marks: '648 / 720', declared: '26 May 2026', img: '/academics/sem4.webp' },
  { roman: 'V',   held: 'Oct 2026', ay: '2026–27', year: 'Third Year',  sgpi: 10.0,  pct: 88.89, credits: 23, crgp: 230, marks: '720 / 810', declared: '19 Nov 2026', img: '/academics/sem5.webp' },
]

export const TOTAL_SEMS = 8
export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

/* credit-weighted CGPA = total (credits x grade points) / total credits */
export const CGPA =
  SEMS.reduce((a, s) => a + s.crgp, 0) / SEMS.reduce((a, s) => a + s.credits, 0)

export type Cert = {
  src: string
  year: string
  level: string
  rank: string
  dept: string
  hod: string
  hodRole: string
}

export const CERTS: Cert[] = [
  { src: '/achievements/cert1.webp', year: '2024–25', level: 'First Year',  rank: '2', dept: 'Computer Engineering', hod: 'Dr. Arun Pillai',        hodRole: 'HOD, Applied Science, Mathematics & Humanities' },
  { src: '/achievements/cert2.webp', year: '2025–26', level: 'Second Year', rank: '2', dept: 'Computer Engineering', hod: 'Dr. Sharvari Govilkar', hodRole: 'HOD, Computer Engineering' },
]

/* Hackathon — HackCelestial 3.0 (Tech Alegria 2026, Pillai University) */
export const HACK = {
  src: '/achievements/hackcelestial.webp',
  title: 'HackCelestial 3.0',
  badge: 'Top team',
  line: 'Selected as one of the top teams',
  sub: 'Tech Alegria 2026 · Pillai University · 26–27 Sep',
  video: 'https://lnkd.in/p/dGF3emdQ',
  repo: 'https://lnkd.in/dFY47JH4',
}
