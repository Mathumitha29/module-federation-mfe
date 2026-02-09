# Cookie Passing System - Quick Reference

## Current Implementation Status

### ✅ What's Working
- ✅ Cookies pass from Host → MFEs via postMessage
- ✅ Stored in sessionStorage automatically
- ✅ Display in both MFE-RJS and MFE-NJS home pages
- ✅ Bidirectional communication (MFE can request refresh)
- ✅ Manual refresh with button click
- ✅ Dynamic sessionToken generation (changes each refresh)
- ✅ Last updated timestamp displayed
- ✅ Origin verification for security
- ✅ Retry mechanism for reliability

### 📍 Running Services
```
Port 3000: host-app (Next.js)
Port 3001: mfe-rjs (React)
Port 3002: mfe-njs (Next.js)
```

## Quick Commands

### Start All Servers
```bash
# Terminal 1 - MFE-RJS
cd /Users/mathumitha/Desktop/2026-PROJECTS/PROJECT-TEST-1/mfe-rjs
npm run start

# Terminal 2 - MFE-NJS
cd /Users/mathumitha/Desktop/2026-PROJECTS/PROJECT-TEST-1/mfe-njs
npm run dev

# Terminal 3 - Host App
cd /Users/mathumitha/Desktop/2026-PROJECTS/PROJECT-TEST-1/host-app
npm run dev
```

### View Applications
- **Host**: http://localhost:3000
- **MFE-RJS in Host**: http://localhost:3000/rjs-home
- **MFE-NJS in Host**: http://localhost:3000/njs-home
- **Standalone MFE-RJS**: http://localhost:3001
- **Standalone MFE-NJS**: http://localhost:3002

### Check Running Processes
```bash
lsof -ti:3000,3001,3002
```

### Stop All Servers
```bash
lsof -ti:3000,3001,3002 | xargs kill -9
```

## File Structure

```
PROJECT-TEST-1/
├── host-app/
│   └── pages/
│       ├── njs-home.tsx       ← Host wrapper for MFE-NJS (port 3002)
│       └── rjs-home.tsx       ← Host wrapper for MFE-RJS (port 3001)
│
├── mfe-njs/
│   └── pages/
│       └── index.tsx          ← MFE-NJS home with cookie display
│
└── mfe-rjs/
    └── src/
        ├── pages/
        │   └── Home.tsx       ← MFE-RJS home with cookie display
        └── bootstrap.tsx      ← Cookie listener initialization
```

## Message Flow

### Initial Load (Host → MFE)
```
1. User opens http://localhost:3000/njs-home
2. Host renders iframe pointing to localhost:3002
3. Iframe fires onLoad event
4. Host sends cookies after 100ms (retry at 500ms)
5. MFE receives HOST_COOKIES message
6. MFE stores in sessionStorage
7. MFE displays cookies in UI
```

### Manual Refresh (MFE → Host → MFE)
```
1. User clicks "🔄 Refresh Cookies" in MFE
2. MFE sends REQUEST_COOKIES_REFRESH to parent
3. Host receives request
4. Host calls getLatestCookies() (generates new sessionToken)
5. Host sends HOST_COOKIES back to MFE
6. MFE updates sessionStorage and UI
7. Last updated timestamp refreshes
```

## Cookie Structure

```typescript
{
  userId: 'user-12345',
  sessionToken: 'token-abc123xyz',     // Random, changes each refresh
  userName: 'John Doe',
  userRole: 'admin',
  timestamp: '2024-01-15T10:30:00Z',  // When cookie was created
  lastUpdated: '10:30:45 AM'          // Display time of last update
}
```

## Message Types

### HOST_COOKIES
```typescript
// Sent by: Host Application
// Received by: MFE
// Purpose: Send/update cookies
{
  type: 'HOST_COOKIES',
  data: {
    userId: string,
    sessionToken: string,
    userName: string,
    userRole: string,
    timestamp: string,
    lastUpdated: string
  }
}
```

### REQUEST_COOKIES_REFRESH
```typescript
// Sent by: MFE
// Received by: Host Application  
// Purpose: Request fresh cookies
{
  type: 'REQUEST_COOKIES_REFRESH'
}
```

## Console Commands for Testing

### In Host Browser (localhost:3000)
```javascript
// Check if iframe is loaded
document.querySelector('iframe').contentWindow

// Manually send cookies to MFE
document.querySelector('iframe').contentWindow.postMessage(
  { 
    type: 'HOST_COOKIES', 
    data: { 
      userId: 'test-123',
      sessionToken: 'manual-token',
      userName: 'Test User',
      userRole: 'tester',
      timestamp: new Date().toISOString(),
      lastUpdated: new Date().toLocaleTimeString()
    }
  },
  'http://localhost:3002'
);
```

