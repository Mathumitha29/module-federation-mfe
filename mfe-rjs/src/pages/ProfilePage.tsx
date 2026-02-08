import React from 'react';
import { Link } from 'react-router-dom';
import UserInfoComponent from '../components/UserInfo';
import { UserInfo } from '../types/User';

const mockUserInfo: UserInfo = {
  id: 'USR001',
  username: 'johndoe',
  email: 'john.doe@example.com',
  phone: '+1 (555) 123-4567',
  address: {
    street: '123 Main Street',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105',
    country: 'USA',
  },
  preferences: {
    theme: 'light',
    language: 'English',
    notifications: true,
  },
};

export default function ProfilePage() {
  return (
    <div style={{ 
      padding: '50px', 
      fontFamily: 'system-ui', 
      backgroundColor: '#f0f9ff', 
      minHeight: '100vh' 
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Navigation */}
        <nav style={{ 
          marginBottom: '40px', 
          display: 'flex', 
          gap: '15px', 
          alignItems: 'center',
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          border: '2px solid #0070f3'
        }}>
          <Link to="/" style={{ 
            textDecoration: 'none', 
            color: '#666',
            padding: '10px 20px',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }}>
            ← Home
          </Link>
          <Link to="/dashboard" style={{ 
            textDecoration: 'none', 
            color: '#666',
            padding: '10px 20px',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }}>
            📊 Dashboard
          </Link>
          <Link to="/profile" style={{ 
            textDecoration: 'none', 
            color: 'white',
            backgroundColor: '#0070f3',
            padding: '10px 20px',
            borderRadius: '6px',
            fontWeight: '500'
          }}>
            👤 Profile
          </Link>
        </nav>

        <h1 style={{ fontSize: '36px', marginBottom: '10px', color: '#0070f3' }}>
          👤 Profile Page
        </h1>
        <p style={{ color: '#666', marginBottom: '40px' }}>
          Detailed user information in React MFE
        </p>
        
        <UserInfoComponent userInfo={mockUserInfo} />
      </div>
    </div>
  );
}
