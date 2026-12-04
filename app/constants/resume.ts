import { jobs } from '~/constants/work';

export interface ResumeEntry {
  title: string;
  organization: string;
  location?: string;
  start: Date;
  end?: Date; // omitted = current
  highlights: string[];
}

// Work history comes from the same data as the home page timeline, so the two
// can't drift apart. Each sentence of a job description becomes a bullet.
const workEntries: ResumeEntry[] = jobs.map((job) => ({
  title: job.position,
  organization: job.company,
  location: job.location,
  start: job.startDate,
  end: job.isCurrent ? undefined : job.endDate,
  highlights: job.description
    .split(/(?<=\.)\s+/)
    .map((sentence) => sentence.trim().replace(/\.$/, ''))
    .filter(Boolean),
}));

// Roles that are on the resume but not on the home page timeline.
const otherEntries: ResumeEntry[] = [
  {
    title: 'Undergraduate Teaching Assistant',
    organization: 'University of Texas at San Antonio',
    location: 'San Antonio, TX',
    start: new Date('2021-08-01'),
    end: new Date('2023-12-01'),
    highlights: [
      'Assisted 200+ students in grading assignments, exams, and projects on Operating Systems concepts',
      'Ensured grading consistency among teaching assistants and maintained accurate student records',
    ],
  },
  {
    title: 'Computer Science Tutor',
    organization: 'University of Texas at San Antonio',
    location: 'San Antonio, TX',
    start: new Date('2021-08-01'),
    end: new Date('2023-12-01'),
    highlights: [
      'Tutored Data Structures, Applications Programming, Operating Systems, and Systems Programming',
      'Developed a Slack bot in Python for the UTSA CS Department to help manage and verify ~2,500 students',
    ],
  },
];

export const experience = [...workEntries, ...otherEntries].sort(
  (a, b) => b.start.getTime() - a.start.getTime()
);

export const education = [
  {
    school: 'University of Texas at San Antonio',
    degree: 'Bachelor of Science in Computer Science',
    graduated: new Date('2023-12-01'),
    details: ['GPA: 3.8 / 4.0'],
  },
];

export const extracurriculars: ResumeEntry[] = [
  {
    title: 'Founding Officer',
    organization: 'Google Developer Student Clubs',
    start: new Date('2022-08-01'),
    end: new Date('2023-12-01'),
    highlights: [
      'Facilitated web development and ran technical workshops',
      'Built gdscutsa.com with React',
    ],
  },
];

export const skills = [
  {
    label: 'Languages',
    items: ['Java', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Python', 'C', 'C#', 'Dart', 'SQL'],
  },
  {
    label: 'Technologies',
    items: ['Windows', 'macOS', 'Linux', 'Jira', 'Git', 'Docker', 'React', 'NodeJS', 'Spring', 'Oracle DB'],
  },
];
