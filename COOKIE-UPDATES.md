# Handling Cookie Value Changes

## Overview
This guide explains how the cookie passing system handles dynamic cookie updates in real-time between the host application and micro-frontends (MFEs).

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  Host Application                        │
│  ┌───────────────────────────────────────────────────┐  │
│  │  getLatestCookies()                               │  │
│  │  - Fetches from auth context, API, etc.          │  │
│  │  - Generates new sessionToken on each call       │  │
│  │  - Adds timestamp and lastUpdated                │  │
│  └───────────────────────────────────────────────────┘  │
│                         ↓                                │
│  ┌───────────────────────────────────────────────────┐  │
│  │  Message Listener                                 │  │
│  │  - Listens for REQUEST_COOKIES_REFRESH           │  │
│  │  - Sends fresh cookies on request                │  │
│  └───────────────────────────────────────────────────┘  │
└──────────────────────┬──────────────────────────────────┘
                       │ postMessage
         ┌─────────────┴─────────────┐
         ↓                           ↓
┌────────────────────┐      ┌────────────────────┐
│   MFE-RJS (3001)  │      │   MFE-NJS (3002)  │
│                    │      │                    │
│ 🔵 Refresh Button  │      │ 🟢 Refresh Button  │
│ Sends REQUEST      │      │ Sends REQUEST      │
│                    │      │                    │
│ Message Listener   │      │ Message Listener   │
│ Receives cookies   │      │ Receives cookies   │
│ Updates state      │      │ Updates state      │
│ Shows lastUpdated  │      │ Shows lastUpdated  │
└────────────────────┘      └────────────────────┘
```

## Implementation Details

### 1. Host Application (Sending Updates)

**File**: `host-app/pages/njs-home.tsx` and `host-app/pages/rjs-home.tsx`

#### Get Latest Cookies
```typescript
const getLatestCookies = () => {
  // In real app, fetch from:
  // - useAuth() context
  // - document.cookie
  // - API call: await fetch('/api/auth/cookies')
  // - Redux state
  // - Local storage with refresh
  
  return {
    userId: 'user-12345',
    sessionToken: `token-${Math.random().toString(36).substr(2, 9)}`, // New token each time
    userName: 'John Doe',
    userRole: 'admin',
    timestamp: new Date().toISOString(),
    lastUpdated: new Date().toLocaleTimeString() // Track when sent
  };
};
```

#### Listen for Refresh Requests
```typescript
const handleMessage = (event: MessageEvent) => {
  // Security: Verify origin
  if (event.origin !== 'http://localhost:3002') return;
  
  // Handle refresh request from MFE
  if (event.data.type === 'REQUEST_COOKIES_REFRESH') {
    console.log('🟢 Host: Received cookie refresh request');
    sendCookies(); // Send fresh cookies
  }
};

window.addEventListener('message', handleMessage);
```

#### Initial Send (On Iframe Load)
```typescript
const handleIframeLoad = () => {
  setTimeout(sendCookies, 100);   // Initial send
  setTimeout(sendCookies, 500);   // Retry for reliability
};
```

### 2. MFE Applications (Receiving Updates)

**Files**: 
- `mfe-njs/pages/index.tsx`
- `mfe-rjs/src/pages/Home.tsx`
- `mfe-rjs/src/bootstrap.tsx`

#### Request Fresh Cookies
```typescript
const requestCookieRefresh = () => {
  if (window.parent !== window) {
    window.parent.postMessage(
      { type: 'REQUEST_COOKIES_REFRESH' },
      'http://localhost:3000'
    );
    console.log('🟢 MFE: Requested cookie refresh from host');
  }
};
```

#### Receive and Store Updates
```typescript
window.addEventListener('message', (event) => {
  if (event.origin !== 'http://localhost:3000') return;
  
  if (event.data && event.data.type === 'HOST_COOKIES') {
    const receivedCookies = event.data.data;
    
    // Store in sessionStorage
    sessionStorage.setItem('hostCookies', JSON.stringify(receivedCookies));
    
    // Store individual values
    Object.entries(receivedCookies).forEach(([key, value]) => {
      sessionStorage.setItem(`host_${key}`, String(value));
    });
    
    // Update UI state
    setCookies(receivedCookies);
    setLastUpdate(new Date().toLocaleTimeString());
    
    console.log('🟢 MFE: Received updated cookies', receivedCookies);
  }
});
```

#### Poll for Changes (Optional)
```typescript
useEffect(() => {
  // Poll sessionStorage every second for updates
  const interval = setInterval(() => {
    const updatedCookies = sessionStorage.getItem('hostCookies');
    if (updatedCookies) {
      const parsed = JSON.parse(updatedCookies);
      setCookies(parsed);
      if (parsed.lastUpdated) {
        setLastUpdate(parsed.lastUpdated);
      }
    }
  }, 1000);

  return () => clearInterval(interval);
}, []);
```

### 3. User Interface

#### Refresh Button (MFE Side)
```typescript
{isInIframe && cookies && (
  <button
    onClick={requestCookieRefresh}
    style={{
      backgroundColor: '#10b981',
      color: 'white',
      border: 'none',
      padding: '6px 12px',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: '600'
    }}
  >
    🔄 Refresh Cookies
  </button>
)}
```

#### Last Update Display
```typescript
{lastUpdate && (
  <p style={{ fontSize: '11px', color: '#059669', margin: '0 0 10px 0' }}>
    Last updated: {lastUpdate}
  </p>
)}
```

## Real-World Integration Scenarios

### Scenario 1: Token Refresh (Every 15 minutes)

**Host Application**:
```typescript
import { useAuth } from '@/contexts/AuthContext';

