# Backend (ecommerce-auth-backend)
Node/Express demo backend for JWT authentication.

Install:
  npm install

Run:
  npm run dev   # requires nodemon (devDependencies) or
  npm start

Endpoints:
  GET  /                  -> basic status
  POST /signup            -> { username, password }
  POST /login             -> { username, password }  returns { token, user }
  GET  /dashboard         -> protected, requires Authorization: Bearer <token>
