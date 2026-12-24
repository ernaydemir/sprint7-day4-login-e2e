# Login Form E2E Test

Workintech Sprint 7 Day 4 project: React login form, validation, success route and Cypress end-to-end tests.

## Installation
```bash
npm install
npm run dev
```

Keep the Vite server running at http://localhost:5173. In a separate terminal:
```bash
npm run test:e2e
```

For interactive Cypress testing use `npm run cypress:open`.

The form accepts a valid email, a password with at least eight characters including uppercase, lowercase, digit and special character, and terms acceptance. This is a front-end demonstration; it does not authenticate users or store passwords.

The Cypress suite checks successful navigation to the success page, invalid email/password messages, and the disabled state when terms are not accepted.
