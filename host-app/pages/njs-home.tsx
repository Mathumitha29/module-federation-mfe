import { useEffect, useState, useRef } from 'react';
import dynamic from 'next/dynamic';

function NjsHomeContent() {
  const [iframeHeight, setIframeHeight] = useState('100vh');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleBackToHost = () => {
    window.location.href = '/';
  };

  useEffect(() => {
    const updateHeight = () => {
      setIframeHeight(`${window.innerHeight}px`);
    };
    
    updateHeight();
    window.addEventListener('resize', updateHeight);
    
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  const getLatestCookies = () => {
    return {
      userId: 'user-njs-12345',
      sessionToken: `token-${Math.random().toString(36).substr(2, 9)}`,
      userName: 'John Doe',
      userRole: 'admin',
      timestamp: new Date().toISOString(),
      lastUpdated: new Date().toLocaleTimeString()
    };
  };

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const sendCookies = () => {
      const hostCookies = getLatestCookies();

      if (iframe.contentWindow) {
        iframe.contentWindow.postMessage(
          { type: 'HOST_COOKIES', data: hostCookies },
          'http://localhost:3002'
        );
      }
    };

    const handleIframeLoad = () => {
      setTimeout(sendCookies, 100);
      setTimeout(sendCookies, 500);
    };

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== 'http://localhost:3002') return;
      
      if (event.data.type === 'REQUEST_COOKIES_REFRESH') {
        sendCookies();
      }
    };

    iframe.addEventListener('load', handleIframeLoad);
    window.addEventListener('message', handleMessage);
    
    return () => {
      iframe.removeEventListener('load', handleIframeLoad);
      window.removeEventListener('message', handleMessage);
    };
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
            onClick={handleBackToHost}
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
        ref={iframeRef}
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

export default dynamic(() => Promise.resolve(NjsHomeContent), {
  ssr: false,
});
