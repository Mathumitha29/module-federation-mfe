import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

window.addEventListener('message', (event) => {
  if (event.origin !== 'http://localhost:3000') return;

  if (event.data && event.data.type === 'HOST_COOKIES') {
    const cookies = event.data.data;
    
    sessionStorage.setItem('hostCookies', JSON.stringify(cookies));
    
    Object.entries(cookies).forEach(([key, value]) => {
      sessionStorage.setItem(`host_${key}`, String(value));
    });
  }
});

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

export {};
