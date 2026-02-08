import Link from 'next/link';
import Dashboard from '../components/Dashboard';
import { UserProfile } from '../types/User';

const mockUserProfile: UserProfile = {
  id: 'USR001',
  firstName: 'Jane',
  lastName: 'Smith',
  email: 'jane.smith@example.com',
  role: 'Product Manager',
  department: 'Product',
  joinDate: '2022-06-10',
};

export default function DashboardPage() {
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
            color: 'white',
            backgroundColor: '#10b981',
            padding: '10px 20px',
            borderRadius: '6px',
            fontWeight: '500'
          }}>
            📊 Dashboard
          </Link>
          <Link href="/profile" style={{ 
            textDecoration: 'none', 
            color: '#666',
            padding: '10px 20px',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }}>
            👤 Profile
          </Link>
        </nav>

        <h1 style={{ fontSize: '36px', marginBottom: '10px', color: '#10b981' }}>
          📊 Dashboard Page
        </h1>
        <p style={{ color: '#666', marginBottom: '40px' }}>
          User profile dashboard in Next.js MFE
        </p>
        
        <Dashboard userProfile={mockUserProfile} />
      </div>
    </main>
  );
}
