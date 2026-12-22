import type { Metadata } from 'next';
import BhtpaHubClient from './BhtpaHubClient';

export const metadata: Metadata = {
  title: 'BHTPA Assistant Programmer (Jan 2, 2027) — Study Plan, Cheat Sheet & 170-Mark Model Test | GovTechPrep',
  description:
    'Complete 10-day written exam study plan, subject-by-subject what to read & what to skip guide, BUET-style CSE written cheat sheet, and full 170-mark written model test with model answers for Bangladesh Hi-Tech Park Authority Assistant Programmer.',
};

export default function BhtpaPage() {
  return <BhtpaHubClient />;
}
