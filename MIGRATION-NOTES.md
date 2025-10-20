# Import Refactoring - Migration Notes

## Overview
This document tracks the migration from CDN-based runtime imports to bundled npm dependencies for production readiness.

## Changes Made

### 1. Dependency Installation
All previously CDN-loaded libraries are now installed as npm packages:

```bash
npm install tailwindcss postcss autoprefixer @tailwindcss/typography
npm install jspdf html2canvas html-docx-js
npm install cytoscape cytoscape-cola
npm install katex
```

### 2. Build Configuration

#### Tailwind CSS Setup
- Created `tailwind.config.js` with full theme configuration
- Created `postcss.config.js` for PostCSS processing
- Created `src/index.css` with Tailwind directives and custom styles
- Removed inline Tailwind CDN script from `index.html`

#### Import Updates
- Updated `index.tsx` to import `src/index.css`
- Removed `importmap` from `index.html`
- All dependencies now use ES module imports

### 3. Component Updates

#### StudyNotes.tsx
```typescript
// Before: CDN globals
declare var jspdf: any;
declare var html2canvas: any;
declare var htmlToDocx: any;

// After: Direct imports
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { asBlob } from 'html-docx-js';
```

#### KnowledgeGraph.tsx
```typescript
// Before: CDN globals
declare var cytoscape: any;
declare var cytoscapeCola: any;

// After: Direct imports
import cytoscape from 'cytoscape';
import cola from 'cytoscape-cola';
cytoscape.use(cola);
```

#### CSS Imports
```css
// src/index.css
@import 'katex/dist/katex.min.css';
```

### 4. Security Improvements

#### Environment Variables
- Created `.env.example` as a template
- `.env` already in `.gitignore` (verified)
- **CRITICAL**: The actual API key in `.env` is exposed and needs immediate rotation

#### Recommended Actions
1. **Immediately rotate the exposed Gemini API key**
2. Remove `.env` from git history:
   ```bash
   # Option 1: Using git filter-branch (simple cases)
   git filter-branch --force --index-filter \
     "git rm --cached --ignore-unmatch .env" \
     --prune-empty --tag-name-filter cat -- --all
   
   # Option 2: Using BFG Repo-Cleaner (recommended)
   bfg --delete-files .env
   git reflog expire --expire=now --all
   git gc --prune=now --aggressive
   ```
3. Force push to remote (coordinate with team)

### 5. Package.json Updates
Updated build script to include TypeScript compilation:
```json
"build": "tsc && vite build"
```

## Verification Steps

### Development Build
```bash
npm run dev
```
Should start dev server at http://localhost:3000

### Production Build
```bash
npm run build
```
Should create optimized bundle in `dist/` folder

### Preview Production Build
```bash
npm run preview
```
Should serve the production build locally

## Known Issues & Limitations

### 1. TypeScript Errors
The CSS imports will show linting errors for `@tailwind` directives. This is expected - PostCSS processes these at build time.

### 2. Font Loading
Google Fonts still loaded via CDN. Consider:
- Using `fontsource` packages for offline support
- Or keeping CDN for better caching across sites

### 3. Dependencies Still Using CDN
These may need further consideration:
- Google Fonts (external CDN)
- React/ReactDOM (currently using CDN in importmap - FIXED)

## Next Steps

### Immediate (Security)
- [ ] Rotate exposed API key
- [ ] Clean git history
- [ ] Set up backend proxy for API calls

### Short Term (Sprint 1)
- [ ] Test production build thoroughly
- [ ] Verify all features work with bundled dependencies
- [ ] Run npm audit and fix vulnerabilities
- [ ] Set up ESLint and Prettier

### Medium Term (Sprint 2+)
- [ ] Consider self-hosting fonts
- [ ] Implement proper error boundaries
- [ ] Add loading states for dynamic imports
- [ ] Set up CI/CD pipeline

## Performance Considerations

### Bundle Size Impact
- Before: ~0 KB initial bundle (everything from CDN)
- After: Larger initial bundle but:
  - Better offline support
  - No external network dependency
  - Tree-shaking removes unused code
  - Better caching control

### Optimization Opportunities
1. Code splitting for study tools (Quiz, Flashcards, etc.)
2. Lazy load Cytoscape only when knowledge graph is needed
3. Dynamic imports for PDF/DOCX generation

## Testing Checklist

- [ ] Chat functionality works
- [ ] File uploads work
- [ ] Quiz generation works
- [ ] Flashcards work
- [ ] Study notes with PDF/DOCX export work
- [ ] Knowledge graph renders correctly
- [ ] Audio playback works
- [ ] Settings modal works
- [ ] Session persistence works
- [ ] Mobile responsive design intact
- [ ] Dark mode styling correct

## Rollback Plan

If issues arise, previous CDN-based version can be restored from git:
```bash
git checkout main
# Or specific commit before refactoring
git checkout <commit-hash>
```

## Support & Resources

- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [jsPDF Documentation](https://github.com/parallax/jsPDF)
- [Cytoscape.js Documentation](https://js.cytoscape.org/)
