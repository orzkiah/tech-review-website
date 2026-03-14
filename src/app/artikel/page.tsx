import { Metadata } from 'next';
import ArtikelPage from '@/components/pages/ArtikelPage';

export const metadata: Metadata = {
  title: 'Artikel Teknologi - TechReview',
  description: 'Artikel teknologi terbaru, tips, dan rekomendasi produk',
};

export default function Artikel() {
  return <ArtikelPage />;
}
