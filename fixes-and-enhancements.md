# StudyMate - Fixes and Enhancements

## 🚨 CRITICAL SECURITY ISSUES (Sprint 0 - Immediate)

### 1. API Key Exposure
- **Issue**: Gemini API key is exposed in `.env` file and bundled into client-side code via `vite.config.ts`
- **Risk**: Anyone can extract and abuse the API key from the browser
- **Action Items**:
  - [ ] Rotate the exposed API key immediately
  - [ ] Add `.env` to `.gitignore` (create `.env.example` for reference)
  - [ ] Remove API key from git history using `git filter-branch` or BFG Repo-Cleaner
  - [ ] Create backend proxy server for all Gemini API calls
  - [ ] Move all `services/geminiService.ts` logic to backend
  - [ ] Update frontend to call backend endpoints instead of Gemini directly

### 2. Client-Side API Architecture
- **Issue**: All Gemini requests execute client-side, exposing API key in every request
- **Solution**: Implement server-side proxy pattern
  - [ ] Set up Express/Fastify backend server
  - [ ] Create `/api/chat`, `/api/simplify`, `/api/analogy`, etc. endpoints
  - [ ] Store API key in server environment variables only
  - [ ] Update frontend service layer to call backend APIs
  - [ ] Add rate limiting and request validation on backend

---

## 🐛 BUG FIXES (Sprint 1)

### 3. Action Button State Management
- **Issue**: `handleAction` disables buttons by matching `msg.text === contextText`
- **Problem**: Duplicate response text will incorrectly disable multiple messages
- **Fix**:
  ```typescript
  // Change from:
  updateMessages(prev => prev.map(msg => 
    msg.text === contextText ? { ...msg, showActions: false } : msg
  ));
  
  // To:
  updateMessages(prev => prev.map(msg => 
    msg.id === targetMessageId ? { ...msg, showActions: false } : msg
  ));
  ```

### 4. Conversation History Bug
- **Issue**: History passed to `generateTutorResponseStream` uses stale `sessions` array
- **Problem**: `.slice(0, -2)` removes the user's prompt from context
- **Fix**: Rebuild history from current session state after user message is added
  ```typescript
  // Get fresh history after state update
  const currentSession = sessions.find(s => s.id === currentSessionId);
  const history = currentSession?.messages.slice(0, -1) ?? [];
  ```

### 5. File Upload Validation
- **Issue**: UI validates file count, but request proceeds with invalid files
- **Fix**: Add server-side validation and early return on client-side validation failure

### 6. localStorage Crash Protection
- **Issue**: No error handling for corrupted localStorage data
- **Fix**: 
  - [ ] Add try-catch with fallback to default state
  - [ ] Add data versioning for migrations
  - [ ] Validate parsed data structure before using

---

## 📦 DEPENDENCY & BUILD ISSUES (Sprint 1 - CURRENT PRIORITY)

### 7. Runtime CDN Dependencies
- **Issue**: App relies on CDN imports that fail in production or offline
- **Dependencies to Bundle**:
  - [ ] React & ReactDOM (currently from aistudiocdn.com)
  - [ ] @google/genai (currently from aistudiocdn.com)
  - [ ] react-markdown (currently from aistudiocdn.com)
  - [ ] remark-gfm (currently from aistudiocdn.com)
  - [ ] remark-math (currently from cdn.jsdelivr.net)
  - [ ] rehype-katex (currently from cdn.jsdelivr.net)
  - [ ] Tailwind CSS (currently from CDN)
  - [ ] jsPDF (currently from CDN)
  - [ ] html2canvas (currently from CDN)
  - [ ] html-to-docx (currently from CDN)
  - [ ] Cytoscape.js (currently from CDN)
  - [ ] WebCola (currently from CDN)
  - [ ] cytoscape-cola (currently from CDN)

- **Action Items**:
  - [ ] Install all dependencies via npm
  - [ ] Remove importmap from `index.html`
  - [ ] Add proper Tailwind build process
  - [ ] Update imports to use bundled modules
  - [ ] Test production build

---

## 🏗️ ARCHITECTURE IMPROVEMENTS (Sprint 2)

### 8. State Management Refactoring
- **Issue**: 600+ line `App.tsx` with complex state logic
- **Solution**:
  - [ ] Extract session management to custom hook or Zustand store
  - [ ] Move message handling to separate context/store
  - [ ] Extract file upload logic to custom hook
  - [ ] Split `App.tsx` into smaller, focused components

### 9. Component Organization
- **Current**: All components in flat `components/` folder
- **Proposed Structure**:
  ```
  components/
  ├── chat/
  │   ├── ChatMessage.tsx
  │   ├── ChatInput.tsx
  │   └── AttachmentPreview.tsx
  ├── study-tools/
  │   ├── Quiz.tsx
  │   ├── Flashcards.tsx
  │   ├── StudyNotes.tsx
  │   └── KnowledgeGraph.tsx
  ├── ui/
  │   ├── Icons.tsx
  │   ├── AudioMiniPlayer.tsx
  │   └── ActionButtons.tsx
  ├── modals/
  │   ├── SettingsModal.tsx
  │   └── OnboardingModal.tsx
  ├── layout/
  │   ├── HistorySidebar.tsx
  │   └── LandingPage.tsx
  └── index.ts (barrel exports)
  ```

### 10. Service Layer Enhancement
- [ ] Create API client abstraction layer
- [ ] Add request/response interceptors
- [ ] Implement retry logic for failed requests
- [ ] Add request cancellation for navigation
- [ ] Create TypeScript types for all API responses

---

## ✅ TESTING INFRASTRUCTURE (Sprint 3)

