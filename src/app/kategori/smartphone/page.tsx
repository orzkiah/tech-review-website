import { Metadata } from 'next';
import KategoriSmartphonePage from '@/components/pages/KategoriSmartphonePage';

export const metadata: Metadata = {
  title: 'Smartphone - TechReview',
  description: 'Review dan spesifikasi smartphone terbaru dan terbaik',
};

export default function KategoriSmartphone() {
  return <KategoriSmartphonePage />;
}
