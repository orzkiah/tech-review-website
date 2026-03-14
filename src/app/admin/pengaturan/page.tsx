'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Settings, Globe, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Linkedin, Save, Upload } from 'lucide-react';

interface WebsiteSettings {
  siteName: string;
  siteDescription: string;
  logo: string;
  favicon: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  socialMedia: {
    facebook: string;
    twitter: string;
    instagram: string;
    youtube: string;
    linkedin: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
  };
}

const SettingsPage = () => {
  const [settings, setSettings] = useState<WebsiteSettings>({
    siteName: 'TechReview Indonesia',
    siteDescription: 'Platform review produk teknologi terlengkap di Indonesia. Dapatkan informasi spesifikasi, harga, dan review mendalam untuk smartphone, laptop, kamera, dan gadget lainnya.',
    logo: 'https://images.unsplash.com/photo-1620712943543-4fc8a5a3f5c5?w=200&h=200&fit=crop',
    favicon: '/favicon.ico',
    contactEmail: 'info@techreview.id',
    contactPhone: '+62 21 1234 5678',
    address: 'Jakarta, Indonesia',
    socialMedia: {
      facebook: 'https://facebook.com/techreviewid',
      twitter: 'https://twitter.com/techreviewid',
      instagram: 'https://instagram.com/techreviewid',
      youtube: 'https://youtube.com/techreviewid',
      linkedin: 'https://linkedin.com/company/techreviewid'
    },
    seo: {
      metaTitle: 'TechReview Indonesia - Review Produk Teknologi Terlengkap',
      metaDescription: 'Platform review produk teknologi terlengkap di Indonesia. Dapatkan informasi spesifikasi, harga, dan review mendalam untuk smartphone, laptop, kamera, dan gadget.',
      keywords: 'review teknologi, smartphone, laptop, kamera, gadget, harga, spesifikasi'
    }
  });

  const [isSaving, setIsSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  const handleInputChange = (section: keyof WebsiteSettings, field: string, value: string) => {
    if (section === 'socialMedia' || section === 'seo') {
      setSettings(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value
        }
      }));
    } else {
      setSettings(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSavedMessage('');
    
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setSavedMessage('Pengaturan berhasil disimpan!');
      setTimeout(() => setSavedMessage(''), 3000);
    }, 1500);
  };

  const handleImageUpload = (field: 'logo' | 'favicon') => {
    // Simulate file upload
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        // In real app, upload to server and get URL
        const mockUrl = `https://images.unsplash.com/photo-${Date.now()}?w=200&h=200&fit=crop`;
        setSettings(prev => ({
          ...prev,
          [field]: mockUrl
        }));
      }
    };
    input.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pengaturan Website</h1>
        <p className="text-gray-600">Kelola konfigurasi dan pengaturan website</p>
      </div>

      {/* Success Message */}
      {savedMessage && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
          {savedMessage}
        </div>
      )}

      {/* General Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Pengaturan Umum
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="siteName">Nama Website</Label>
              <Input
                id="siteName"
                value={settings.siteName}
                onChange={(e) => handleInputChange('siteName' as keyof WebsiteSettings, 'siteName', e.target.value)}
                placeholder="TechReview Indonesia"
              />
            </div>
            
            <div>
              <Label htmlFor="contactEmail">Email Kontak</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="contactEmail"
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) => handleInputChange('siteName' as keyof WebsiteSettings, 'contactEmail', e.target.value)}
                  placeholder="info@techreview.id"
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="siteDescription">Deskripsi Website</Label>
            <Textarea
              id="siteDescription"
              value={settings.siteDescription}
              onChange={(e) => handleInputChange('siteName' as keyof WebsiteSettings, 'siteDescription', e.target.value)}
              placeholder="Deskripsi website..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="contactPhone">Telepon</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="contactPhone"
                  value={settings.contactPhone}
                  onChange={(e) => handleInputChange('siteName' as keyof WebsiteSettings, 'contactPhone', e.target.value)}
                  placeholder="+62 21 1234 5678"
                  className="pl-10"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="address">Alamat</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="address"
                  value={settings.address}
                  onChange={(e) => handleInputChange('siteName' as keyof WebsiteSettings, 'address', e.target.value)}
                  placeholder="Jakarta, Indonesia"
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Brand Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Brand & Logo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label>Logo Website</Label>
              <div className="mt-2 flex items-center space-x-4">
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 border">
                  <img 
                    src={settings.logo} 
                    alt="Logo"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/80x80?text=Logo';
                    }}
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleImageUpload('logo')}
                  className="flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Upload Logo
                </Button>
              </div>
            </div>
            
            <div>
              <Label>Favicon</Label>
              <div className="mt-2 flex items-center space-x-4">
                <div className="w-12 h-12 rounded overflow-hidden bg-gray-100 border">
                  <img 
                    src={settings.favicon} 
                    alt="Favicon"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/48x48?text=F';
                    }}
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleImageUpload('favicon')}
                  className="flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Upload Favicon
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Social Media Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Sosial Media</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Facebook</Label>
              <div className="relative">
                <Facebook className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  value={settings.socialMedia.facebook}
                  onChange={(e) => handleInputChange('socialMedia', 'facebook', e.target.value)}
                  placeholder="https://facebook.com/techreviewid"
                  className="pl-10"
                />
              </div>
            </div>
            
            <div>
              <Label>Twitter</Label>
              <div className="relative">
                <Twitter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  value={settings.socialMedia.twitter}
                  onChange={(e) => handleInputChange('socialMedia', 'twitter', e.target.value)}
                  placeholder="https://twitter.com/techreviewid"
                  className="pl-10"
                />
              </div>
            </div>
            
            <div>
              <Label>Instagram</Label>
              <div className="relative">
                <Instagram className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  value={settings.socialMedia.instagram}
                  onChange={(e) => handleInputChange('socialMedia', 'instagram', e.target.value)}
                  placeholder="https://instagram.com/techreviewid"
                  className="pl-10"
                />
              </div>
            </div>
            
            <div>
              <Label>YouTube</Label>
              <div className="relative">
                <Youtube className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  value={settings.socialMedia.youtube}
                  onChange={(e) => handleInputChange('socialMedia', 'youtube', e.target.value)}
                  placeholder="https://youtube.com/techreviewid"
                  className="pl-10"
                />
              </div>
            </div>
            
            <div>
              <Label>LinkedIn</Label>
              <div className="relative">
                <Linkedin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  value={settings.socialMedia.linkedin}
                  onChange={(e) => handleInputChange('socialMedia', 'linkedin', e.target.value)}
                  placeholder="https://linkedin.com/company/techreviewid"
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SEO Settings */}
      <Card>
        <CardHeader>
          <CardTitle>SEO Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="metaTitle">Meta Title</Label>
            <Input
              id="metaTitle"
              value={settings.seo.metaTitle}
              onChange={(e) => handleInputChange('seo', 'metaTitle', e.target.value)}
              placeholder="Meta title untuk SEO"
            />
          </div>
          
          <div>
            <Label htmlFor="metaDescription">Meta Description</Label>
            <Textarea
              id="metaDescription"
              value={settings.seo.metaDescription}
              onChange={(e) => handleInputChange('seo', 'metaDescription', e.target.value)}
              placeholder="Meta description untuk SEO"
              rows={3}
            />
          </div>
          
          <div>
            <Label htmlFor="keywords">Keywords</Label>
            <Input
              id="keywords"
              value={settings.seo.keywords}
              onChange={(e) => handleInputChange('seo', 'keywords', e.target.value)}
              placeholder="keyword1, keyword2, keyword3"
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button 
          onClick={handleSave}
          disabled={isSaving}
          className="bg-blue-600 hover:bg-blue-700"
        >
          {isSaving ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              Menyimpan...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Simpan Pengaturan
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default SettingsPage;
