import { Metadata } from 'next';
import KategoriKameraPage from '@/components/pages/KategoriKameraPage';

export const metadata: Metadata = {
  title: 'Kamera - TechReview',
  description: 'Review dan spesifikasi kamera digital terbaik untuk fotografi',
};

export default function KategoriKamera() {
  return <KategoriKameraPage />;
}
