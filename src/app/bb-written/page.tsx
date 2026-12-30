import type { Metadata } from 'next';
import BbWrittenHubClient from './BbWrittenHubClient';

export const metadata: Metadata = {
  title: 'Bangladesh Bank AD (ICT) 200-Mark Written Hub (Jan 15, 2027) | GovTechPrep',
  description:
    'Standalone 15-day written study plan (Dec 31 – Jan 14), 8-paper past written analysis, 17-domain 150-mark ICT written bank (CBDC, Fintech, Payment Systems, Secure Programming, Big Data, Data Centre, Cloud), Statistics & Math booster, and 2-hour 200-mark timed written model test.',
};

export default function BbWrittenPage() {
  return <BbWrittenHubClient />;
}