### In MFE Console (Inside iframe)
```javascript
// Check received cookies
JSON.parse(sessionStorage.getItem('hostCookies'))

// Request fresh cookies from host
window.parent.postMessage(
  { type: 'REQUEST_COOKIES_REFRESH' },
  'http://localhost:3000'
);

// Check specific cookie value
sessionStorage.getItem('host_sessionToken')

// Clear cookies (test refetch)
sessionStorage.clear()
```

## Common Issues & Solutions

### Issue: "Waiting for Host Cookies..."
**Cause**: Message not reaching MFE  
**Solution**: 
- Check iframe loaded (`handleIframeLoad` called)
- Verify retry mechanism (100ms, 500ms)
- Check browser console for errors
- Verify origin matches exactly

### Issue: Cookies not updating after refresh click
**Cause**: Message listener not set up or origin mismatch  
**Solution**:
- Check console logs show "Requested cookie refresh"
- Verify host receives REQUEST_COOKIES_REFRESH
- Check origin verification allows the message

### Issue: Hydration errors in MFE-NJS
**Cause**: Server/client state mismatch  
**Solution**: Already fixed with `isMounted` state and client-only checks

### Issue: Cookies work standalone but not in iframe
**Cause**: Missing `isInIframe` check or message listener  
**Solution**: 
```typescript
const isInIframe = window.self !== window.top;
// Only show refresh button if in iframe
{isInIframe && <button onClick={requestCookieRefresh}>Refresh</button>}
```

## Code Snippets

### Host: Send Cookies
```typescript
const sendCookies = () => {
  const cookies = getLatestCookies();
  iframeRef.current?.contentWindow?.postMessage(
    { type: 'HOST_COOKIES', data: cookies },
    'http://localhost:3002'
  );
};
```

### Host: Listen for Refresh Requests
```typescript
useEffect(() => {
  const handleMessage = (event: MessageEvent) => {
    if (event.origin !== 'http://localhost:3002') return;
    if (event.data.type === 'REQUEST_COOKIES_REFRESH') {
      sendCookies();
    }
  };
  window.addEventListener('message', handleMessage);
  return () => window.removeEventListener('message', handleMessage);
}, []);
```

### MFE: Request Refresh
```typescript
const requestCookieRefresh = () => {
  if (window.parent !== window) {
    window.parent.postMessage(
      { type: 'REQUEST_COOKIES_REFRESH' },
      'http://localhost:3000'
    );
  }
};
```

### MFE: Receive Cookies
```typescript
useEffect(() => {
  const handleMessage = (event: MessageEvent) => {
    if (event.origin !== 'http://localhost:3000') return;
    if (event.data?.type === 'HOST_COOKIES') {
      const cookies = event.data.data;
      sessionStorage.setItem('hostCookies', JSON.stringify(cookies));
      setCookies(cookies);
      setLastUpdate(new Date().toLocaleTimeString());
    }
  };
  window.addEventListener('message', handleMessage);
  return () => window.removeEventListener('message', handleMessage);
}, []);
```

## Testing Checklist

- [ ] Open http://localhost:3000/njs-home
- [ ] See cookies display (green header)
- [ ] Click "🔄 Refresh Cookies" button
- [ ] sessionToken value changes
- [ ] "Last updated" time refreshes
- [ ] Console shows message flow logs
- [ ] Repeat for http://localhost:3000/rjs-home
- [ ] Test standalone: http://localhost:3002 (no refresh button, as expected)
- [ ] Verify sessionStorage persists on page refresh

## Security Notes

- ✅ Origin verification on all messages
- ✅ Only specific ports allowed (3000, 3001, 3002)
- ⚠️ Change to HTTPS URLs in production
- ⚠️ Add environment-specific origins
- ⚠️ Consider encrypting sensitive cookie data
- ⚠️ Implement token expiration checks

## Next Steps / Enhancements

1. **Auto-refresh on timer** - Refresh cookies every 15 minutes
2. **Loading states** - Show spinner during refresh
3. **Error handling** - Handle failed refresh requests
4. **Success notification** - Toast message after refresh
5. **Token expiration** - Auto-refresh before token expires
6. **Multi-MFE broadcast** - Update all MFEs when one refreshes
7. **Offline support** - Queue refresh requests when offline
8. **Analytics** - Track refresh frequency and failures

## Documentation

- **COOKIE-UPDATES.md** - Complete guide with real-world scenarios
- **COOKIE-PASSING.md** - Original implementation details
- **QUICK-REFERENCE.md** - This file (cheat sheet)

---

**Last Updated**: After implementing dynamic cookie refresh system  
**Status**: ✅ Fully functional, ready for testing  
**Browser**: Opened at http://localhost:3000/njs-home
