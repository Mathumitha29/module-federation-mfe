'use client';

import React from 'react';
import { UserProfile } from '../types/User';

const defaultUserProfile: UserProfile = {
  id: 'USR001',
  firstName: 'Jane',
  lastName: 'Smith',
  email: 'jane.smith@example.com',
  role: 'Product Manager',
  department: 'Product',
  joinDate: '2023-03-20',
};

interface DashboardProps {
  userProfile?: UserProfile;
}

export default function Dashboard({ userProfile = defaultUserProfile }: DashboardProps) {
  return (
    <div style={{ 
      padding: '30px', 
      fontFamily: 'system-ui',
      backgroundColor: '#f0fdf4',
      borderRadius: '8px',
      border: '2px solid #10b981'
    }}>
      <h2 style={{ color: '#10b981', marginBottom: '20px' }}>
        🟢 Next.js Dashboard (MFE-NJS)
      </h2>
      
      <div style={{ 
        backgroundColor: 'white', 
        padding: '20px', 
        borderRadius: '6px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          {userProfile.avatar ? (
            <img 
              src={userProfile.avatar} 
              alt={`${userProfile.firstName} ${userProfile.lastName}`}
              style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '50%',
                marginRight: '20px',
                objectFit: 'cover'
              }}
            />
          ) : (
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: '#10b981',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              fontWeight: 'bold',
              marginRight: '20px'
            }}>
              {userProfile.firstName[0]}{userProfile.lastName[0]}
            </div>
          )}
          
          <div>
            <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>
              {userProfile.firstName} {userProfile.lastName}
            </h3>
            <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>
              {userProfile.role}
            </p>
          </div>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '15px',
          marginTop: '20px'
        }}>
          <div style={{ padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '6px' }}>
            <strong style={{ color: '#10b981' }}>Email:</strong>
            <p style={{ margin: '5px 0 0 0' }}>{userProfile.email}</p>
          </div>
          
          <div style={{ padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '6px' }}>
            <strong style={{ color: '#10b981' }}>Department:</strong>
            <p style={{ margin: '5px 0 0 0' }}>{userProfile.department}</p>
          </div>
          
          <div style={{ padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '6px' }}>
            <strong style={{ color: '#10b981' }}>User ID:</strong>
            <p style={{ margin: '5px 0 0 0' }}>{userProfile.id}</p>
          </div>
          
          <div style={{ padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '6px' }}>
            <strong style={{ color: '#10b981' }}>Join Date:</strong>
            <p style={{ margin: '5px 0 0 0' }}>{new Date(userProfile.joinDate).toLocaleDateString('en-US')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
