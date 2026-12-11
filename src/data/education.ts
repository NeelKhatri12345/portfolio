import type { EducationItem } from './types';

export const education: EducationItem[] = [
  {
    level: 'Undergraduate',
    institution: 'Adani University',
    qualification: 'Bachelor of Technology (B.Tech)',
    specialization: 'Computer Science Engineering – Artificial Intelligence & Machine Learning',
    score: { label: 'Current CGPA', value: '8.08', caption: 'out of 10' },
    period: null,
    current: true,
  },
  {
    level: 'Higher Secondary',
    institution: 'Shreyas Foundation',
    qualification: 'Higher Secondary Certificate (Class 12)',
    specialization: 'Science (PCM – Physics, Chemistry and Mathematics)',
    score: { label: 'Percentage', value: '71%' },
    period: null,
    current: false,
  },
];
