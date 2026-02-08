import { useRouter } from 'next/router';
import Link from 'next/link';
import { Home } from '@mfe/rjs';

export default function RjsHomePage() {
  const router = useRouter();

  const handleNavigate = (path: string) => {
    // Route within mfe-rjs context
    const rjsRoutes: Record<string, string> = {
      '/dashboard': '/rjs-dashboard',
      '/profile': '/rjs-profile',
    };
    
    const targetPath = rjsRoutes[path] || path;
    router.push(targetPath);
  };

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
        <Link href="/" style={{ 
          textDecoration: 'none', 
          color: '#666',
          padding: '8px 16px',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }}>
          ← Main Home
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
        <Link href="/rjs-profile" style={{ 
          textDecoration: 'none', 
          color: '#666',
          padding: '8px 16px',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }}>
          👤 Profile
        </Link>
      </nav>

      {/* Add top padding to account for fixed nav */}
      <div style={{ paddingTop: '70px' }}>
        <Home onNavigate={handleNavigate} />
      </div>
    </main>
  );
}
