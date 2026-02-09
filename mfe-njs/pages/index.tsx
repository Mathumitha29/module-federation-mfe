import Link from 'next/link';
import { useEffect, useState } from 'react';

interface HostCookies {
  userId: string;
  sessionToken: string;
  userName: string;
  userRole: string;
  timestamp: string;
  lastUpdated: string;
}

export default function Home() {
  const [cookies, setCookies] = useState<HostCookies | null>(null);
  const [isInIframe, setIsInIframe] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<string>('');

  const requestCookieRefresh = () => {
    if (window.parent !== window) {
      window.parent.postMessage(
        { type: 'REQUEST_COOKIES_REFRESH' },
        'http://localhost:3000'
      );
    }
  };

  useEffect(() => {
    const inIframe = window.parent !== window;
    setIsInIframe(inIframe);
    setIsMounted(true);

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== 'http://localhost:3000') return;

      if (event.data && event.data.type === 'HOST_COOKIES') {
        const receivedCookies = event.data.data;
        
        sessionStorage.setItem('hostCookies', JSON.stringify(receivedCookies));
        
        Object.entries(receivedCookies).forEach(([key, value]) => {
          sessionStorage.setItem(`host_${key}`, String(value));
        });

        setCookies(receivedCookies);
        setLastUpdate(new Date().toLocaleTimeString());
      }
    };

    window.addEventListener('message', handleMessage);

    const existingCookies = sessionStorage.getItem('hostCookies');
    if (existingCookies) {
      setCookies(JSON.parse(existingCookies));
    }

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  return (
    <main style={{ 
      padding: '50px', 
      fontFamily: 'system-ui', 
      backgroundColor: '#f0fdf4', 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ maxWidth: '800px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px', color: '#10b981' }}>
          🟢 MFE-NJS Application
        </h1>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '50px' }}>
          Next.js Micro Frontend with Routing
        </p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '30px',
          marginBottom: '40px'
        }}>
          <Link href="/dashboard" style={{ textDecoration: 'none' }}>
            <div style={{
              backgroundColor: 'white',
              padding: '40px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              border: '2px solid #10b981'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 8px 12px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            }}>
              <div style={{ fontSize: '48px', marginBottom: '15px' }}>📊</div>
              <h2 style={{ fontSize: '24px', marginBottom: '10px', color: '#10b981' }}>Dashboard</h2>
              <p style={{ color: '#666', fontSize: '14px' }}>
                View user profile dashboard
              </p>
            </div>
          </Link>

          <Link href="/profile" style={{ textDecoration: 'none' }}>
            <div style={{
              backgroundColor: 'white',
              padding: '40px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              border: '2px solid #10b981'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 8px 12px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            }}>
              <div style={{ fontSize: '48px', marginBottom: '15px' }}>👤</div>
              <h2 style={{ fontSize: '24px', marginBottom: '10px', color: '#10b981' }}>Profile</h2>
              <p style={{ color: '#666', fontSize: '14px' }}>
                View detailed user information
              </p>
            </div>
          </Link>
        </div>

        {/* Cookie Display Section - Always Visible */}
        <div style={{ 
          backgroundColor: cookies ? '#dcfce7' : '#fef3c7', 
          padding: '20px', 
          borderRadius: '12px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          border: cookies ? '2px solid #22c55e' : '2px solid #fbbf24',
          marginBottom: '20px',
          textAlign: 'left'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3 style={{ fontSize: '18px', color: cookies ? '#15803d' : '#92400e', margin: 0, fontWeight: '600' }}>
              🍪 {cookies ? 'Cookies from Host App' : 'Waiting for Host Cookies...'}
            </h3>
            {isInIframe && cookies && (
              <button
                onClick={requestCookieRefresh}
                style={{
                  backgroundColor: '#10b981',
                  color: 'white',
                  border: 'none',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: '600'
                }}
              >
                🔄 Refresh Cookies
              </button>
            )}
          </div>
          {lastUpdate && (
            <p style={{ fontSize: '11px', color: '#059669', margin: '0 0 10px 0', textAlign: 'center' }}>
              Last updated: {lastUpdate}
            </p>
          )}
          {cookies ? (
            <div style={{ 
              backgroundColor: 'white', 
              padding: '15px', 
              borderRadius: '8px',
              fontSize: '14px',
              fontFamily: 'monospace',
              border: '1px solid #d1fae5'
            }}>
              {Object.entries(cookies).map(([key, value]) => (
                <div key={key} style={{ 
                  marginBottom: '10px',
                  padding: '8px',
                  backgroundColor: '#f0fdf4',
                  borderRadius: '4px',
                  borderLeft: '3px solid #22c55e'
                }}>
                  <span style={{ color: '#15803d', fontWeight: 'bold', fontSize: '13px' }}>{key}:</span>
                  <br />
                  <span style={{ color: '#374151', marginLeft: '10px', wordBreak: 'break-all' }}>{String(value)}</span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ 
              backgroundColor: 'white', 
              padding: '15px', 
              borderRadius: '8px',
              fontSize: '13px',
              color: '#92400e',
              textAlign: 'center',
              border: '1px solid #fef3c7'
            }}>
              {isMounted && (
                <p style={{ margin: 0 }}>
                  {isInIframe 
                    ? '⏳ Loading cookies from host application...'
                    : 'ℹ️ This page is running standalone. Open via host app to receive cookies.'}
                </p>
              )}
              {!isMounted && (
                <p style={{ margin: 0 }}>⏳ Initializing...</p>
              )}
            </div>
          )}
        </div>

        <div style={{ 
          backgroundColor: 'white', 
          padding: '30px', 
          borderRadius: '12px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          border: '2px solid #10b981'
        }}>
          <p style={{ color: '#666', fontSize: '14px' }}>
            This is a standalone Next.js app that exposes components via Module Federation
          </p>
          <p style={{ color: '#10b981', fontSize: '12px', marginTop: '10px', fontWeight: '500' }}>
            Port 3002
          </p>
        </div>
      </div>
    </main>
  );
}
