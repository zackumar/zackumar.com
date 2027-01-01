import { Job } from '~/components/JobTimeline';

// Only the month and year of each date are displayed.
export const jobs: Job[] = [
  {
    position: 'Software Engineer',
    company: 'USAA',
    team: 'Payments (Funds Transfer)',
    location: 'San Antonio, TX',
    startDate: new Date('2024-01-16'),
    isCurrent: true,
    highlights: [
      'Migrated transfer creation and validation APIs from JBoss to Spring Boot, cutting response times by about 80%',
      'Rewrote core transfer services in reactive Spring Boot with direct SQL queries, with similar speed gains',
      'Co-designed services from high-level requirements and reviewed code as maintainer of about 10 projects',
      'Built full-stack React and Spring Boot features for a platform handling millions of transfers a month, including joint account transaction history and a new representative transfer workflow',
      'Moved workflows to Kafka and helped design and build an ACH returns batch job for regulatory compliance',
      'Owned the production release of returned transfer details and joint account transfers with the mobile team',
      'Designed and built the team’s first GraphQL integration, cutting customer data calls from 8 to 2 per transfer',
      'Implemented risk controls that reject transfers from restricted accounts and help prevent concurrent transfers',
      'Contributed to the design of concurrent transfer handling, researching Hazelcast and caching strategies',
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
      'Developed API integrations with a third-party vendor to screen monthly wire transactions',
      'Designed and tested Java Spring Boot API endpoints to help reduce fraud',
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
      'Built the store locator page for heb.com in React, TypeScript, and GraphQL',
      'Migrated site-wide React components and GraphQL calls from JavaScript to TypeScript',
      'Helped cut page load time by replacing a large animation library with a lightweight custom animation',
      'Maintained the in-house Node.js server-side rendering service for heb.com (10M+ monthly visits)',
    ],
    positionType: 'Internship',
  },
];
