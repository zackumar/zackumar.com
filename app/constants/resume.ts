import { jobs } from '~/constants/work';

export interface ResumeEntry {
  title: string;
  organization: string;
  team?: string;
  location?: string;
  start: Date;
  end?: Date; // omitted = current
  highlights: string[];
}

// Work history comes from the same data as the home page timeline, so the two
// can't drift apart.
const workEntries: ResumeEntry[] = jobs.map((job) => ({
  title: job.position,
  organization: job.company,
  team: job.team,
  location: job.location,
  start: job.startDate,
  end: job.isCurrent ? undefined : job.endDate,
  highlights: job.highlights,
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
      'Built a Python Slack bot to help the UTSA CS Department manage and verify ~2,500 tutoring students',
      'Assisted 200+ Operating Systems students and tutored Data Structures and Systems Programming',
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
    title: 'Co-founder',
    organization: 'Google Developer Student Clubs',
    start: new Date('2022-08-01'),
    end: new Date('2023-12-01'),
    highlights: [
      'Co-founded the campus chapter, ran technical workshops, and built its website in React',
    ],
  },
];

export const skills = [
  {
    label: 'Languages',
    items: ['Java', 'TypeScript', 'JavaScript', 'Python', 'C', 'C#', 'Dart', 'SQL', 'HTML/CSS'],
  },
  {
    label: 'Technologies',
    items: ['Spring Boot', 'Spring Batch', 'Kafka', 'Oracle', 'Cassandra', 'React', 'Node.js', 'GraphQL', 'REST APIs'],
  },
  {
    label: 'DevOps & Testing',
    items: ['OpenShift (Kubernetes)', 'Docker', 'GitLab CI', 'Git', 'Linux', 'Datadog', 'Grafana', 'JUnit', 'Spock'],
  },
];
