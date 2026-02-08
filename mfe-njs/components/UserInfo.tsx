'use client';

import React from 'react';
import { UserInfo } from '../types/User';

const defaultUserInfo: UserInfo = {
  id: 'USR001',
  username: 'janesmith',
  email: 'jane.smith@example.com',
  phone: '+1 (555) 987-6543',
  address: {
    street: '456 Oak Avenue',
    city: 'Seattle',
    state: 'WA',
    zipCode: '98101',
    country: 'USA',
  },
  preferences: {
    theme: 'light',
    language: 'English',
    notifications: true,
  },
};

interface UserInfoProps {
  userInfo?: UserInfo;
}

export default function UserInfoComponent({ userInfo = defaultUserInfo }: UserInfoProps) {
  return (
    <div style={{ 
      padding: '30px', 
      fontFamily: 'system-ui',
      backgroundColor: '#f0fdf4',
      borderRadius: '8px',
      border: '2px solid #10b981'
    }}>
      <h2 style={{ color: '#10b981', marginBottom: '20px' }}>
        🟢 Next.js User Info (MFE-NJS)
      </h2>
      
      <div style={{ 
        backgroundColor: 'white', 
        padding: '20px', 
        borderRadius: '6px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ marginBottom: '25px' }}>
          <h3 style={{ color: '#10b981', marginBottom: '15px', fontSize: '18px' }}>
            📧 Contact Information
          </h3>
          <div style={{ paddingLeft: '10px' }}>
            <p style={{ margin: '8px 0' }}>
              <strong>Username:</strong> {userInfo.username}
            </p>
            <p style={{ margin: '8px 0' }}>
              <strong>Email:</strong> {userInfo.email}
            </p>
            <p style={{ margin: '8px 0' }}>
              <strong>Phone:</strong> {userInfo.phone}
            </p>
          </div>
        </div>

        <div style={{ marginBottom: '25px' }}>
          <h3 style={{ color: '#10b981', marginBottom: '15px', fontSize: '18px' }}>
            📍 Address
          </h3>
          <div style={{ paddingLeft: '10px' }}>
            <p style={{ margin: '8px 0' }}>
              <strong>Street:</strong> {userInfo.address.street}
            </p>
            <p style={{ margin: '8px 0' }}>
              <strong>City:</strong> {userInfo.address.city}
            </p>
            <p style={{ margin: '8px 0' }}>
              <strong>State:</strong> {userInfo.address.state}
            </p>
            <p style={{ margin: '8px 0' }}>
              <strong>Zip Code:</strong> {userInfo.address.zipCode}
            </p>
            <p style={{ margin: '8px 0' }}>
              <strong>Country:</strong> {userInfo.address.country}
            </p>
          </div>
        </div>

        <div>
          <h3 style={{ color: '#10b981', marginBottom: '15px', fontSize: '18px' }}>
            ⚙️ Preferences
          </h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '10px',
            paddingLeft: '10px'
          }}>
            <div style={{ 
              padding: '10px', 
              backgroundColor: '#f0fdf4', 
              borderRadius: '6px',
              textAlign: 'center'
            }}>
              <strong>Theme</strong>
              <p style={{ margin: '5px 0 0 0', textTransform: 'capitalize' }}>
                {userInfo.preferences.theme}
              </p>
            </div>
            <div style={{ 
              padding: '10px', 
              backgroundColor: '#f0fdf4', 
              borderRadius: '6px',
              textAlign: 'center'
            }}>
              <strong>Language</strong>
              <p style={{ margin: '5px 0 0 0' }}>
                {userInfo.preferences.language}
              </p>
            </div>
            <div style={{ 
              padding: '10px', 
              backgroundColor: '#f0fdf4', 
              borderRadius: '6px',
              textAlign: 'center'
            }}>
              <strong>Notifications</strong>
              <p style={{ margin: '5px 0 0 0' }}>
                {userInfo.preferences.notifications ? '✓ On' : '✗ Off'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
