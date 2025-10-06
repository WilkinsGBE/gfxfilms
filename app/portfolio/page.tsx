import type { Metadata } from 'next';
import PortfolioClient from './PortfolioClient';

export const metadata: Metadata = {
  title: 'Portfolio — GFX Films',
  description: 'Selected work across creators, coaches, and brands.'
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}

