import Link from 'next/link';
import { Button, Dashboard, UserInfoComponent } from '@mfe/njs';
import { UserProfile, UserInfo } from '@mfe/njs';

// Mock user data
const userProfile: UserProfile = {
  id: 'USR2026',
  firstName: 'Alice',
  lastName: 'Johnson',
  email: 'alice.johnson@company.com',
  role: 'Engineering Manager',
  department: 'Engineering',
  joinDate: '2024-03-20',
};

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

export default function MfeNjsPage() {
  return (
    <main style={{ 
      padding: '50px', 
      fontFamily: 'system-ui', 
      backgroundColor: '#fafafa', 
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
          <Link href="/mfe-rjs" style={{ 
            textDecoration: 'none', 
            color: '#666',
            padding: '10px 20px',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }}>
            🔵 MFE-RJS Components
          </Link>
          <Link href="/mfe-njs" style={{ 
            textDecoration: 'none', 
            color: 'white',
            backgroundColor: '#10b981',
            padding: '10px 20px',
            borderRadius: '6px',
            fontWeight: '500'
          }}>
            🟢 MFE-NJS Components
          </Link>
        </nav>

        <div style={{
          backgroundColor: '#f0fdf4',
          padding: '30px',
          borderRadius: '12px',
          border: '3px solid #10b981',
          marginBottom: '40px'
        }}>
          <h1 style={{ fontSize: '36px', marginBottom: '10px', color: '#10b981' }}>
            🟢 Next.js MFE Components (@mfe/njs)
          </h1>
          <p style={{ color: '#666', marginBottom: '0' }}>
            All components from the Next.js-based micro-frontend package
          </p>
        </div>

        {/* Button Component */}
        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          marginBottom: '30px'
        }}>
          <h2 style={{ color: '#10b981', marginBottom: '20px' }}>
            Button Component
          </h2>
          <Button />
        </div>

        {/* Dashboard Component */}
        <div style={{
          marginBottom: '30px'
        }}>
          <Dashboard userProfile={userProfile} />
        </div>

        {/* UserInfo Component */}
        <div>
          <UserInfoComponent userInfo={userInfo} />
        </div>
      </div>
    </main>
  );
}