function HostIframePage() {
  const { accessToken, refreshToken } = useAuth();
  
  const getLatestCookies = () => {
    return {
      userId: auth.user.id,
      accessToken: accessToken,      // Fresh token from auth context
      refreshToken: refreshToken,
      userName: auth.user.name,
      userRole: auth.user.role,
      expiresAt: auth.expiresAt,
      timestamp: new Date().toISOString()
    };
  };
  
  // Auto-refresh every 15 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Auto-refreshing cookies...');
      sendCookies();
    }, 15 * 60 * 1000); // 15 minutes
    
    return () => clearInterval(interval);
  }, [accessToken]); // Re-run when token changes
  
  // ... rest of implementation
}
```

### Scenario 2: User Profile Update

**Host Application**:
```typescript
const handleUserUpdate = async (newUserData) => {
  // Update user in backend
  await updateUser(newUserData);
  
  // Broadcast updated cookies to MFE
  const freshCookies = {
    ...existingCookies,
    userName: newUserData.name,
    userRole: newUserData.role,
    lastUpdated: new Date().toISOString()
  };
  
  iframe.contentWindow?.postMessage(
    { type: 'HOST_COOKIES', data: freshCookies },
    'http://localhost:3002'
  );
};
```

### Scenario 3: Permission Changes

**Host Application**:
```typescript
const handlePermissionChange = (newPermissions) => {
  const updatedCookies = {
    ...currentCookies,
    permissions: newPermissions,
    userRole: determineRole(newPermissions),
    lastUpdated: new Date().toISOString()
  };
  
  // Notify all MFEs
  Object.values(iframeRefs).forEach(iframe => {
    iframe.current?.contentWindow?.postMessage(
      { type: 'HOST_COOKIES', data: updatedCookies },
      '*' // Or specific origins
    );
  });
};
```

### Scenario 4: Session Timeout Warning

**MFE Application**:
```typescript
useEffect(() => {
  if (cookies && cookies.expiresAt) {
    const expiryTime = new Date(cookies.expiresAt).getTime();
    const now = Date.now();
    const timeUntilExpiry = expiryTime - now;
    
    // Show warning 5 minutes before expiry
    if (timeUntilExpiry < 5 * 60 * 1000 && timeUntilExpiry > 0) {
      showWarning('Session expiring soon. Click refresh to extend.');
    }
    
    // Auto-request refresh 1 minute before expiry
    if (timeUntilExpiry < 1 * 60 * 1000 && timeUntilExpiry > 0) {
      requestCookieRefresh();
    }
  }
}, [cookies]);
```

### Scenario 5: API Call with Fresh Token

**MFE Application**:
```typescript
const fetchData = async () => {
  // Get latest token from sessionStorage
  const sessionToken = sessionStorage.getItem('host_sessionToken');
  
  // If token is old, request fresh one
  const tokenAge = getTokenAge(sessionToken);
  if (tokenAge > 10 * 60 * 1000) { // Older than 10 minutes
    await requestFreshToken();
  }
  
  // Use token in API call
  const response = await fetch('/api/data', {
    headers: {
      'Authorization': `Bearer ${sessionToken}`
    }
  });
  
  return response.json();
};

const requestFreshToken = () => {
  return new Promise((resolve) => {
    // Request refresh
    requestCookieRefresh();
    
    // Wait for update
    const checkInterval = setInterval(() => {
      const newToken = sessionStorage.getItem('host_sessionToken');
      if (newToken !== sessionToken) {
        clearInterval(checkInterval);
        resolve(newToken);
      }
    }, 100);
    
    // Timeout after 5 seconds
    setTimeout(() => {
      clearInterval(checkInterval);
      resolve(sessionToken); // Use old token as fallback
    }, 5000);
  });
};
```

## Best Practices

### 1. Security
```typescript
// ✅ Always verify origin
if (event.origin !== 'http://localhost:3000') return;

// ✅ Use HTTPS in production
const ALLOWED_ORIGINS = process.env.NODE_ENV === 'production'
  ? ['https://yourdomain.com']
  : ['http://localhost:3000'];

if (!ALLOWED_ORIGINS.includes(event.origin)) return;
```

### 2. Error Handling
```typescript
const sendCookies = () => {
  try {
    const cookies = getLatestCookies();
    iframe.contentWindow?.postMessage(
      { type: 'HOST_COOKIES', data: cookies },
      targetOrigin
    );
  } catch (error) {
    console.error('Failed to send cookies:', error);
    // Retry logic
    setTimeout(sendCookies, 1000);
  }
};
```

### 3. Type Safety
```typescript
interface HostCookies {
  userId: string;
  sessionToken: string;
  userName: string;
  userRole: string;
  timestamp: string;
  lastUpdated?: string;
  expiresAt?: string;
}

