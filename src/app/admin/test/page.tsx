'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminTestPage() {
  const [message, setMessage] = useState('');
  const router = useRouter();

  const forceLogin = () => {
    // Force set token
    document.cookie = 'admin_token=force_login_token_123; path=/; max-age=86400; SameSite=Strict';
    
    // Force set user data
    const userData = {
      id: '1',
      name: 'Test Admin',
      email: 'admin@test.com',
      role: 'admin'
    };
    localStorage.setItem('admin_user', JSON.stringify(userData));
    
    setMessage('Login forced! Token set. Redirecting to dashboard...');
    
    setTimeout(() => {
      router.push('/admin/dashboard');
    }, 1000);
  };

  const goToLogin = () => {
    router.push('/admin/login');
  };

  const goToDashboard = () => {
    router.push('/admin/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-center mb-6">Admin Test Page</h1>
        
        {message && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
            <p className="text-green-800 text-sm">{message}</p>
          </div>
        )}

        <div className="space-y-4">
          <button
            onClick={forceLogin}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            Force Login (No Password)
          </button>
          
          <button
            onClick={goToLogin}
            className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
          >
            Go to Login Page
          </button>
          
          <button
            onClick={goToDashboard}
            className="w-full bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700"
          >
            Go to Dashboard
          </button>
        </div>

        <div className="mt-6 p-3 bg-gray-50 rounded">
          <h3 className="font-semibold mb-2">Debug Info:</h3>
          <p className="text-xs">Current URL: {typeof window !== 'undefined' ? window.location.href : 'Loading...'}</p>
          <p className="text-xs">Token exists: {typeof document !== 'undefined' ? (document.cookie.includes('admin_token') ? 'Yes' : 'No') : 'Loading...'}</p>
        </div>
      </div>
    </div>
  );
}
