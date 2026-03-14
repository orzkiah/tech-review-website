import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Eye, Lock, Database } from 'lucide-react';

export default function PrivacyPolicyPage() {
  const sections = [
    {
      icon: <Shield className="w-6 h-6 text-blue-600" />,
      title: 'Informasi yang Kami Kumpulkan',
      content: [
        'Informasi pribadi yang Anda berikan secara sukarela (nama, email, dll)',
        'Data penggunaan website (halaman yang dikunjungi, waktu akses)',
        'Informasi perangkat (browser, sistem operasi, alamat IP)',
        'Cookie dan data tracking untuk pengalaman yang lebih baik'
      ]
    },
    {
      icon: <Eye className="w-6 h-6 text-green-600" />,
      title: 'Bagaimana Kami Menggunakan Informasi',
      content: [
        'Menyediakan dan memelihara layanan website',
        'Mengirim newsletter dan update (dengan persetujuan Anda)',
        'Menganalisis penggunaan untuk meningkatkan layanan',
        'Merespon pertanyaan dan permintaan dukungan',
        'Melindungi keamanan dan mencegah penyalahgunaan'
      ]
    },
    {
      icon: <Lock className="w-6 h-6 text-purple-600" />,
      title: 'Keamanan Data',
      content: [
        'Data dienkripsi dengan teknologi SSL/TLS',
        'Akses terbatas untuk staf yang berwenang',
        'Backup data secara berkala',
        'Update keamanan rutin pada sistem',
        'Monitoring aktif untuk mendeteksi ancaman'
      ]
    },
    {
      icon: <Database className="w-6 h-6 text-orange-600" />,
      title: 'Berbagi Data Pihak Ketiga',
      content: [
        'Kami tidak menjual data pribadi kepada pihak ketiga',
        'Data hanya dibagikan dengan persetujuan eksplisit Anda',
        'Partner tepercaya untuk layanan analitik (Google Analytics)',
        'Penyedia layanan email untuk newsletter',
        'Otoritas hukum jika diwajibkan oleh undang-undang'
      ]
    }
  ];

  const rights = [
    {
      title: 'Hak Akses Data',
      description: 'Anda berhak mengetahui data pribadi yang kami simpan tentang Anda.'
    },
    {
      title: 'Hak Koreksi',
      description: 'Anda dapat memperbarui atau mengoreksi data pribadi yang tidak akurat.'
    },
    {
      title: 'Hak Penghapusan',
      description: 'Anda dapat meminta penghapusan data pribadi sesuai dengan ketentuan yang berlaku.'
    },
    {
      title: 'Hak Pembatasan',
      description: 'Anda dapat membatasi pengolahan data pribadi Anda dalam kondisi tertentu.'
    },
    {
      title: 'Hak Portabilitas',
      description: 'Anda dapat meminta transfer data Anda ke layanan lain.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Kebijakan Privasi
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Kami melindungi privasi Anda dengan serius dan transparan
            </p>
            <p className="text-sm opacity-90">
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="mb-12">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Komitmen Privasi Kami
                  </h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Di TechReview, privasi Anda adalah prioritas utama kami. Kebijakan privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, melindungi, dan membagi informasi Anda saat menggunakan website kami.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Dengan menggunakan website TechReview, Anda menyetujui praktik-praktik yang dijelaskan dalam kebijakan ini. Kami berkomitmen untuk transparan dan memberikan Anda kontrol atas data pribadi Anda.
                  </p>
                </CardContent>
              </Card>

              {/* Main Sections */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {sections.map((section, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        {section.icon}
                        <span className="ml-3">{section.title}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {section.content.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* User Rights */}
              <Card className="mb-12">
                <CardHeader>
                  <CardTitle>Hak Anda Sebagai Pengguna</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {rights.map((right, index) => (
                      <div key={index} className="flex items-start">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                          <span className="text-blue-600 font-semibold text-sm">
                            {index + 1}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {right.title}
                          </h4>
                          <p className="text-gray-600 text-sm">
                            {right.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Cookies Policy */}
              <Card className="mb-12">
                <CardHeader>
                  <CardTitle>Kebijakan Cookie</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-gray-700">
                      Kami menggunakan cookie dan teknologi serupa untuk meningkatkan pengalaman Anda di website kami:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-2">Cookie Esensial</h4>
                        <p className="text-sm text-gray-600">
                          Diperlukan untuk fungsi dasar website seperti login dan keamanan.
                        </p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-2">Cookie Analitik</h4>
                        <p className="text-sm text-gray-600">
                          Membantu kami memahami cara pengguna berinteraksi dengan website.
                        </p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-2">Cookie Performa</h4>
                        <p className="text-sm text-gray-600">
                          Mengingat preferensi Anda untuk pengalaman yang lebih personal.
                        </p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-2">Cookie Marketing</h4>
                        <p className="text-sm text-gray-600">
                          Digunakan untuk menampilkan iklan yang relevan dengan minat Anda.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact for Privacy */}
              <Card>
                <CardHeader>
                  <CardTitle>Pertanyaan Tentang Privasi?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-6">
                    Jika Anda memiliki pertanyaan tentang kebijakan privasi kami atau ingin menggunakan hak privasi Anda, silakan hubungi kami:
                  </p>
                  <div className="space-y-2">
                    <p className="text-gray-600">
                      <strong>Email:</strong> privacy@techreview.com
                    </p>
                    <p className="text-gray-600">
                      <strong>Subject:</strong> Permintaan Privasi
                    </p>
                    <p className="text-gray-600">
                      <strong>Waktu Respon:</strong> 7-14 hari kerja
                    </p>
                  </div>
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Penting:</strong> Untuk permintaan terkait data pribadi, harap sertakan informasi identifikasi yang cukup agar kami dapat memverifikasi identitas Anda.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
