'use client';

import Link from 'next/link';
import { getArticleBySlug, getLatestArticles } from '@/data/articles';
import { notFound } from 'next/navigation';

interface ArtikelDetailPageProps {
  slug: string;
}

export default function ArtikelDetailPage({ slug }: ArtikelDetailPageProps) {
  const article = getArticleBySlug(slug);
  const latestArticles = getLatestArticles().filter(a => a.slug !== slug).slice(0, 4);

  if (!article) {
    notFound();
  }

  const relatedArticles = latestArticles.filter(a => a.category === article.category).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 text-sm mb-4 opacity-90">
              <Link href="/" className="hover:underline">Home</Link>
              <span>/</span>
              <Link href="/artikel" className="hover:underline">Artikel</Link>
              <span>/</span>
              <span className="capitalize">{article.category}</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full">
                {article.category}
              </span>
              <span>{article.author}</span>
              <span>•</span>
              <span>{new Date(article.publishDate).toLocaleDateString('id-ID', { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
              })}</span>
              <span>•</span>
              <span>{article.readTime} menit baca</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Article Image */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
                <img
                  src={article.thumbnail}
                  alt={article.title}
                  className="w-full h-64 md:h-96 object-cover"
                />
              </div>

              {/* Article Content */}
              <div className="bg-white rounded-lg shadow-md p-8">
                {/* Excerpt */}
                <div className="text-lg text-gray-600 mb-8 italic border-l-4 border-orange-500 pl-4">
                  {article.excerpt}
                </div>

                {/* Article Body */}
                <div className="prose prose-lg max-w-none">
                  {article.content.split('\n').map((paragraph, index) => {
                    if (paragraph.startsWith('# ')) {
                      return (
                        <h1 key={index} className="text-3xl font-bold mt-8 mb-4">
                          {paragraph.replace('# ', '')}
                        </h1>
                      );
                    } else if (paragraph.startsWith('## ')) {
                      return (
                        <h2 key={index} className="text-2xl font-bold mt-6 mb-3">
                          {paragraph.replace('## ', '')}
                        </h2>
                      );
                    } else if (paragraph.startsWith('### ')) {
                      return (
                        <h3 key={index} className="text-xl font-bold mt-4 mb-2">
                          {paragraph.replace('### ', '')}
                        </h3>
                      );
                    } else if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                      return (
                        <p key={index} className="font-semibold my-3">
                          {paragraph.replace(/\*\*/g, '')}
                        </p>
                      );
                    } else if (paragraph.startsWith('- ')) {
                      return (
                        <li key={index} className="ml-4 my-2">
                          {paragraph.replace('- ', '')}
                        </li>
                      );
                    } else if (paragraph.startsWith('1. ')) {
                      return (
                        <li key={index} className="ml-4 list-decimal my-2">
                          {paragraph.replace('1. ', '')}
                        </li>
                      );
                    } else if (paragraph.trim() === '') {
                      return <br key={index} />;
                    } else {
                      return (
                        <p key={index} className="my-4 leading-relaxed">
                          {paragraph}
                        </p>
                      );
                    }
                  })}
                </div>

                {/* Tags */}
                <div className="mt-8 pt-6 border-t">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-700">Tags:</span>
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 cursor-pointer transition-colors"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Share Buttons */}
                <div className="mt-6 pt-6 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-700">Bagikan artikel:</span>
                    <div className="flex gap-2">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 transition-colors">
                        Facebook
                      </button>
                      <button className="bg-sky-500 text-white px-4 py-2 rounded text-sm hover:bg-sky-600 transition-colors">
                        Twitter
                      </button>
                      <button className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors">
                        WhatsApp
                      </button>
                      <button className="bg-gray-600 text-white px-4 py-2 rounded text-sm hover:bg-gray-700 transition-colors">
                        Copy Link
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Author Bio */}
              <div className="bg-white rounded-lg shadow-md p-6 mt-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {article.author.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{article.author}</h3>
                    <p className="text-gray-600 text-sm">
                      Tech Writer & Reviewer di TechReview. Spesialisasi dalam review produk teknologi dan analisis industri.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Table of Contents */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6 sticky top-6">
                <h3 className="font-semibold text-lg mb-4">📑 Daftar Isi</h3>
                <nav className="space-y-2">
                  {article.content
                    .split('\n')
                    .filter(line => line.startsWith('## ') || line.startsWith('### '))
                    .map((line, index) => {
                      const text = line.replace(/^##? /, '');
                      const level = line.startsWith('### ') ? 'ml-4' : '';
                      return (
                        <a
                          key={index}
                          href={`#${text.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                          className={`block text-sm text-gray-600 hover:text-orange-600 transition-colors ${level}`}
                        >
                          {text}
                        </a>
                      );
                    })}
                </nav>
              </div>

              {/* Related Articles */}
              {relatedArticles.length > 0 && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="font-semibold text-lg mb-4">📚 Artikel Terkait</h3>
                  <div className="space-y-4">
                    {relatedArticles.map((related) => (
                      <Link
                        key={related.id}
                        href={`/artikel/${related.slug}`}
                        className="group block"
                      >
                        <div className="flex gap-3">
                          <img
                            src={related.thumbnail}
                            alt={related.title}
                            className="w-16 h-16 object-cover rounded flex-shrink-0"
                          />
                          <div>
                            <h4 className="font-medium text-sm group-hover:text-orange-600 transition-colors line-clamp-2">
                              {related.title}
                            </h4>
                            <p className="text-xs text-gray-500 mt-1">
                              {related.readTime} menit baca
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Newsletter */}
              <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-lg p-6 text-white mt-6">
                <h3 className="font-semibold text-lg mb-2">🔔 Newsletter</h3>
                <p className="text-sm opacity-90 mb-4">
                  Dapatkan artikel terbaru langsung di inbox Anda
                </p>
                <input
                  type="email"
                  placeholder="Email Anda"
                  className="w-full px-3 py-2 rounded text-gray-900 text-sm mb-3"
                />
                <button className="w-full bg-white text-orange-600 px-4 py-2 rounded font-semibold text-sm hover:bg-gray-100 transition-colors">
                  Berlangganan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 bg-orange-600 text-white p-3 rounded-full shadow-lg hover:bg-orange-700 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
}
