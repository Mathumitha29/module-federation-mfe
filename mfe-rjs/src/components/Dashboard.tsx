import React from 'react';
import { UserProfile } from '../types/User';

const defaultUserProfile: UserProfile = {
  id: 'USR001',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  role: 'Senior Developer',
  department: 'Engineering',
  joinDate: '2023-01-15',
};

interface DashboardProps {
  userProfile?: UserProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ userProfile = defaultUserProfile }) => {
  return (
    <div style={{ 
      padding: '30px', 
      fontFamily: 'system-ui',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px',
      border: '2px solid #0070f3'
    }}>
      <h2 style={{ color: '#0070f3', marginBottom: '20px' }}>
        🔵 React Dashboard (MFE-RJS)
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
              backgroundColor: '#0070f3',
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
          <div style={{ padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '6px' }}>
            <strong style={{ color: '#0070f3' }}>Email:</strong>
            <p style={{ margin: '5px 0 0 0' }}>{userProfile.email}</p>
          </div>
          
          <div style={{ padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '6px' }}>
            <strong style={{ color: '#0070f3' }}>Department:</strong>
            <p style={{ margin: '5px 0 0 0' }}>{userProfile.department}</p>
          </div>
          
          <div style={{ padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '6px' }}>
            <strong style={{ color: '#0070f3' }}>User ID:</strong>
            <p style={{ margin: '5px 0 0 0' }}>{userProfile.id}</p>
          </div>
          
          <div style={{ padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '6px' }}>
            <strong style={{ color: '#0070f3' }}>Join Date:</strong>
            <p style={{ margin: '5px 0 0 0' }}>{new Date(userProfile.joinDate).toLocaleDateString('en-US')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
