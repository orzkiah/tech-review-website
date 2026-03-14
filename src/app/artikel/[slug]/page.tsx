import { Metadata } from 'next';
import ArtikelDetailPage from '@/components/pages/ArtikelDetailPage';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // TODO: Fetch article data based on slug
  return {
    title: 'Artikel Teknologi - TechReview',
    description: 'Baca artikel teknologi terbaru di TechReview',
  };
}

export default function ArtikelDetail({ params }: Props) {
  return <ArtikelDetailPage slug={params.slug} />;
}
