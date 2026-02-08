import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ 
      padding: '50px', 
      fontFamily: 'system-ui', 
      backgroundColor: '#fafafa', 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ maxWidth: '800px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px', color: '#333' }}>
          🏠 Host Application
        </h1>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '50px' }}>
          Package-based Micro-Frontend Architecture Demo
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
              border: '2px solid #e5e5e5'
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
              <h2 style={{ fontSize: '24px', marginBottom: '10px', color: '#333' }}>Dashboard</h2>
              <p style={{ color: '#666', fontSize: '14px' }}>
                View user profile dashboards from both MFE packages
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
              border: '2px solid #e5e5e5'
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
              <h2 style={{ fontSize: '24px', marginBottom: '10px', color: '#333' }}>Profile</h2>
              <p style={{ color: '#666', fontSize: '14px' }}>
                View detailed user information from both MFE packages
              </p>
            </div>
          </Link>
        </div>

        <div style={{ 
          backgroundColor: 'white', 
          padding: '30px', 
          borderRadius: '12px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          marginBottom: '30px'
        }}>
          <h3 style={{ fontSize: '20px', marginBottom: '15px', color: '#333' }}>
            📦 MFE Packages
          </h3>
          <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
            This host application uses components from local MFE packages:
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <div style={{ padding: '15px 25px', backgroundColor: '#f0f9ff', borderRadius: '8px', border: '2px solid #0070f3' }}>
              <strong style={{ color: '#0070f3' }}>@mfe/rjs</strong>
              <p style={{ fontSize: '12px', color: '#666', margin: '5px 0 0 0' }}>React Components Package</p>
            </div>
            <div style={{ padding: '15px 25px', backgroundColor: '#f0fdf4', borderRadius: '8px', border: '2px solid #10b981' }}>
              <strong style={{ color: '#10b981' }}>@mfe/njs</strong>
              <p style={{ fontSize: '12px', color: '#666', margin: '5px 0 0 0' }}>Next.js Components Package</p>
            </div>
          </div>
        </div>

        {/* MFE Home Pages */}
        <div style={{ 
          backgroundColor: 'white', 
          padding: '30px', 
          borderRadius: '12px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          marginBottom: '30px'
        }}>
          <h3 style={{ fontSize: '20px', marginBottom: '15px', color: '#333' }}>
            🏠 MFE Home Components
          </h3>
          <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
            Access the Home components from each MFE package:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <Link href="/rjs-home" style={{ textDecoration: 'none' }}>
              <div style={{
                backgroundColor: '#f0f9ff',
                color: '#0070f3',
                padding: '20px',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                border: '2px solid #0070f3',
                display: 'flex',
                alignItems: 'center',
                gap: '15px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,112,243,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
              }}>
                <div style={{ fontSize: '32px' }}>🔵</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '5px' }}>
                    React MFE Home
                  </div>
                  <div style={{ fontSize: '13px', opacity: '0.8' }}>
                    Home component from @mfe/rjs with navigation controls
                  </div>
                </div>
                <div style={{ fontSize: '20px' }}>→</div>
              </div>
            </Link>
            
            <Link href="/njs-home" style={{ textDecoration: 'none' }}>
              <div style={{
                backgroundColor: '#f0fdf4',
                color: '#10b981',
                padding: '20px',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                border: '2px solid #10b981',
                display: 'flex',
                alignItems: 'center',
                gap: '15px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 8px rgba(16,185,129,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
              }}>
                <div style={{ fontSize: '32px' }}>🟢</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '5px' }}>
                    Next.js MFE Home
                  </div>
                  <div style={{ fontSize: '13px', opacity: '0.8' }}>
                    Home component from @mfe/njs with navigation controls
                  </div>
                </div>
                <div style={{ fontSize: '20px' }}>→</div>
              </div>
            </Link>
          </div>
        </div>

        {/* View All Components from Each MFE */}
        <div style={{ 
          backgroundColor: 'white', 
          padding: '30px', 
          borderRadius: '12px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ fontSize: '20px', marginBottom: '15px', color: '#333' }}>
            🚀 View All MFE Components
          </h3>
          <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
            Explore all components from each micro-frontend package:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <Link href="/mfe-rjs" style={{ textDecoration: 'none' }}>
              <div style={{
                backgroundColor: '#0070f3',
                color: 'white',
                padding: '25px',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 2px 4px rgba(0,112,243,0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 6px 12px rgba(0,112,243,0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,112,243,0.3)';
              }}>
                <div style={{ fontSize: '32px', marginBottom: '10px' }}>🔵</div>
                <div style={{ fontSize: '16px', fontWeight: '600' }}>View MFE-RJS</div>
                <div style={{ fontSize: '12px', opacity: '0.9', marginTop: '5px' }}>
                  All React Components
                </div>
              </div>
            </Link>

            <Link href="/mfe-njs" style={{ textDecoration: 'none' }}>
              <div style={{
                backgroundColor: '#10b981',
                color: 'white',
                padding: '25px',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 2px 4px rgba(16,185,129,0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 6px 12px rgba(16,185,129,0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(16,185,129,0.3)';
              }}>
                <div style={{ fontSize: '32px', marginBottom: '10px' }}>🟢</div>
                <div style={{ fontSize: '16px', fontWeight: '600' }}>View MFE-NJS</div>
                <div style={{ fontSize: '12px', opacity: '0.9', marginTop: '5px' }}>
                  All Next.js Components
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
