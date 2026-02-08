'use client';

import React from 'react';

interface HomeProps {
  onNavigate?: (path: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div style={{ 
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
          Next.js Micro Frontend Component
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
              border: '2px solid #10b981'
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
            <h2 style={{ fontSize: '24px', marginBottom: '10px', color: '#10b981' }}>Dashboard</h2>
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
              border: '2px solid #10b981'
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
            <h2 style={{ fontSize: '24px', marginBottom: '10px', color: '#10b981' }}>Profile</h2>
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
          border: '2px solid #10b981'
        }}>
          <p style={{ color: '#666', fontSize: '14px' }}>
            Next.js MFE component integrated in Next.js host app
          </p>
          <p style={{ color: '#10b981', fontSize: '12px', marginTop: '10px', fontWeight: '500' }}>
            @mfe/njs package
          </p>
        </div>
      </div>
    </div>
  );
}
