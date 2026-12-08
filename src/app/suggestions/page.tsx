import type { Metadata } from 'next';
import SuggestionsClient from './SuggestionsClient';

export const metadata: Metadata = {
  title: 'BB AD (ICT) Dec 11 Master Suggestions & Exam Analysis | GovTechPrep',
  description:
    'Data-driven analysis of 10 Bank IT past papers (2016–2026) and 1,476 MCQs, exam-setter DNA, top repeated concepts, blind-spot gaps, 5 curated suggestion sets, 3-day battle plan, and exam-morning formula sheet.',
};

export default function SuggestionsPage() {
  return <SuggestionsClient />;
}
