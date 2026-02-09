import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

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
    setIsInIframe(window.parent !== window);

    const storedCookies = sessionStorage.getItem('hostCookies');
    if (storedCookies) {
      setCookies(JSON.parse(storedCookies));
    }

    const interval = setInterval(() => {
      const updatedCookies = sessionStorage.getItem('hostCookies');
      if (updatedCookies) {
        const parsed = JSON.parse(updatedCookies);
        setCookies(parsed);
        if (parsed.lastUpdated) {
          setLastUpdate(parsed.lastUpdated);
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ 
      padding: '50px', 
      fontFamily: 'system-ui', 
      backgroundColor: '#f0f9ff', 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ maxWidth: '800px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px', color: '#0070f3' }}>
          🔵 MFE-RJS Application
        </h1>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '50px' }}>
          React Micro Frontend with Routing
        </p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '30px',
          marginBottom: '40px'
        }}>
          <Link to="/dashboard" style={{ textDecoration: 'none' }}>
            <div style={{
              backgroundColor: 'white',
              padding: '40px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              border: '2px solid #0070f3'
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
              <h2 style={{ fontSize: '24px', marginBottom: '10px', color: '#0070f3' }}>Dashboard</h2>
              <p style={{ color: '#666', fontSize: '14px' }}>
                View user profile dashboard
              </p>
            </div>
          </Link>

          <Link to="/profile" style={{ textDecoration: 'none' }}>
            <div style={{
              backgroundColor: 'white',
              padding: '40px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              border: '2px solid #0070f3'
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
              <h2 style={{ fontSize: '24px', marginBottom: '10px', color: '#0070f3' }}>Profile</h2>
              <p style={{ color: '#666', fontSize: '14px' }}>
                View detailed user information
              </p>
            </div>
          </Link>
        </div>

        {cookies && (
          <div style={{ 
            backgroundColor: '#e0f2fe', 
            padding: '20px', 
            borderRadius: '12px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            border: '2px solid #0ea5e9',
            marginBottom: '20px',
            textAlign: 'left'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h3 style={{ fontSize: '18px', color: '#0369a1', margin: 0, fontWeight: '600' }}>
                🍪 Cookies from Host App
              </h3>
              {isInIframe && (
                <button
                  onClick={requestCookieRefresh}
                  style={{
                    backgroundColor: '#0070f3',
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
              <p style={{ fontSize: '11px', color: '#0284c7', margin: '0 0 10px 0', textAlign: 'center' }}>
                Last updated: {lastUpdate}
              </p>
            )}
            <div style={{ 
              backgroundColor: 'white', 
              padding: '15px', 
              borderRadius: '8px',
              fontSize: '13px',
              fontFamily: 'monospace'
            }}>
              {Object.entries(cookies).map(([key, value]) => (
                <div key={key} style={{ marginBottom: '8px' }}>
                  <span style={{ color: '#0369a1', fontWeight: 'bold' }}>{key}:</span>{' '}
                  <span style={{ color: '#666' }}>{String(value)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ 
          backgroundColor: 'white', 
          padding: '30px', 
          borderRadius: '12px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          border: '2px solid #0070f3'
        }}>
          <p style={{ color: '#666', fontSize: '14px' }}>
            This is a standalone React app that exposes components via Module Federation
          </p>
          <p style={{ color: '#0070f3', fontSize: '12px', marginTop: '10px', fontWeight: '500' }}>
            Port 3001
          </p>
        </div>
      </div>
    </div>
  );
}
