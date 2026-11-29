/* Internships — facts come from the two certificates. */
export type Exp = {
  img: string
  ratio: 'portrait' | 'landscape'
  period: string
  length: string
  role: string
  org: string
  place: string
  mode: string
  blurb: string
  tags: string[]
  checks?: string[]
  signed: string
}

export const EXPS: Exp[] = [
  {
    img: '/experience/rcf.webp',
    ratio: 'portrait',
    period: '20 May – 26 Jun 2026',
    length: '38 days',
    role: 'Full Stack Developer Intern',
    org: 'Rashtriya Chemicals & Fertilizers Ltd.',
    place: 'HRD Centre, Thal Unit · Alibag, Raigad',
    mode: 'On-site',
    blurb: 'Intensive training in the MS-IT department of RCF, a government-of-India fertilizer major, rated Very Good on every point of the training report.',
    tags: ['Full Stack', 'MS-IT Department', 'Industry training'],
    checks: ['Conduct', 'Punctuality', 'Knowledge', 'Interview', 'Report'],
    signed: 'Signed by Kaustubh Kokane, Chief Manager (HRD)',
  },
  {
    img: '/experience/codealpha.webp',
    ratio: 'landscape',
    period: '20 Oct – 20 Nov 2026',
    length: '1 month',
    role: 'Machine Learning Intern',
    org: 'CodeAlpha',
    place: 'Virtual internship program',
    mode: 'Remote',
    blurb: 'Completed the CodeAlpha Virtual Internship Program in Machine Learning. The certificate is verifiable with a QR code and student ID.',
    tags: ['Machine Learning', 'Virtual', 'Certificate of Completion'],
    signed: 'Issued 20 Nov 2026 · CEO & Co-Founder',
  },
]
