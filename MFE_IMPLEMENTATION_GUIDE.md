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

### Next.js transpilePackages (No Webpack Config Required!)

The host app's `next.config.ts` uses Next.js's native package transpilation:

```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Transpile MFE packages - Next.js handles module resolution natively
  transpilePackages: ['@mfe/rjs', '@mfe/njs'],
};

export default nextConfig;
```

**Benefits:**
- ✅ **No custom webpack configuration** - Next.js handles everything
- ✅ **Simpler setup** - Just list packages to transpile
- ✅ **Single React instance** - Next.js automatically resolves React from host app
- ✅ **Turbopack compatible** - Works with Next.js's new bundler
- ✅ **Easier to maintain** - Less configuration, fewer moving parts

**How it works:**
1. Next.js transpiles the listed packages during build
2. React is automatically resolved from host app's node_modules due to peerDependencies
3. No manual webpack alias configuration needed
4. Works with both development and production builds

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

**Solution:** The `transpilePackages` configuration handles this automatically. If you still encounter this:
1. Ensure MFE packages only have React in peerDependencies, not dependencies
2. Clear cache and rebuild:
```bash
cd host-app && rm -rf .next node_modules && npm install && npm run dev
```

### Component Props Undefined
**Error:** `Cannot read properties of undefined (reading 'avatar')`

**Solution:** Components now have default mock data, but if custom data is needed:
```typescript
<Dashboard userProfile={customProfile} />
```

### Package Not Found
**Error:** `Module not found: Can't resolve '@mfe/rjs'`

**Solution:** Rebuild MFE packages and reinstall in host app:
```bash
cd mfe-rjs && npm run build
cd ../mfe-njs && npm run build
cd ../host-app && npm install
```

### Transpile Not Working
**Error:** Components not rendering or module errors

**Solution:** Verify `transpilePackages` in `next.config.ts`:
```typescript
transpilePackages: ['@mfe/rjs', '@mfe/njs']
```

## Key Decisions

### Why Package-Based Instead of Module Federation?

1. **Next.js Compatibility:** Module Federation plugin doesn't fully support Next.js 15+
2. **Simpler Architecture:** No remote/host webpack configuration complexity
3. **Better DX:** Type safety, easier debugging, familiar npm workflow
4. **Single React Instance:** Native Next.js transpilePackages handles resolution automatically

### Why transpilePackages Instead of Custom Webpack?

1. **Native Next.js Feature:** Built-in support, no custom webpack configuration needed
2. **Less Complexity:** Simple declarative configuration vs complex webpack aliases
3. **Future-Proof:** Compatible with Turbopack (Next.js's new bundler)
4. **Automatic Resolution:** Next.js handles React deduplication natively
5. **Easier Maintenance:** Less code to maintain, fewer breaking changes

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