interface CookieMessage {
  type: 'HOST_COOKIES';
  data: HostCookies;
}

interface RefreshRequest {
  type: 'REQUEST_COOKIES_REFRESH';
}

type MessageData = CookieMessage | RefreshRequest;
```

### 4. Debouncing Requests
```typescript
import { debounce } from 'lodash';

const requestCookieRefresh = debounce(() => {
  if (window.parent !== window) {
    window.parent.postMessage(
      { type: 'REQUEST_COOKIES_REFRESH' },
      'http://localhost:3000'
    );
  }
}, 1000); // Only send once per second
```

### 5. Loading States
```typescript
const [isRefreshing, setIsRefreshing] = useState(false);

const requestCookieRefresh = async () => {
  setIsRefreshing(true);
  
  window.parent.postMessage(
    { type: 'REQUEST_COOKIES_REFRESH' },
    'http://localhost:3000'
  );
  
  // Wait for response or timeout
  setTimeout(() => setIsRefreshing(false), 3000);
};

// UI
{isRefreshing ? 'Refreshing...' : '🔄 Refresh Cookies'}
```

## Testing Cookie Updates

### Manual Testing
1. Open browser at `http://localhost:3000`
2. Click "Open MFE-NJS" (or MFE-RJS)
3. Observe initial cookies with timestamp
4. Click "🔄 Refresh Cookies" button
5. Watch console logs for message flow
6. See "Last updated" time change
7. Verify `sessionToken` has new random value

### Console Commands
```javascript
// In MFE iframe console
// Request fresh cookies
window.parent.postMessage({ type: 'REQUEST_COOKIES_REFRESH' }, 'http://localhost:3000');

// Check stored cookies
console.log(JSON.parse(sessionStorage.getItem('hostCookies')));

// Clear cookies (test re-fetch)
sessionStorage.removeItem('hostCookies');
```

### Automated Testing
```typescript
describe('Cookie Updates', () => {
  it('should receive updated cookies when host sends them', (done) => {
    const handler = (event) => {
      if (event.data.type === 'HOST_COOKIES') {
        expect(event.data.data).toHaveProperty('sessionToken');
        expect(event.data.data).toHaveProperty('lastUpdated');
        done();
      }
    };
    
    window.addEventListener('message', handler);
    
    // Trigger refresh
    window.parent.postMessage({ type: 'REQUEST_COOKIES_REFRESH' }, '*');
    
    setTimeout(() => {
      window.removeEventListener('message', handler);
      done(new Error('Timeout waiting for cookies'));
    }, 5000);
  });
});
```

## Performance Considerations

### 1. Avoid Excessive Polling
```typescript
// ❌ Bad: Poll every 100ms
setInterval(checkCookies, 100);

// ✅ Good: Poll every 1-2 seconds
setInterval(checkCookies, 1000);

// ✅ Better: Use event-driven updates only
// No polling, rely on postMessage events
```

### 2. Memoize Cookie Data
```typescript
import { useMemo } from 'react';

const parsedCookies = useMemo(() => {
  const stored = sessionStorage.getItem('hostCookies');
  return stored ? JSON.parse(stored) : null;
}, [cookiesVersion]); // Only re-parse when version changes
```

### 3. Optimize Message Size
```typescript
// ❌ Don't send entire user object
const cookies = { user: entireUserObject }; // Too large

// ✅ Send only necessary data
const cookies = {
  userId: user.id,
  userName: user.name,
  userRole: user.role,
  // Only essential fields
};
```

## Troubleshooting

### Issue: Cookies Not Updating

**Check**:
1. Console logs show message sent/received?
2. Origin matches exactly (including port)?
3. sessionStorage quota not exceeded?
4. Browser not blocking postMessage?

**Solution**:
```typescript
// Add detailed logging
console.log('Sending from:', window.location.origin);
console.log('Sending to:', targetOrigin);
console.log('Message:', message);

// Check if iframe is loaded
console.log('Iframe loaded:', iframe.contentWindow !== null);
```

### Issue: Stale Cookies After Refresh

**Solution**: Clear sessionStorage on logout
```typescript
const handleLogout = () => {
  sessionStorage.removeItem('hostCookies');
  Object.keys(sessionStorage)
    .filter(key => key.startsWith('host_'))
    .forEach(key => sessionStorage.removeItem(key));
};
```

## Summary

✅ **Bidirectional Communication**: MFEs can request updates, host can push updates  
✅ **Real-time Updates**: Cookies refresh without page reload  
✅ **User Control**: Refresh button allows manual updates  
✅ **Automatic Refresh**: Can auto-refresh on intervals or events  
✅ **Timestamp Tracking**: Know when cookies were last updated  
✅ **Secure**: Origin verification prevents unauthorized access  
✅ **Scalable**: Same pattern works for any number of MFEs
