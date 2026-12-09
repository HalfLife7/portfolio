// Site-wide details: name, contact links, skills, experience and education.
export const site = {
  name: 'David Nguyen',
  role: 'Software developer',
  location: 'Hamilton, ON',
  // Forwards to Gmail through Porkbun email forwarding, so the real inbox stays off the public page.
  email: 'hello@davidnguyen.work',
  // A file in public/. Re-export it from the "Resume (Portfolio)" Google Doc when the résumé changes.
  resume: 'resume.pdf',
  github: 'https://github.com/HalfLife7',
  linkedin: 'https://www.linkedin.com/in/nguyendavid7/',
  description:
    'David Nguyen is a software developer who builds web apps end to end, lately with Ruby on Rails.',
  dayToDay: ['Ruby on Rails', 'MySQL', 'Elasticsearch', 'Hotwire', 'Docker'],
  alsoUsed: ['PostgreSQL', 'PHP', 'Laravel', 'React', 'Node.js', 'Vue.js', 'Redis', 'AWS Bedrock', 'Python'],
  experience: [
    {
      title: 'Software Developer · Vehikl',
      when: '2020 – present · Remote',
      details: [
        'Since 2022: backend product work on a purchase-order platform for manufacturers and their suppliers. My current focus is two areas: search (built on Elasticsearch) and shipments, from customer-configurable shipping labels to a data-model re-architecture I’m leading.',
        '2020 – 2022: React and Laravel features for client products, including utility-pole management software and a marketing platform that uses robots to send handwritten notes. Built through daily pair and mob programming.',
      ],
    },
  ],
  education: [
    {
      title: 'Computer Systems Technology – Software Development',
      where: 'Mohawk College',
      when: '2016 – 2019',
      note: 'Dean’s Honours List',
    },
    {
      title: 'Honours Bachelor of Science – Life Sciences',
      where: 'McMaster University',
      when: '2013',
    },
  ],
};
