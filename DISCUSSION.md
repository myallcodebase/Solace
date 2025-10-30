# Potential Improvements

### Architecture

If given more time, I would refine the project’s core architecture to improve scalability, maintainability, and visual consistency.  
I’d establish a **unified design system** with global typography, spacing, and color tokens implemented through Tailwind variables. Fonts, sizes, and semantic color palettes would support both light and dark themes for cohesive branding.  
On the code side, I’d move toward a **modular structure** (potentially monorepo), separating shared libraries for UI components, types, and utilities to streamline development and testing.

---

### Backend and Data

I would enhance data performance and reliability through:

- **Search & Indexing:** Add full-text search with `tsvector` + GIN indexes and btree indexes on frequently filtered fields.
- **Pagination:** Switch to keyset (cursor) pagination for faster deep-page queries.
- **Filtering & Sorting:** Implement structured filters (city, degree, specialties as `text[]`), server-side sorting, and field projection to optimize payloads.
- **Caching:** Redis caching with ETag support.
- **Data Normalization:** Store phone numbers in E.164 format and move specialties to a normalized table for accurate filtering and facet counts.

---

### API Design

Version endpoints under `/api/v1`, use a consistent error envelope.  
Add support for **streaming exports**, **bulk admin endpoints**, and automated schema generation for documentation and version tracking.

---

### Frontend User Experience

- **Search, Filtering & Sorting:** Implement debounced, abortable search with URL-synced query states. Support server-driven and client-side column sorting and filtering by country and degree.
- **Usability & Accessibility:** Add sticky headers, keyboard navigation, and screen reader compatibility with clear visual cues for filters, sorting, and error states.
- **Internationalization & Theming:** Enable i18n, locale-aware formatting, and dark mode using unified theme tokens.

---

### Observability

Integrate Sentry for error tracking on both frontend and backend.  
Use structured logs with request IDs and track metrics such as latency, error rate, and cache hits.  
Add dashboards and alerts to monitor performance and stability in real time.

---

### Testing

Expand test coverage to improve confidence and prevent regressions:

- Unit tests for utilities and hooks.
- Component tests for all UI states.
- Integration tests with Testcontainers for API and DB.
- E2E flows with Playwright.
- Performance/load tests for search and pagination with CI budgets enforced.

---

### Developer Experience and CI/CD

Improve the developer workflow through:

- Environment validation (Zod), typed configuration loader, and Storybook for UI documentation.
- Pre-commit hooks for linting, type-checking, and testing.
- CI pipelines with build, test, coverage, migration, and preview deploys.  

Docker wasn’t connected due to environment constraints and limited time, so PostgreSQL integration was not completed.

---
