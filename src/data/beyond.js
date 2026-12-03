// Work outside the project list: volunteering, and the certificates behind it.
// Newest first. Pictures live in /public/service and /public/recognition.

export const service = [
  {
    slug: 'sit-camp-2026',
    title: 'SIT Camp 2026',
    role: 'Teaching Assistant',
    when: '25–27 Apr 2026',
    where: 'School of Information Technology, KMUTT',
    scale: 'About 30 high-school campers · 3 days',
    body: [
      'A three-day camp that took high-school students from zero to a website they deployed themselves. I did not lecture from the front: as a teaching assistant my place was at the desk, sitting with campers one at a time through all six workshops (Figma UX/UI, HTML, CSS and Tailwind, JavaScript, GitHub and a Vercel deploy) until their code ran.',
      'After each day I joined the academic team’s meeting to look back on how the sessions went and adjust the plan for the next day. On the last day the groups presented the projects they had built.',
    ],
    slides: [
      { src: '/service/sit-camp-1.jpg', caption: 'One-on-one at the desk during a workshop' },
      { src: '/service/sit-camp-2.jpg', caption: 'Day 1 in the lab with campers' },
      { src: '/service/sit-camp-3.jpg', caption: 'Working through a camper’s code' },
      { src: '/service/sit-camp-4.jpg', caption: 'Day 2, in the camp staff shirts' },
    ],
  },
  {
    slug: 'dsy-day-08',
    title: 'D-SY Day 08',
    role: 'Station lead & MC',
    when: '31 Jul 2025',
    where: 'Digital Service Innovation, SIT KMUTT',
    scale: '40 first-year students',
    body: [
      'D-SY Day is the Digital Service Innovation major’s welcome day for its first-years. I came up with and ran one of its stations, “เสกเว็บให้เวิก” — roughly, “conjure the web into working”.',
      'I picked genuinely bad pages from a website that collects examples of poor web design, and teams of juniors had to pull one apart and redesign it into something that works. About 40 first-year students went through the station, and I hosted it on the mic.',
    ],
    slides: [
      { src: '/service/dsy-day-1.jpg', caption: 'Running the station on the mic' },
      { src: '/service/dsy-day-2.jpg', caption: 'With the station team' },
      { src: '/service/dsy-day-3.jpg', caption: 'Station hosts, D-SY Day 08' },
      { src: '/service/dsy-day-4.jpg', caption: 'A first-year taking the mic for their team' },
    ],
  },
]

// `work` is a slug from works.js, opened in the case-study sheet.
export const recognition = [
  {
    year: '2026',
    title: 'Academic Excellence Scholarship',
    issuer: 'School of Information Technology, KMUTT',
    note: 'THB 3,000 scholarship for the 2026 academic year',
    certificate: '/recognition/scholarship-2026.jpg',
  },
  {
    year: '2026',
    title: 'NITMX Fintech Bootcamp 2026',
    issuer: 'National ITMX',
    note: 'Team HTTPS · final 15 teams nationally · 9 Oct 2026',
    certificate: '/recognition/nitmx-bootcamp-2026.jpg',
    work: 'nitmx-trust-provenance',
  },
  {
    year: '2025',
    title: 'Axtra Mile Hackathon 2025',
    issuer: 'CP Axtra (Makro / Lotus’s)',
    note: 'Contestant, Team D-SY · top 10 finalists · 1 Aug 2025',
    certificate: '/recognition/axtra-mile-2025.jpg',
    work: 'axtra-mile',
  },
]
