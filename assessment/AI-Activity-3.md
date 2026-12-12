# AI-Assisted Development Activity 3: React Frontend Code Review

**Project:** JobTrack – Smart Job Application Management System  
**Technology:** MERN Stack (MongoDB, Express.js, React.js, Node.js)  
**AI Tool:** GitHub Copilot AI assistant in VS Code  
**Review mode:** Read-only code review

## Files Reviewed

- `frontend/src/App.jsx`
- `frontend/src/pages/Login.jsx`
- `frontend/src/pages/Register.jsx`
- `frontend/src/pages/Dashboard.jsx`
- `frontend/src/pages/AddApplication.jsx`
- `frontend/src/services/api.js`

## Review Objectives

The review assessed:

1. React component structure and state management.
2. Axios API integration.
3. JWT storage and authentication handling.
4. Protected routes and logout behavior.
5. Form validation and error messages.
6. Loading states and user experience.
7. Potential security and performance concerns.

## Findings and Recommended Improvements

| # | Severity | Affected files | Finding | Recommended improvement |
|---|----------|----------------|---------|-------------------------|
| 1 | Medium | `Login.jsx`, `Register.jsx`, `services/api.js` | JWTs are stored in `localStorage`, where same-origin scripts can access them. | Consider secure `HttpOnly`, `SameSite` cookies with appropriate CSRF protections. |
| 2 | Medium | `services/api.js` | The API base URL is hard-coded to `http://localhost:5000/api`, which will not target the deployed API and uses HTTP. | Configure the API URL per deployment environment and use HTTPS. |
| 3 | Medium | `App.jsx`, `services/api.js` | Protected routes check only for a token's presence; there is no shared handling for expired or rejected tokens. | Keep authorization enforced by the backend and consider a shared `401` handler that clears the session and redirects to login. |
| 4 | Low | `Dashboard.jsx`, `AddApplication.jsx` | Dashboard parses stored user JSON without handling malformed data; the edit form also lacks client-side validation consistent with the add form. | Handle invalid stored data gracefully and align edit-form checks with the add form, while keeping backend validation authoritative. |
| 5 | Low | `AddApplication.jsx` | The default applied date is generated using UTC and may differ from the user's local calendar date. | Generate the default date in local time. |
| 6 | Low | `Login.jsx`, `Register.jsx` | Labels are not associated with their inputs, and authentication errors are not marked for assistive-technology announcements. | Associate labels with input IDs and use accessible alert/live-region semantics for errors. |
| 7 | Low | `Dashboard.jsx` | One component handles fetching, filtering, statistics, editing, and deletion; repeated list calculations may add work for large datasets. | Consider extracting focused components/hooks and optimizing calculations if application lists grow. |

## Existing Features Working Well

- Axios requests are centralized, and a request interceptor attaches the stored bearer token.
- Login, registration, and application creation provide loading and error feedback.
- The add-application form checks required fields, HTTP(S) job URLs, and applied/interview date order.
- Logout removes the locally stored token and user data.
- The dashboard supports application search, status filtering, editing, and deletion.

## Review Outcome

This was a read-only review. No application source files were modified, and no terminal commands were run.
