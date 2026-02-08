import dynamic from 'next/dynamic';
import { Suspense, useState } from 'react';
import Link from 'next/link';
import { UserInfo } from '../types/User';

const UserInfoRJS = dynamic(() => import('mfeRjs/UserInfo'), {
  ssr: false,
  loading: () => <div style={{ padding: '30px', textAlign: 'center' }}>Loading React User Info...</div>,
});

const UserInfoNJS = dynamic(() => import('mfeNjs/UserInfo'), {
  ssr: false,
  loading: () => <div style={{ padding: '30px', textAlign: 'center' }}>Loading Next.js User Info...</div>,
});

// Mock user data from host application
const userInfo: UserInfo = {
  id: 'USR2026',
  username: 'alicejohnson',
  email: 'alice.johnson@company.com',
  phone: '+1 (555) 234-5678',
  address: {
    street: '789 Tech Boulevard',
    city: 'Seattle',
    state: 'WA',
    zipCode: '98101',
    country: 'USA',
  },
  preferences: {
    theme: 'light',
    language: 'English',
    notifications: true,
  },
};

export default function ProfilePage() {
  const [selectedMFE, setSelectedMFE] = useState<'rjs' | 'njs' | 'both'>('both');

  return (
    <main style={{ 
      padding: '50px', 
      fontFamily: 'system-ui', 
      backgroundColor: '#fafafa', 
      minHeight: '100vh' 
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Navigation */}
        <nav style={{ 
          marginBottom: '40px', 
          display: 'flex', 
          gap: '15px', 
          alignItems: 'center',
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <Link href="/" style={{ 
            textDecoration: 'none', 
            color: '#666',
            padding: '10px 20px',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }}>
            ← Home
          </Link>
          <Link href="/dashboard" style={{ 
            textDecoration: 'none', 
            color: '#666',
            padding: '10px 20px',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }}>
            📊 Dashboard
          </Link>
          <Link href="/profile" style={{ 
            textDecoration: 'none', 
            color: 'white',
            backgroundColor: '#10b981',
            padding: '10px 20px',
            borderRadius: '6px',
            fontWeight: '500'
          }}>
            👤 Profile
          </Link>
        </nav>

        <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>
          👤 User Profile Information
        </h1>
        <p style={{ color: '#666', marginBottom: '30px' }}>
          Detailed user info components loaded from MFE-RJS and MFE-NJS with data from host
        </p>

        {/* MFE Selector Buttons */}
        <div style={{ 
          marginBottom: '30px',
          display: 'flex',
          gap: '15px',
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <button
            onClick={() => setSelectedMFE('rjs')}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              backgroundColor: selectedMFE === 'rjs' ? '#0070f3' : 'white',
              color: selectedMFE === 'rjs' ? 'white' : '#0070f3',
              border: '2px solid #0070f3',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '500',
              transition: 'all 0.2s',
            }}
          >
            🔵 Load from MFE-RJS
          </button>
          <button
            onClick={() => setSelectedMFE('njs')}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              backgroundColor: selectedMFE === 'njs' ? '#10b981' : 'white',
              color: selectedMFE === 'njs' ? 'white' : '#10b981',
              border: '2px solid #10b981',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '500',
              transition: 'all 0.2s',
            }}
          >
            🟢 Load from MFE-NJS
          </button>
          <button
            onClick={() => setSelectedMFE('both')}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              backgroundColor: selectedMFE === 'both' ? '#6366f1' : 'white',
              color: selectedMFE === 'both' ? 'white' : '#6366f1',
              border: '2px solid #6366f1',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '500',
              transition: 'all 0.2s',
            }}
          >
            🔵🟢 Load Both
          </button>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }}>
          {(selectedMFE === 'rjs' || selectedMFE === 'both') && (
            <Suspense fallback={<div>Loading React User Info...</div>}>
              <UserInfoRJS userInfo={userInfo} />
            </Suspense>
          )}

          {(selectedMFE === 'njs' || selectedMFE === 'both') && (
            <Suspense fallback={<div>Loading Next.js User Info...</div>}>
              <UserInfoNJS userInfo={userInfo} />
            </Suspense>
          )}
        </div>
      </div>
    </main>
  );
}
