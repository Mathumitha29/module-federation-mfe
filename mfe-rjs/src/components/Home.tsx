import React from 'react';

interface HomeProps {
  onNavigate?: (path: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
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
          React Micro Frontend Component
        </p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '30px',
          marginBottom: '40px'
        }}>
          <div 
            onClick={() => onNavigate?.('/dashboard')}
            style={{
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
            }}
          >
            <div style={{ fontSize: '48px', marginBottom: '15px' }}>📊</div>
            <h2 style={{ fontSize: '24px', marginBottom: '10px', color: '#0070f3' }}>Dashboard</h2>
            <p style={{ color: '#666', fontSize: '14px' }}>
              View user profile dashboard
            </p>
          </div>

          <div 
            onClick={() => onNavigate?.('/profile')}
            style={{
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
            }}
          >
            <div style={{ fontSize: '48px', marginBottom: '15px' }}>👤</div>
            <h2 style={{ fontSize: '24px', marginBottom: '10px', color: '#0070f3' }}>Profile</h2>
            <p style={{ color: '#666', fontSize: '14px' }}>
              View detailed user information
            </p>
          </div>
        </div>

        <div style={{ 
          backgroundColor: 'white', 
          padding: '30px', 
          borderRadius: '12px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          border: '2px solid #0070f3'
        }}>
          <p style={{ color: '#666', fontSize: '14px' }}>
            React MFE component integrated in Next.js host app
          </p>
          <p style={{ color: '#0070f3', fontSize: '12px', marginTop: '10px', fontWeight: '500' }}>
            @mfe/rjs package
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
