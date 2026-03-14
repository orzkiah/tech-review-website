import { Metadata } from 'next';
import PerbandinganPage from '@/components/pages/PerbandinganPage';

export const metadata: Metadata = {
  title: 'Perbandingan Produk - TechReview',
  description: 'Bandingkan spesifikasi dan harga produk teknologi',
};

export default function Perbandingan() {
  return <PerbandinganPage />;
}
