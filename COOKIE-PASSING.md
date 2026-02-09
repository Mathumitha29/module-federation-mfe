# Cookie Passing Implementation

## Overview
This implementation demonstrates secure cross-origin cookie/data passing from the host-app to both MFE-RJS and MFE-NJS using the postMessage API and sessionStorage.

## Architecture

### Flow Diagram
```
┌──────────────────────────────────────────────────────────────┐
│                    Host App (localhost:3000)                  │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  /rjs-home or /njs-home pages                           │ │
│  │  - Creates iframe with ref                              │ │
│  │  - On iframe load, sends postMessage with cookies       │ │
│  │                                                          │ │
│  │  const hostCookies = {                                  │ │
│  │    userId: 'user-12345',                                │ │
│  │    sessionToken: 'token-abc-xyz-789',                   │ │
│  │    userName: 'John Doe',                                │ │
│  │    userRole: 'admin',                                   │ │
│  │    timestamp: new Date().toISOString()                  │ │
│  │  };                                                      │ │
│  │                                                          │ │
│  │  iframe.contentWindow.postMessage(                      │ │
│  │    { type: 'HOST_COOKIES', data: hostCookies },         │ │
│  │    'http://localhost:3001' or 'http://localhost:3002'   │ │
│  │  );                                                      │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────┬────────────────────────────────────────┘
                      │ postMessage (cross-origin)
                      ├────────────────┬────────────────────────┐
                      ▼                ▼                        ▼
         ┌────────────────────┐  ┌────────────────────┐
         │  MFE-RJS (3001)    │  │  MFE-NJS (3002)    │
         │                    │  │                    │
         │ 1. Listen for      │  │ 1. Listen for      │
         │    'message' event │  │    'message' event │
         │                    │  │                    │
         │ 2. Verify origin   │  │ 2. Verify origin   │
         │    is :3000        │  │    is :3000        │
         │                    │  │                    │
         │ 3. Store in        │  │ 3. Store in        │
         │    sessionStorage  │  │    sessionStorage  │
         │                    │  │                    │
         │ 4. Display in UI   │  │ 4. Display in UI   │
         └────────────────────┘  └────────────────────┘
```

## Implementation Details

### 1. Host App - Sending Cookies

**Files Modified:**
- `host-app/pages/rjs-home.tsx`
- `host-app/pages/njs-home.tsx`

**Key Changes:**
```typescript
const iframeRef = useRef<HTMLIFrameElement>(null);

useEffect(() => {
  const iframe = iframeRef.current;
  if (!iframe) return;

  const handleIframeLoad = () => {
    const hostCookies = {
      userId: 'user-12345',
      sessionToken: 'token-abc-xyz-789',
      userName: 'John Doe',
      userRole: 'admin',
      timestamp: new Date().toISOString()
    };

    iframe.contentWindow?.postMessage(
      { type: 'HOST_COOKIES', data: hostCookies },
      'http://localhost:3001' // or 3002 for NJS
    );
  };

  iframe.addEventListener('load', handleIframeLoad);
  return () => iframe.removeEventListener('load', handleIframeLoad);
}, []);
```

### 2. MFE-RJS - Receiving Cookies

**File Modified:**
- `mfe-rjs/src/bootstrap.tsx`
- `mfe-rjs/src/pages/Home.tsx`

**Receiving Logic (bootstrap.tsx):**
```typescript
window.addEventListener('message', (event) => {
  // Security: Verify origin
  if (event.origin !== 'http://localhost:3000') {
    return;
  }

  if (event.data && event.data.type === 'HOST_COOKIES') {
    const cookies = event.data.data;
    
    // Store in sessionStorage
    sessionStorage.setItem('hostCookies', JSON.stringify(cookies));
    
    // Store individual values
    Object.entries(cookies).forEach(([key, value]) => {
      sessionStorage.setItem(`host_${key}`, String(value));
    });
  }
});
```

**Display Logic (Home.tsx):**
```typescript
const [cookies, setCookies] = useState<any>(null);

useEffect(() => {
  const storedCookies = sessionStorage.getItem('hostCookies');
  if (storedCookies) {
    setCookies(JSON.parse(storedCookies));
  }
}, []);
```

### 3. MFE-NJS - Receiving Cookies

**File Modified:**
- `mfe-njs/pages/index.tsx`

**Combined Logic:**
```typescript
const [cookies, setCookies] = useState<any>(null);

useEffect(() => {
  const handleMessage = (event: MessageEvent) => {
    if (event.origin !== 'http://localhost:3000') {
      return;
    }

    if (event.data && event.data.type === 'HOST_COOKIES') {
      const receivedCookies = event.data.data;
      
      sessionStorage.setItem('hostCookies', JSON.stringify(receivedCookies));
      
      Object.entries(receivedCookies).forEach(([key, value]) => {
        sessionStorage.setItem(`host_${key}`, String(value));
      });

      setCookies(receivedCookies);
    }
  };

  window.addEventListener('message', handleMessage);
  return () => window.removeEventListener('message', handleMessage);
}, []);
```

## Security Considerations

### 1. Origin Verification
Always verify the message origin:
```typescript
if (event.origin !== 'http://localhost:3000') {
  return; // Reject messages from other origins
}
```

### 2. Message Type Checking
Use a specific type identifier:
```typescript
if (event.data && event.data.type === 'HOST_COOKIES') {
  // Process message
}
```

