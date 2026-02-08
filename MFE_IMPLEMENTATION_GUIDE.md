# Micro-Frontend Implementation Guide

## Project Overview

This project demonstrates a **package-based micro-frontend architecture** using Next.js as the host application with two MFE packages:
- **@mfe/rjs** - React-based micro-frontend
- **@mfe/njs** - Next.js-based micro-frontend

## Architecture

### 📦 Package-Based Approach

Instead of using Module Federation, this implementation uses local npm packages that are linked to the host application. This approach provides:
- ✅ Better type safety with TypeScript
- ✅ Simpler build process
- ✅ Easier debugging
- ✅ Single React instance (no duplicate React errors)
- ✅ Shared dependencies via peerDependencies

### 🏗️ Project Structure

```
PROJECT-TEST-1/
├── host-app/              # Next.js host application (port 3000)
│   ├── pages/
│   │   ├── index.tsx            # Main home page
│   │   ├── dashboard.tsx        # Combined dashboard view
│   │   ├── profile.tsx          # Combined profile view
│   │   ├── mfe-rjs.tsx          # MFE-RJS showcase
│   │   ├── mfe-njs.tsx          # MFE-NJS showcase
│   │   ├── rjs-home.tsx         # MFE-RJS home page
│   │   ├── rjs-dashboard.tsx    # MFE-RJS dashboard
│   │   ├── rjs-profile.tsx      # MFE-RJS profile
│   │   ├── njs-home.tsx         # MFE-NJS home page
│   │   ├── njs-dashboard.tsx    # MFE-NJS dashboard
│   │   └── njs-profile.tsx      # MFE-NJS profile
│   ├── next.config.ts      # Webpack config for React aliases
│   └── package.json        # Dependencies including @mfe/rjs and @mfe/njs
│
├── mfe-rjs/               # React MFE package
│   ├── src/
│   │   ├── components/
│   │   │   ├── Button.tsx       # Stateful button component
│   │   │   ├── Dashboard.tsx    # User profile dashboard
│   │   │   ├── UserInfo.tsx     # Detailed user info
│   │   │   └── Home.tsx         # MFE home page (NEW)
│   │   ├── types/
│   │   │   └── User.ts          # TypeScript interfaces
│   │   └── index.ts             # Package exports
│   ├── dist/                    # Compiled output
│   └── package.json             # React peerDependencies
│
└── mfe-njs/               # Next.js MFE package
    ├── components/
    │   ├── Button.tsx           # Next.js button component
    │   ├── Dashboard.tsx        # User profile dashboard
    │   ├── UserInfo.tsx         # Detailed user info
    │   └── Home.tsx             # MFE home page (NEW)
    ├── types/
    │   └── User.ts              # TypeScript interfaces
    ├── index.ts                 # Package exports
    ├── dist/                    # Compiled output
    └── package.json             # Next.js/React peerDependencies
```

## Key Features Implemented

### 1. 🏠 MFE Home Components with Routing
Each MFE package has its own Home component that provides navigation within its context:

**MFE-RJS (React - Blue Theme 🔵)**
- `/rjs-home` → Home page with navigation cards
- `/rjs-dashboard` → Dashboard within RJS context
- `/rjs-profile` → Profile within RJS context

**MFE-NJS (Next.js - Green Theme 🟢)**
- `/njs-home` → Home page with navigation cards
- `/njs-dashboard` → Dashboard within NJS context
- `/njs-profile` → Profile within NJS context

### 2. 🎯 Component Integration Pattern

Each Home component accepts an optional `onNavigate` callback:

```typescript
interface HomeProps {
  onNavigate?: (path: string) => void;
}
```

The host app provides Next.js router integration:

```typescript
const handleNavigate = (path: string) => {
  const rjsRoutes: Record<string, string> = {
    '/dashboard': '/rjs-dashboard',
    '/profile': '/rjs-profile',
  };
  const targetPath = rjsRoutes[path] || path;
  router.push(targetPath);
};
```

This pattern allows:
- ✅ Framework-agnostic components
- ✅ Host app controls routing strategy
- ✅ Independent MFE navigation contexts

### 3. 🔧 Default Mock Data

All Dashboard and UserInfo components now include default mock data:

```typescript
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
  userProfile?: UserProfile; // Optional prop
}

const Dashboard: React.FC<DashboardProps> = ({ 
  userProfile = defaultUserProfile // Default value
}) => {
  // Component implementation
};
```

Benefits:
- ✅ No prop drilling required
- ✅ Components work standalone
- ✅ Easy to test and preview
- ✅ Prevents "Cannot read properties of undefined" errors

## Technical Implementation

### Webpack Configuration

The host app's `next.config.ts` enforces a single React instance:

