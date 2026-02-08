# Next.js Version Strategy: v15 vs v16

**Date**: February 8, 2026  
**Status**: v15.5.12 (Current)  
**Reviewed**: Yes

## Executive Summary

This project uses **Next.js v15.5.12** instead of v16 due to incompatibility with the Module Federation plugin required for the micro-frontends architecture. The decision is intentional and supported by technical constraints.

---

## Project Architecture

This is a **Module Federation Micro-Frontend** application consisting of:
- **host-app**: Next.js host application (port 3000)
- **mfe-rjs**: React micro-frontend (port 3001)
- **mfe-njs**: Next.js micro-frontend (port 3002)

All applications use **custom webpack configuration** via the `@module-federation/nextjs-mf` plugin for component sharing.

---

## Why v15 Instead of v16?

### Technical Constraint: Plugin Incompatibility

| Dependency | Current | Supports | Issue |
|-----------|---------|----------|-------|
| `@module-federation/nextjs-mf` | v8.8.55 | Next.js `^12 \|\| ^13 \|\| ^14 \|\| ^15` | ❌ No v16 support |
| `next` | v15.5.12 | ✅ Compatible | ✅ Working |
| `react` | v19.0.0 | ✅ Compatible | ✅ Latest |
| `typescript` | v5.7.2+ | ✅ Compatible | ✅ Latest |

**Error Encountered When Upgrading to v16:**
```
TypeError: Cannot destructure property 'CachedSource' of 'require(...)' as it is undefined.
```

This indicates the Module Federation plugin's webpack integration is not compatible with Next.js 16's bundler changes.

---

## What We Tested

**Upgrade Attempt:**
1. ✅ Updated package.json: `next@16.1.6`
2. ✅ Ran npm install with `--legacy-peer-deps`
3. ❌ Server startup failed with webpack plugin error
4. ✅ Downgraded to v15.5.12
5. ✅ All servers running successfully

**Conclusion:** v16 upgrade is not viable until the Module Federation plugin supports it.

---

## Current Working Setup (v15)

### All Features Operational ✅
- [x] Multi-page routing in all three apps
- [x] Module Federation component sharing (Button, Dashboard, UserInfo)
- [x] Type-safe data passing between host and MFEs
- [x] Dynamic component loading with Suspense
- [x] Redirect buttons to full MFE applications
- [x] Toggle controls to switch between MFE components
- [x] Hydration mismatch fixes (date formatting)
- [x] React 19.0.0 (latest)
- [x] TypeScript 5.7.2+ (latest)

### Why This Configuration is Stable
- Module Federation is fully supported in v15
- All three servers run on designated ports without issues
- Custom webpack configuration loads without errors
- Environment variable setup works: `NEXT_PRIVATE_LOCAL_WEBPACK=true`

---

## Future Upgrade Path

### When to Upgrade to v16

**Monitor:** [@module-federation/nextjs-mf](https://github.com/module-federation/nextjs-mf)

**Trigger for Upgrade:**
- [ ] Plugin releases v16-compatible version
- [ ] Webpack plugin integration is verified
- [ ] All three applications tested successfully

**Steps to Upgrade (Future):**
1. Check Module Federation plugin changelog for v16 support
2. Update package.json: `next@16.x`
3. Update @module-federation/nextjs-mf to v16-compatible version
4. Run: `npm install --legacy-peer-deps`
5. Test all three servers
6. Verify Module Federation remote/exposed modules load correctly
7. Test all routes and component sharing

### v16 Benefits We're Waiting For
- **Turbopack**: Default bundler (faster builds)
- **Enhanced Routing**: Optimized prefetching and caching
- **React 19.2**: New features (View Transitions, useEffectEvent, Activity)
- **React Compiler**: Stable support for automatic memoization
- **Improved Caching APIs**: `updateTag`, `refresh` functions
- **Performance**: Incremental improvements across the board

---

## Recommendation

**Maintain v15 until Module Federation plugin is updated.**

Attempting to force v16 would require:
- Abandoning Module Federation widget sharing
- Rewriting the entire micro-frontend architecture
- Significant development time with unclear benefits

**Current State:** Production-ready on v15 with all features working.

---

## How to Check for v16 Compatibility

Watch for the Module Federation plugin's release notes:

```bash
# Check current version
npm view @module-federation/nextjs-mf versions

# When v16 support is available, upgrade with:
npm install @module-federation/nextjs-mf@latest --save-dev --legacy-peer-deps
npm install next@16 --legacy-peer-deps
```

---

## References

- [Next.js v16 Upgrade Guide](https://nextjs.org/docs/app/guides/upgrading/version-16)
- [Module Federation Documentation](https://webpack.js.org/concepts/module-federation/)
- [@module-federation/nextjs-mf GitHub](https://github.com/module-federation/nextjs-mf)

---

**Last Updated:** February 8, 2026  
**Decision Maker:** AI Assistant  
**Project Status:** ✅ All three MFE servers running successfully on v15
