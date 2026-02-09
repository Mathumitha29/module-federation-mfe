import { useRouter } from 'next/router';
import Link from 'next/link';
import { Home } from '@mfe/njs';

export default function NjsHomePage() {
  const router = useRouter();

  const handleNavigate = (path: string) => {
    // Route within mfe-njs context
    const njsRoutes: Record<string, string> = {
      '/dashboard': '/njs-dashboard',
      '/profile': '/njs-profile',
    };
    
    const targetPath = njsRoutes[path] || path;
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
        <Link href="/njs-dashboard" style={{ 
          textDecoration: 'none', 
          color: '#666',
          padding: '8px 16px',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }}>
          📊 Dashboard
        </Link>
        <Link href="/njs-profile" style={{ 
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
