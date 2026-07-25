# Auth Test Plan - demowebshop.tricentis.com/login

> Level: Senior QA Automation Mentor  
> Approach: UI (Playwright) + API (HTTP requests)  
> Principle: **UI is for validating user experience. API is for business
> logic, security, and edge cases.**

---

## Why Split Tests Into UI and API?

| Criterion      | UI Test                                  | API Test                            |
| -------------- | ---------------------------------------- | ----------------------------------- |
| Speed          | Slow (seconds)                           | Fast (milliseconds)                 |
| Stability      | More fragile (browser/layout dependent)  | More stable                         |
| What it checks | User behavior, layout, navigation        | Business logic, security, sessions  |
| Cost           | Expensive                                | Cheap                               |

**Rule:** If a test can be written at the API level, write it at the API level.  
Write a UI test only when you need to verify what the user sees.

---

## Positive Scenarios

### UI Tests (Playwright)

| ID   | Name                                                                     | Why UI?                                                   |
| ---- | ------------------------------------------------------------------------ | --------------------------------------------------------- |
| P-01 | Login page loads correctly: URL, heading, and text                       | Verifies that the user sees the correct page              |
| P-02 | Form contains all required elements: Email, Password, and Login button   | Checks layout and element availability                    |
| P-03 | "Remember me" checkbox is visible and interactive                       | User-facing UI element                                    |
| P-04 | "Forgot password" link opens /passwordrecovery                          | Navigation check, which is UX behavior                    |
| P-05 | "Register" link opens /register                                         | Navigation check, which is UX behavior                    |
| P-06 | Successful login with valid data using lowercase email                   | Verifies that the user is redirected to the home page     |
| P-07 | After login, header shows the user's email and the "Log out" link        | Visual feedback that can only be checked through UI       |
| P-08 | Logout redirects the user to the home page                               | Checks UX navigation after logout                         |
| P-09 | After logout, the "Log out" link disappears from the header              | Visual state change that can only be checked through UI   |
| P-10 | Login works correctly again after logout                                 | Full end-to-end user scenario                             |
| P-11 | Password field masks entered text with type="password"                  | HTML attribute, part of UX/security                       |
| P-12 | "Remember me" checkbox can be checked and unchecked                     | Interactive UI element                                    |
| P-13 | Login with uppercase email works, meaning email is case-insensitive      | Checks behavior from the user's perspective               |

---

### API Tests (HTTP POST /login)

| ID    | Name                                                                    | Why API?                                |
| ----- | ----------------------------------------------------------------------- | --------------------------------------- |
| PA-01 | POST with valid credentials returns 200 and sets a session cookie        | Checks authentication logic without UI  |
| PA-02 | Session cookie has correct attributes: HttpOnly, Secure, SameSite        | Security check that UI cannot validate  |
| PA-03 | Session is valid: request to /customer/info with cookie returns 200      | Checks the session mechanism directly   |
| PA-04 | After login, a repeated request to a protected page is authorized        | Integration check for session behavior  |

---

## Negative Scenarios

### UI Tests (Playwright)

| ID   | Name                                                                            | Why UI?                                      |
| ---- | ------------------------------------------------------------------------------- | -------------------------------------------- |
| N-01 | Submit an empty form and validation error is displayed                          | User sees the error text                     |
| N-02 | Enter only email without password and error is displayed                        | User sees the error message                  |
| N-03 | Enter only password without email and error is displayed                        | User sees the error message                  |
| N-04 | Email without "@" is blocked by browser validation                              | Browser validation can only be tested in UI  |
| N-05 | Email without domain, for example "user@", is blocked by browser validation     | Browser validation can only be tested in UI  |
| N-06 | Password with spaces fails login and error is visible to the user               | UX behavior for spaces                       |
| N-07 | Leading/trailing spaces in email cause an error or are trimmed automatically    | Input trimming behavior                      |
| N-08 | Unauthorized user opens /customer/info and is redirected to /login              | Navigation flow, which is UX                 |
| N-09 | After logout, opening /customer/info redirects to /login                        | End-to-end user flow                         |

---

### API Tests (HTTP POST /login)

| ID    | Name                                                                            | Why API?                                                 |
| ----- | ------------------------------------------------------------------------------- | -------------------------------------------------------- |
| NA-01 | POST with invalid email and invalid password returns 400/401 with error body    | Business logic: credentials validation                   |
| NA-02 | POST with valid email and invalid password returns 400/401 and wrong password error | Business logic: error differentiation                 |
| NA-03 | POST with invalid email and valid password returns 400/401                      | Business logic                                           |
| NA-04 | POST with empty body returns 400                                                | Edge case: boundary input                                |
| NA-05 | SQL injection in email field: `' OR '1'='1` does not bypass authorization       | **Security** - UI test is unreliable for this            |
| NA-06 | XSS in email field: `<script>alert(1)</script>` is sanitized in the response    | **Security** - fast and reliable through API             |
| NA-07 | Multiple failed login attempts trigger rate limiting or temporary lockout       | **Security / Brute Force** - not tested through UI       |
| NA-08 | Request to /customer/info without cookie returns redirect or 401                | Server-side access control                               |
| NA-09 | Request to /customer/info with invalid/expired cookie returns 401 or redirect   | Session security                                         |
| NA-10 | POST with very long email, 1000+ characters, does not crash server and returns 400 | Edge case, fast through API                           |
| NA-11 | POST with very long password, 1000+ characters, does not crash server and returns 400 | Edge case, fast through API                        |
| NA-12 | Logout: POST /logout invalidates cookie, so the next request with it returns 401 | Session security: invalidation after logout            |

---

## Edge Cases - Additional

| ID   | Name                                              | Level                            |
| ---- | ------------------------------------------------- | -------------------------------- |
| E-01 | Email with Unicode characters, for example Cyrillic | API                            |
| E-02 | Password made only of spaces                      | API                              |
| E-03 | Email with multiple "@" characters                | UI (browser validation)          |
| E-04 | Login with a deactivated account                  | API                              |
| E-05 | Simultaneous login from two tabs                  | API                              |
| E-06 | Login with JavaScript disabled                    | UI (separate accessibility check) |

---

## Summary: When UI, When API?

```text
+-------------------------------------------------------------+
|                    WHEN TO WRITE A UI TEST                  |
+-------------------------------------------------------------+
| Visible elements: text, buttons, fields, errors             |
| Navigation: redirects and transitions between pages         |
| Browser validation: type="email", required                 |
| Interactivity: checkbox, password masking                  |
| End-to-end user scenario: login -> logout                  |
+-------------------------------------------------------------+

+-------------------------------------------------------------+
|                   WHEN TO WRITE AN API TEST                 |
+-------------------------------------------------------------+
| Business logic: server-side credentials validation          |
| Security: SQL injection, XSS, brute force                  |
| Session: cookie attributes, invalidation, expiration        |
| Edge cases: very long data, special characters             |
| Performance: repeated requests                             |
| Server-side access control: protected pages                |
+-------------------------------------------------------------+
```

---

> **Golden rule:** UI tests are expensive. Write them only for what the user  
> sees or interacts with.  
> Everything else belongs at the API level. Faster. More reliable. Cheaper.
