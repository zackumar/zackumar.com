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
      'Rewrote core transfer services to remove legacy dependencies, validated with performance and end-to-end tests',
      'Built full-stack React and Spring Boot features for a platform handling millions of transfers a month, including joint account transaction history and a new representative transfer workflow',
      'Moved synchronous workflows to Kafka and helped build batch jobs that handle returned ACH transfers',
      'Owned the production release of failed and returned transfer details and joint account holder transfers, coordinating with the mobile team',
      'Integrated the first GraphQL API in the team’s current transfer services, reducing outbound service calls',
      'Implemented risk controls that reject transfers from restricted accounts and help prevent concurrent transfers',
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
