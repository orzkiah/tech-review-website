import { Metadata } from 'next';
import KategoriPage from '@/components/pages/KategoriPage';

export const metadata: Metadata = {
  title: 'Kategori Produk - TechReview',
  description: 'Jelajahi kategori produk teknologi terlengkap di TechReview',
};

export default function Kategori() {
  return <KategoriPage />;
}