### 11. Unit Tests
- **Current**: No tests
- **Priority Tests**:
  - [ ] Chat message rendering
  - [ ] Session management logic
  - [ ] File upload validation
  - [ ] localStorage persistence
  - [ ] Settings modal form handling

### 12. Integration Tests
- [ ] Full chat flow (send message → receive response)
- [ ] Study tools generation (quiz, flashcards, notes)
- [ ] Session switching and persistence
- [ ] Error handling scenarios

### 13. E2E Tests
- [ ] Complete user journey: landing → chat → study tools → settings
- [ ] File upload and preview
- [ ] Knowledge graph interaction
- [ ] Audio playback

---

## 🎨 UX/UI ENHANCEMENTS (Sprint 4)

### 14. Performance Optimizations
- [ ] Memoize expensive components (Quiz, KnowledgeGraph)
- [ ] Virtualize chat message list for long conversations
- [ ] Lazy load study tool components
- [ ] Optimize re-renders in message streaming
- [ ] Add skeleton loaders for async operations

### 15. Accessibility Improvements
- [ ] Add ARIA labels and roles throughout
- [ ] Ensure keyboard navigation works everywhere
- [ ] Add focus management for modals
- [ ] Test with screen readers
- [ ] Add high contrast mode support

### 16. Mobile Responsiveness
- [ ] Test and fix layouts on mobile devices
- [ ] Improve touch targets (min 44x44px)
- [ ] Add swipe gestures for sidebar
- [ ] Optimize file preview on small screens
- [ ] Test audio player on mobile browsers

### 17. Loading & Error States
- [ ] Add consistent loading indicators
- [ ] Improve error messages with actionable steps
- [ ] Add retry buttons for failed operations
- [ ] Show progress for file uploads
- [ ] Add offline mode detection

---

## 🚀 FEATURE ENHANCEMENTS (Sprint 5)

### 18. Advanced Study Features
- [ ] Spaced repetition algorithm for flashcards
- [ ] Progress tracking and statistics
- [ ] Export chat history
- [ ] Search within conversations
- [ ] Bookmark important messages

### 19. Collaboration Features
- [ ] Share study notes with others
- [ ] Public/private session links
- [ ] Collaborative quiz taking
- [ ] Study group features

### 20. Personalization
- [ ] Theme customization (colors, fonts)
- [ ] Custom system prompts per session
- [ ] Favorite topics/subjects
- [ ] Learning style preferences
- [ ] Custom keyboard shortcuts

---

## 📊 MONITORING & ANALYTICS (Sprint 6)

### 21. Error Tracking
- [ ] Integrate Sentry or similar service
- [ ] Add error boundaries with fallback UI
- [ ] Track API failures and retry patterns
- [ ] Monitor client-side performance

### 22. Usage Analytics
- [ ] Track feature usage (anonymized)
- [ ] Monitor session duration
- [ ] Measure study tool effectiveness
- [ ] A/B test UI variations

### 23. Performance Monitoring
- [ ] Add Web Vitals tracking
- [ ] Monitor bundle size
- [ ] Track API response times
- [ ] Monitor memory usage for long sessions

---

## 🔧 DEVOPS & DEPLOYMENT (Sprint 7)

### 24. CI/CD Pipeline
- [ ] Set up GitHub Actions for automated testing
- [ ] Add build and deploy workflows
- [ ] Implement preview deployments for PRs
- [ ] Add automated dependency updates (Dependabot)

### 25. Environment Management
- [ ] Set up separate dev/staging/prod environments
- [ ] Configure environment-specific variables
- [ ] Add feature flags for gradual rollouts
- [ ] Set up monitoring and alerting

### 26. Documentation
- [ ] Add inline code documentation
- [ ] Create component storybook
- [ ] Write API documentation
- [ ] Add architecture decision records (ADRs)
- [ ] Create contribution guidelines

---

## 📝 TECHNICAL DEBT

### 27. Code Quality
- [ ] Set up ESLint with strict rules
- [ ] Add Prettier for consistent formatting
- [ ] Configure pre-commit hooks (Husky)
- [ ] Add TypeScript strict mode
- [ ] Remove any `any` types

### 28. Browser Compatibility
- [ ] Test in Safari, Firefox, Edge
- [ ] Add polyfills for older browsers
- [ ] Document minimum browser versions
- [ ] Add browser compatibility warnings

### 29. Security Headers
- [ ] Add Content Security Policy
- [ ] Configure CORS properly
- [ ] Add rate limiting
- [ ] Implement CSRF protection
- [ ] Add security headers in production

---

## 🎯 SPRINT PRIORITY SUMMARY

| Sprint | Focus Area | Priority | Estimated Effort |
|--------|-----------|----------|------------------|
| **Sprint 0** | Security Fixes | 🔴 Critical | 2-3 days |
| **Sprint 1** | Dependency Refactor & Bug Fixes | 🔴 High | 3-5 days |
| **Sprint 2** | Architecture Refactoring | 🟡 Medium | 1-2 weeks |
| **Sprint 3** | Testing Infrastructure | 🟡 Medium | 1 week |
| **Sprint 4** | UX/UI Polish | 🟢 Low | 1 week |
| **Sprint 5** | New Features | 🟢 Low | 2 weeks |
| **Sprint 6** | Monitoring | 🟢 Low | 3-5 days |
| **Sprint 7** | DevOps | 🟢 Low | 1 week |

---

## 📌 NOTES

- Sprint 0 (Security) should be addressed IMMEDIATELY before any other work
- Sprint 1 (Dependencies) is required before production deployment
- Sprints 2-7 can be adjusted based on team capacity and business priorities
- Each sprint should include code review and QA time
- Consider breaking larger sprints into smaller increments for faster iteration
