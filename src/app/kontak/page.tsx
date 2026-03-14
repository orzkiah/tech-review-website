'use client';

import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, MessageSquare, Clock } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubmitMessage('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      setSubmitMessage('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6 text-blue-600" />,
      title: 'Email',
      content: 'info@techreview.com',
      description: 'Kirim email untuk pertanyaan umum'
    },
    {
      icon: <Phone className="w-6 h-6 text-green-600" />,
      title: 'Telepon',
      content: '+62 21 1234 5678',
      description: 'Senin - Jumat, 09:00 - 18:00 WIB'
    },
    {
      icon: <MapPin className="w-6 h-6 text-red-600" />,
      title: 'Alamat',
      content: 'Jakarta, Indonesia',
      description: 'Kantor pusat TechReview Indonesia'
    }
  ];

  const faqs = [
    {
      question: 'Bagaimana cara saya bisa menjadi reviewer di TechReview?',
      answer: 'Kami selalu terbuka untuk reviewer baru. Kirim CV dan portofolio review Anda ke email kami.'
    },
    {
      question: 'Apakah review di TechReview berbayar?',
      answer: 'Tidak, semua review kami independen dan tidak dibayar oleh merek mana pun untuk menjaga objektivitas.'
    },
    {
      question: 'Bagaimana saya bisa request review produk tertentu?',
      answer: 'Anda bisa mengirim request produk melalui form kontak atau media sosial kami.'
    },
    {
      question: 'Apakah TechReview menerima kerjasama?',
      answer: 'Ya, kami terbuka untuk kerjasama yang relevan dan tidak mengganggu independensi kami.'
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
              Hubungi Kami
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Kami siap membantu dan menjawab pertanyaan Anda tentang teknologi
            </p>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {contactInfo.map((info, index) => (
                <Card key={index} className="text-center p-6">
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      {info.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {info.title}
                    </h3>
                    <p className="text-lg text-gray-700 mb-2">
                      {info.content}
                    </p>
                    <p className="text-sm text-gray-500">
                      {info.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageSquare className="w-6 h-6 mr-2 text-blue-600" />
                    Kirim Pesan
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Subjek *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Pertanyaan tentang produk"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Pesan *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Tulis pesan Anda di sini..."
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full"
                    >
                      {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                    </Button>

                    {submitMessage && (
                      <div className={`p-4 rounded-lg text-center ${
                        submitMessage.includes('terkirim') 
                          ? 'bg-green-50 text-green-800 border border-green-200' 
                          : 'bg-red-50 text-red-800 border border-red-200'
                      }`}>
                        {submitMessage}
                      </div>
                    )}
                  </form>
                </CardContent>
              </Card>

              {/* Office Hours & FAQ */}
              <div className="space-y-8">
                {/* Office Hours */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Clock className="w-6 h-6 mr-2 text-blue-600" />
                      Jam Operasional
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="font-medium">Senin - Jumat:</span>
                        <span>09:00 - 18:00 WIB</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Sabtu:</span>
                        <span>10:00 - 16:00 WIB</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Minggu:</span>
                        <span>Tutup</span>
                      </div>
                    </div>
                    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-800">
                        <strong>Catatan:</strong> Respon email mungkin memerlukan waktu 1-2 hari kerja.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* FAQ */}
                <Card>
                  <CardHeader>
                    <CardTitle>Pertanyaan Umum</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {faqs.map((faq, index) => (
                        <div key={index} className="border-b last:border-b-0 pb-4 last:pb-0">
                          <h4 className="font-medium text-gray-900 mb-2">
                            {faq.question}
                          </h4>
                          <p className="text-gray-600 text-sm">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Social Media */}
        <section className="bg-gray-100 py-12">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Ikuti Kami di Media Sosial
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Dapatkan update terbaru tentang review produk dan tips teknologi melalui media sosial kami
            </p>
            <div className="flex justify-center space-x-6">
              <Button variant="outline" size="lg">
                Facebook
              </Button>
              <Button variant="outline" size="lg">
                Twitter
              </Button>
              <Button variant="outline" size="lg">
                Instagram
              </Button>
              <Button variant="outline" size="lg">
                YouTube
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