### 3. Production Configuration
For production, update origins:
```typescript
// Development
const ALLOWED_ORIGIN = 'http://localhost:3000';

// Production
const ALLOWED_ORIGIN = 'https://yourdomain.com';
```

## Testing the Implementation

### 1. Start All Servers
```bash
# From project root
cd mfe-rjs && npm run dev &
cd ../mfe-njs && npm run dev &
cd ../host-app && npm run dev
```

### 2. Test Flow

1. **Open Host App**: Navigate to http://localhost:3000
2. **Click MFE-RJS Button**: Opens `/rjs-home`
   - Check browser console: Should see "🔵 Host: Sent cookies to MFE-RJS"
   - Check MFE console: Should see "🔵 MFE-RJS: Received and stored cookies"
   - See cookie display section on page
3. **Click MFE-NJS Button**: Opens `/njs-home`
   - Check browser console: Should see "🟢 Host: Sent cookies to MFE-NJS"
   - Check MFE console: Should see "🟢 MFE-NJS: Received and stored cookies"
   - See cookie display section on page

### 3. Verify SessionStorage

Open browser DevTools and check sessionStorage:
```javascript
// In MFE-RJS iframe (localhost:3001)
sessionStorage.getItem('hostCookies')
// Returns: {"userId":"user-12345","sessionToken":"token-abc-xyz-789",...}

// Individual values
sessionStorage.getItem('host_userId')
// Returns: "user-12345"
```

## Data Structure

### Cookie Object
```typescript
interface HostCookies {
  userId: string;         // User identifier
  sessionToken: string;   // Authentication token
  userName: string;       // Display name
  userRole: string;       // User role (admin, user, etc.)
  timestamp: string;      // ISO timestamp of when sent
}
```

## Extending the Implementation

### 1. Real Authentication
Replace mock data with actual auth:
```typescript
import { useAuth } from '@/contexts/AuthContext';

const { user, token } = useAuth();
const hostCookies = {
  userId: user.id,
  sessionToken: token,
  userName: user.name,
  userRole: user.role,
  timestamp: new Date().toISOString()
};
```

### 2. Bidirectional Communication
MFEs can send messages back:
```typescript
// In MFE
window.parent.postMessage(
  { type: 'MFE_EVENT', data: { action: 'logout' } },
  'http://localhost:3000'
);

// In Host
window.addEventListener('message', (event) => {
  if (event.origin === 'http://localhost:3001' || event.origin === 'http://localhost:3002') {
    if (event.data.type === 'MFE_EVENT') {
      // Handle MFE events
    }
  }
});
```

### 3. Token Refresh
Implement automatic token refresh:
```typescript
useEffect(() => {
  const interval = setInterval(() => {
    // Check if token is about to expire
    const token = sessionStorage.getItem('host_sessionToken');
    if (isTokenExpiring(token)) {
      // Request new token from host
      window.parent.postMessage(
        { type: 'REQUEST_TOKEN_REFRESH' },
        'http://localhost:3000'
      );
    }
  }, 60000); // Check every minute

  return () => clearInterval(interval);
}, []);
```

## Browser Compatibility

- ✅ Chrome/Edge: Full support
- ✅ Firefox: Full support
- ✅ Safari: Full support
- ✅ IE11: Requires polyfills

## Performance Considerations

1. **Minimize Message Size**: Only send necessary data
2. **Debounce Updates**: If sending frequent updates, debounce messages
3. **Storage Limits**: sessionStorage limit is ~5-10MB per origin
4. **Memory Cleanup**: Clear sessionStorage on logout

## Troubleshooting

### Issue: Cookies Not Received

**Solution 1 - Check Console**:
```javascript
// In host-app console
console.log('iframe contentWindow:', iframeRef.current?.contentWindow);

// In MFE console
window.addEventListener('message', (e) => {
  console.log('Received message:', e.origin, e.data);
});
```

**Solution 2 - Verify Timing**:
Ensure iframe is fully loaded before sending:
```typescript
iframe.addEventListener('load', handleIframeLoad);
```

**Solution 3 - Check Origins**:
Verify origins match exactly (including protocol and port)

### Issue: SessionStorage Empty

Check if data persists:
```javascript
// Set data
sessionStorage.setItem('test', 'value');

// Read immediately
console.log(sessionStorage.getItem('test')); // Should log 'value'
```

## Environment Variables

For flexibility, use environment variables:

**.env.local (host-app)**:
```
NEXT_PUBLIC_MFE_RJS_ORIGIN=http://localhost:3001
NEXT_PUBLIC_MFE_NJS_ORIGIN=http://localhost:3002
```

**Usage**:
```typescript
const MFE_RJS_ORIGIN = process.env.NEXT_PUBLIC_MFE_RJS_ORIGIN;
iframe.contentWindow?.postMessage(data, MFE_RJS_ORIGIN);
```

## Summary

✅ **Secure**: Origin verification prevents unauthorized access  
✅ **Cross-Origin**: Works across different ports/domains  
✅ **Persistent**: Data stored in sessionStorage  
✅ **Verified**: Visual feedback in console and UI  
✅ **Extensible**: Easy to add more data or features  

## Next Steps

1. Replace mock data with real authentication
2. Add token refresh mechanism
3. Implement bidirectional communication
4. Add encryption for sensitive data
5. Set up environment-specific origins
6. Add error handling and retry logic
