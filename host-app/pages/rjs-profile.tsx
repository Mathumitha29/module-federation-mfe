import { useRouter } from 'next/router';
import Link from 'next/link';
import { UserInfoComponent } from '@mfe/rjs';

export default function RjsProfilePage() {
  const router = useRouter();

  return (
    <main>
      {/* Navigation Bar */}
      <nav style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        padding: '15px 30px',
        zIndex: 1000,
        display: 'flex',
        gap: '15px',
        alignItems: 'center'
      }}>
        <Link href="/rjs-home" style={{ 
          textDecoration: 'none', 
          color: '#666',
          padding: '8px 16px',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }}>
          ← Back to MFE-RJS Home
        </Link>
        <Link href="/rjs-dashboard" style={{ 
          textDecoration: 'none', 
          color: '#666',
          padding: '8px 16px',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }}>
          📊 Dashboard
        </Link>
        <Link href="/" style={{ 
          textDecoration: 'none', 
          color: '#666',
          padding: '8px 16px',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }}>
          🏠 Main Home
        </Link>
      </nav>

      {/* Add top padding to account for fixed nav */}
      <div style={{ paddingTop: '70px' }}>
        <UserInfoComponent />
      </div>
    </main>
  );
}
