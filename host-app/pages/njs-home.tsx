import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function NjsHome() {
  const router = useRouter();
  const [iframeHeight, setIframeHeight] = useState('100vh');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const updateHeight = () => {
      setIframeHeight(`${window.innerHeight}px`);
    };
    
    updateHeight();
    window.addEventListener('resize', updateHeight);
    
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  return (
    <div style={{ 
      margin: 0, 
      padding: 0, 
      width: '100%', 
      height: '100vh', 
      overflow: 'hidden',
      position: 'relative'
    }}>
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: '#10b981',
        color: 'white',
        padding: '10px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1000,
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button
            onClick={() => mounted && router.push('/')}
            style={{
              backgroundColor: 'white',
              color: '#10b981',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            ← Back to Host
          </button>
          <span style={{ fontSize: '16px', fontWeight: '600' }}>
            🟢 MFE-NJS (Next.js App)
          </span>
        </div>
        <span style={{ fontSize: '12px', opacity: 0.9 }}>
          Running on localhost:3000 (proxying 3002)
        </span>
      </div>
      
      <iframe
        src="http://localhost:3002"
        style={{
          width: '100%',
          height: iframeHeight,
          border: 'none',
          marginTop: '50px',
          display: 'block'
        }}
        title="MFE-NJS Application"
      />
    </div>
  );
}
