import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Users, Target, Award } from 'lucide-react';

export default function AboutPage() {
  const team = [
    {
      name: 'TechReview Team',
      role: 'Expert Reviewers',
      description: 'Tim profesional dengan pengalaman lebih dari 10 tahun di industri teknologi.'
    },
    {
      name: 'Content Specialists',
      role: 'Tech Writers',
      description: 'Penulis ahli yang menghasilkan konten berkualitas tentang teknologi terkini.'
    },
    {
      name: 'Research Team',
      role: 'Market Analysts',
      description: 'Analis pasar yang menyediakan data dan insight tentang trend teknologi.'
    }
  ];

  const values = [
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: 'Kepercayaan',
      description: 'Kami memberikan review yang jujur, transparan, dan tidak bias untuk membantu Anda membuat keputusan terbaik.'
    },
    {
      icon: <Target className="w-8 h-8 text-green-600" />,
      title: 'Kualitas',
      description: 'Setiap review melalui proses penelitian mendalam dan pengujian komprehensif sebelum dipublikasikan.'
    },
    {
      icon: <Users className="w-8 h-8 text-purple-600" />,
      title: 'Pengguna',
      description: 'Kami selalu mengutamakan kebutuhan dan kepentingan pembaca dalam setiap konten yang kami buat.'
    },
    {
      icon: <Award className="w-8 h-8 text-orange-600" />,
      title: 'Keunggulan',
      description: 'Terus berinovasi dan meningkatkan kualitas untuk memberikan informasi teknologi terbaik.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Tentang TechReview
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Platform review teknologi terpercaya yang membantu Anda membuat keputusan pembelian yang cerdas
            </p>
          </div>
        </section>

        {/* About Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Misi Kami
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  TechReview hadir untuk memberikan informasi yang akurat, komprehensif, dan mudah dipahami tentang berbagai produk teknologi. Kami percaya bahwa setiap orang berhak mendapatkan informasi yang jujur sebelum melakukan pembelian.
                </p>
                <p className="text-lg text-gray-700 mb-6">
                  Dengan tim ahli yang berpengalaman dan proses review yang ketat, kami berkomitmen untuk menjadi sumber informasi teknologi yang paling andal di Indonesia.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                  Kenapa Memilih TechReview?
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">Review tidak bias dan independen</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">Pengujian langsung dan mendalam</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">Informasi terkini dan relevan</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">Bandingkan produk dengan mudah</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">Komunitas pembaca yang aktif</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Values Section */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                Nilai-Nilai Kami
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {values.map((value, index) => (
                  <Card key={index} className="text-center p-6">
                    <CardContent className="pt-6">
                      <div className="flex justify-center mb-4">
                        {value.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">
                        {value.title}
                      </h3>
                      <p className="text-gray-600">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Team Section */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                Tim Kami
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {team.map((member, index) => (
                  <Card key={index} className="p-6">
                    <CardContent className="text-center">
                      <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <Users className="w-12 h-12 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {member.name}
                      </h3>
                      <p className="text-blue-600 font-medium mb-3">
                        {member.role}
                      </p>
                      <p className="text-gray-600">
                        {member.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-gray-100 py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  1000+
                </div>
                <div className="text-gray-600">
                  Produk Direview
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600 mb-2">
                  500K+
                </div>
                <div className="text-gray-600">
                  Pembaca Setia
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600 mb-2">
                  50+
                </div>
                <div className="text-gray-600">
                  Merek Partner
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600 mb-2">
                  10+
                </div>
                <div className="text-gray-600">
                  Tahun Pengalaman
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
