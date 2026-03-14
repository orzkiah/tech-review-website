import { Metadata } from 'next';
import KategoriLaptopPage from '@/components/pages/KategoriLaptopPage';

export const metadata: Metadata = {
  title: 'Laptop - TechReview',
  description: 'Review dan spesifikasi laptop terbaik untuk berbagai kebutuhan',
};

export default function KategoriLaptop() {
  return <KategoriLaptopPage />;
}
