# AI-Assisted Development Activity 1: Backend Authentication Security Review

**Project:** JobTrack – Smart Job Application Management System  
**AI Tool:** GitHub Copilot Chat (Agent Mode)  
**Technology:** MERN Stack

### Objective
Review the existing backend authentication implementation and identify potential security and validation issues.

### Files Reviewed
- `backend/controllers/authController.js`
- `backend/middleware/authMiddleware.js`
- `backend/models/User.js`
- `backend/routes/authRoutes.js`

### AI-Assisted Task
GitHub Copilot reviewed registration, login, bcrypt password hashing, JWT generation and verification, input validation, and error handling.

### Findings
Copilot identified five low-to-medium severity findings, including:
- JWT verification should explicitly validate signing algorithm and relevant claims.
- Authentication should check whether the user account still exists and is active.
- Registration responses may reveal whether an email address is registered.
- Password security settings require review.
- Bcrypt cost factor should be evaluated for production use.

### Outcome
Generated `SECURITY-REVIEW.md` containing the review findings and beginner-friendly recommendations.

**Commit:** `35ad0fd`

**Developer involvement:** Reviewed the AI-generated findings and selected the documentation-only action rather than automatically modifying authentication code.
