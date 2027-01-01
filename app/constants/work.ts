import { Job } from '~/components/JobTimeline';

export const jobs: Job[] = [
  {
    position: 'Software Engineer',
    company: 'USAA',
    team: 'Payments (Funds Transfer)',
    location: 'San Antonio, TX',
    startDate: new Date('2024-01-16'),
    isCurrent: true,
    highlights: [
      { text: 'Migrated transfer creation and validation APIs from JBoss to Spring Boot, cutting response times by about 80%' },
      {
        text: 'Rewrote core transfer services in reactive Spring Boot with direct SQL queries, with similar speed gains',
        resumeOnly: true,
      },
      {
        text: 'Co-designed services from high-level requirements and reviewed code as maintainer of about 10 projects',
        resumeOnly: true,
      },
      { text: 'Built full-stack React and Spring Boot features for a platform handling millions of transfers a month, including joint account transaction history and a new representative transfer workflow' },
      {
        text: 'Moved workflows to Kafka and helped design and build an ACH returns batch job for regulatory compliance',
        resumeOnly: true,
      },
      {
        text: 'Owned the production release of returned transfer details and joint account transfers with the mobile team',
        resumeOnly: true,
      },
      { text: 'Designed and built the team’s first GraphQL integration, cutting customer data calls from 8 to 2 per transfer' },
      {
        text: 'Implemented risk controls that reject transfers from restricted accounts and help prevent concurrent transfers',
        resumeOnly: true,
      },
      {
        text: 'Contributed to the design of concurrent transfer handling, researching Hazelcast and caching strategies',
        resumeOnly: true,
      },
    ],
    positionType: 'Full-Time',
  },
  {
    position: 'Software Engineering Intern',
    company: 'USAA',
    team: 'Payment Fraud Detection',
    location: 'San Antonio, TX',
    startDate: new Date('2023-06-15'),
    endDate: new Date('2023-08-15'),
    highlights: [
      { text: 'Developed API integrations with a third-party vendor to screen monthly wire transactions' },
      { text: 'Designed and tested Java Spring Boot API endpoints to help reduce fraud' },
    ],
    positionType: 'Internship',
  },
  {
    position: 'Software Engineering Intern',
    company: 'H-E-B',
    team: 'Web Platform',
    location: 'San Antonio, TX',
    startDate: new Date('2022-05-25'),
    endDate: new Date('2022-08-05'),
    highlights: [
      { text: 'Built the store locator page for heb.com in React, TypeScript, and GraphQL' },
      {
        text: 'Migrated site-wide React components and GraphQL calls from JavaScript to TypeScript',
        resumeOnly: true,
      },
      {
        text: 'Helped cut page load time by replacing a large animation library with a lightweight custom animation',
        resumeOnly: true,
      },
      { text: 'Maintained the in-house Node.js server-side rendering service for heb.com (10M+ monthly visits)' },
    ],
    positionType: 'Internship',
  },
];
