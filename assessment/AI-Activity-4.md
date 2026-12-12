# AI-Assisted Development Activity 4: Backend API Testing Plan

**Project:** JobTrack – Smart Job Application Management System  
**Technology:** MERN Stack (MongoDB, Express.js, React.js, Node.js)  
**AI Tool:** GitHub Copilot AI assistant in VS Code  
**Deliverable:** Proposed API test cases; no tests were executed

## Files Analyzed

- `backend/routes/authRoutes.js`
- `backend/routes/applicationRoutes.js`
- `backend/controllers/authController.js`
- `backend/controllers/applicationController.js`
- `backend/middleware/authMiddleware.js`

The endpoints below assume the routers are mounted at `/api/auth` and `/api/applications`, consistent with the frontend API base URL. The Express app mount configuration and `Application` model were not among the reviewed files; adjust paths and schema-specific expectations if they differ.

## Testing Objectives

Generate a test plan for registration and login, JWT-protected routes, application creation and retrieval, update and delete behavior, ID validation, user ownership, URL and date validation, and error responses. The expected responses below describe proposed test outcomes; they are not results from executed tests or API calls.

## Test Case Categories

| Category | Test scenarios | Expected HTTP responses |
|---|---|---|
| Registration | Valid unique account; missing required field; malformed email; password shorter than six characters; duplicate email. | `201` valid registration; `400` missing/invalid input; `409` duplicate email. |
| Login | Correct credentials; missing credentials; unknown email; incorrect password. | `200` valid login; `400` missing credentials; `401` invalid credentials. |
| JWT authentication | Missing token; malformed/invalid token; expired token; wrong authorization scheme on protected routes. | `401` for each unauthorized request. |
| Application creation | Valid application; missing or blank company/role; invalid URL or protocol; invalid dates; interview before applied date; schema-invalid field. | `201` valid create; `400` validation failures. Schema-specific validation expectations depend on the `Application` model. |
| Application retrieval | Authenticated user with applications; authenticated user with no applications. | `200` with the caller's applications and count, or `200` with count `0` and an empty array. |
| Application update | Valid update; no recognized fields; invalid ID; nonexistent ID; blank required text; invalid URL/date; partial date conflict; null applied date. | `200` valid update; `400` invalid input/ID; `404` missing or unowned application. |
| Application deletion | Delete owned application; invalid ID; nonexistent ID. | `200` successful deletion; `400` invalid ID; `404` missing application. |
| User ownership | User A lists applications or tries to update/delete User B's application. | `200` list includes only the caller's applications; `404` for another user's application on update/delete. |

## Important Scenarios and Implementation Gaps

- **Authentication:** Registration and login are public routes. Application routes use `protect`; requests without a valid bearer token should receive `401`.
- **CRUD ownership:** The list query filters by the authenticated user. Update and delete queries filter by both application ID and authenticated user ID. Cross-user update/delete attempts should return `404`, without changing the other user's record.
- **Input validation:** The controllers reject missing/blank company name and job role, invalid HTTP/HTTPS URLs, invalid dates, and interview dates earlier than applied dates when both dates are supplied. Mongoose `ValidationError` and `CastError` are mapped to `400` in create/update.
- **Partial date update gap:** The update controller validates only date fields included in that request. Updating just one date to conflict with the already stored other date may currently succeed. The test plan expects `400` and should expose this gap.
- **Missing applied-date gap:** Creation can skip the date-order comparison if `appliedDate` is omitted, even when the model supplies a default. A past interview date may therefore be accepted. The test plan expects `400` when the effective applied date makes the interview date invalid.
- **Null applied-date gap:** An update with `appliedDate: null` may pass because the controller treats null as absent and the reviewed schema was not required. The plan expects `400` if the product requires an applied date.
- **Schema-dependent cases:** Exact enum values and other model constraints require checking `backend/models/Application.js`, which was not analyzed for this plan.
- **Error responses:** The controllers return `500` for unexpected server errors. Database-failure cases can be added to a test suite using controlled mocks or a test database.

## Confirmation

This deliverable is a proposed testing plan only. No API requests were executed, no test cases were run, and no application source files were modified. No test pass/fail results are claimed.