```typescript
webpack: (config) => {
  config.resolve.alias = {
    ...config.resolve.alias,
    'react': path.resolve(__dirname, 'node_modules/react'),
    'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
    'react/jsx-runtime': path.resolve(__dirname, 'node_modules/react/jsx-runtime'),
  };
  return config;
}
```

This prevents the "Cannot read properties of null (reading 'useState')" error.

### Package Configuration

**MFE Packages use peerDependencies:**

```json
{
  "peerDependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}
```

**Host App provides the actual React:**

```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "@mfe/rjs": "file:../mfe-rjs",
    "@mfe/njs": "file:../mfe-njs"
  }
}
```

### Build Process

1. **Build MFE packages:**
   ```bash
   cd mfe-rjs && npm run build  # Compiles with TypeScript
   cd mfe-njs && npm run build  # Compiles with TypeScript
   ```

2. **Install in host app:**
   ```bash
   cd host-app && npm install   # Links local packages
   ```

3. **Run host app:**
   ```bash
   cd host-app && npm run dev   # Starts on port 3000
   ```

## Navigation Flow

### Main Navigation
```
Main Home (/)
├── 🏠 MFE Home Components
│   ├── React MFE Home (/rjs-home)
│   └── Next.js MFE Home (/njs-home)
│
├── 📊 Dashboard (/dashboard)
│   └── Shows both MFE dashboards
│
├── 👤 Profile (/profile)
│   └── Shows both MFE profiles
│
└── 🚀 View All MFE Components
    ├── React MFE Components (/mfe-rjs)
    └── Next.js MFE Components (/mfe-njs)
```

### MFE-RJS Context (Blue 🔵)
```
/rjs-home
├── Click Dashboard → /rjs-dashboard
├── Click Profile → /rjs-profile
└── Back to Main Home → /
```

### MFE-NJS Context (Green 🟢)
```
/njs-home
├── Click Dashboard → /njs-dashboard
├── Click Profile → /njs-profile
└── Back to Main Home → /
```

## Troubleshooting

### Multiple React Instances Error
**Error:** `Cannot read properties of null (reading 'useState')`

**Solution:** Ensure webpack aliases are configured in `next.config.ts` and rebuild:
```bash
cd host-app && rm -rf .next && npm run dev
```

### Component Props Undefined
**Error:** `Cannot read properties of undefined (reading 'avatar')`

**Solution:** Components now have default mock data, but if custom data is needed:
```typescript
<Dashboard userProfile={customProfile} />
```

### Package Not Found
**Error:** `Module not found: Can't resolve '@mfe/rjs'`

**Solution:** Reinstall packages:
```bash
cd host-app && npm install
```

## Key Decisions

### Why Package-Based Instead of Module Federation?

1. **Next.js Compatibility:** Module Federation plugin doesn't fully support Next.js 15+
2. **Simpler Architecture:** No remote/host webpack configuration complexity
3. **Better DX:** Type safety, easier debugging, familiar npm workflow
4. **Single React Instance:** Webpack aliases prevent React duplication

### Why Local Packages Instead of Published Packages?

1. **Development Speed:** Instant changes without npm publish
2. **Monorepo-like Benefits:** Without monorepo tooling complexity
3. **Version Control:** All code in one repository
4. **Easy Testing:** Test integration locally before deployment

## Future Enhancements

### Potential Improvements
- [ ] Add shared state management (Redux/Zustand)
- [ ] Implement micro-frontend lazy loading
- [ ] Add E2E tests for navigation flows
- [ ] Create CI/CD pipeline for package building
- [ ] Add environment-based configuration
- [ ] Implement shared design system package
- [ ] Add authentication/authorization layer
- [ ] Create developer sandbox mode

### Deployment Strategy
For production deployment, consider:
1. Publish MFE packages to private npm registry
2. Use versioning for package dependencies
3. Implement gradual rollout strategy
4. Monitor bundle sizes and performance
5. Set up error boundaries for each MFE

## Version History

### Latest Update (Feature: MFE Home Components)
- ✅ Added Home components to both MFE packages
- ✅ Implemented framework-agnostic navigation pattern
- ✅ Created dedicated pages for MFE-specific routing
- ✅ Added default mock data to Dashboard and UserInfo components
- ✅ Fixed "Cannot read properties of undefined" errors
- ✅ Enhanced main home page with MFE home links

### Previous Updates
- Initial package-based architecture setup
- Webpack alias configuration for single React instance
- Component showcase pages
- Combined dashboard and profile views

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Micro-Frontend Architecture](https://micro-frontends.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Best Practices](https://react.dev/learn)

## License

MIT

## Contributors

Mathumitha - Initial implementation

---

**Last Updated:** February 9, 2026
