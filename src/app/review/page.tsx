import { Metadata } from 'next';
import ReviewPage from '@/components/pages/ReviewPage';

export const metadata: Metadata = {
  title: 'Review Produk - TechReview',
  description: 'Review lengkap produk teknologi terbaru dan terbaik',
};

export default function Review() {
  return <ReviewPage />;
}
