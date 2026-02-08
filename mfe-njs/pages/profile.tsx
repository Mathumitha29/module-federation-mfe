import Link from 'next/link';
import UserInfoComponent from '../components/UserInfo';
import { UserInfo } from '../types/User';

const mockUserInfo: UserInfo = {
  id: 'USR001',
  username: 'janesmith',
  email: 'jane.smith@example.com',
  phone: '+1 (555) 987-6543',
  address: {
    street: '456 Oak Avenue',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'USA',
  },
  preferences: {
    theme: 'dark',
    language: 'English',
    notifications: false,
  },
};

export default function ProfilePage() {
  return (
    <main style={{ 
      padding: '50px', 
      fontFamily: 'system-ui', 
      backgroundColor: '#f0fdf4', 
      minHeight: '100vh' 
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Navigation */}
        <nav style={{ 
          marginBottom: '40px', 
          display: 'flex', 
          gap: '15px', 
          alignItems: 'center',
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          border: '2px solid #10b981'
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

        <h1 style={{ fontSize: '36px', marginBottom: '10px', color: '#10b981' }}>
          👤 Profile Page
        </h1>
        <p style={{ color: '#666', marginBottom: '40px' }}>
          Detailed user information in Next.js MFE
        </p>
        
        <UserInfoComponent userInfo={mockUserInfo} />
      </div>
    </main>
  );
}
