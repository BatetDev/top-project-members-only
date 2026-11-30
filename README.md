# Members Only

<div align="center">

A private-club message board built for The Odin Project's NodeJS curriculum: anyone can read the messages, but only club members can see who wrote them.

**Built with:**

![NodeJS](https://img.shields.io/badge/node.js-%2343853D.svg?style=for-the-badge&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/express-%23000000.svg?style=for-the-badge&logo=express&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/postgresql-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white) ![Neon](https://img.shields.io/badge/Neon-00E599?style=for-the-badge&logo=neon&logoColor=black) ![EJS](https://img.shields.io/badge/EJS-%23B4CA65.svg?style=for-the-badge&logo=ejs&logoColor=black) ![Passport](https://img.shields.io/badge/Passport-34E27A?style=for-the-badge&logo=passport&logoColor=white) ![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwindcss&logoColor=white)

[View Code](https://github.com/BatetDev/top-project-members-only) - [Live Demo](https://top-project-members-only-ka03.onrender.com/)

</div>

## 📖 About

Members Only is a message board with tiered visibility. Guests can read every message, but authors and timestamps stay hidden until you join the club with a secret passcode. Admins, promoted through a second passcode, can also delete messages.

The live demo is deployed on [Render](https://render.com/) and uses [Neon](https://neon.tech/) as its hosted PostgreSQL database, while local development runs against a local PostgreSQL instance.

The application emphasises authentication and authorisation fundamentals:

- Passport local strategy with `bcrypt` password comparison
- Sessions persisted in PostgreSQL via `connect-pg-simple`, so logins survive restarts and redeploys
- `serializeUser` stores only the user id, and `deserializeUser` re-fetches the user on every request, so permission changes take effect immediately
- Two independent permission flags (`is_member`, `is_admin`), both defaulting to `FALSE` in the schema
- Authorisation enforced by route-level middleware, not by hiding buttons
- Parameterised SQL via `pg` and a connection pool, with a `JOIN` that fetches message authors in a single query
- Server-side validation with `express-validator`, including a custom password-confirmation rule
- EJS templating with escaped user content

Built as part of The Odin Project's NodeJS curriculum.

## 🌫️ Key Features

✅ Sign-up with server-side validation and password confirmation  
✅ Passwords hashed with bcrypt, never stored or echoed in plain text  
✅ Session-based login and logout (logout is a POST form, not a GET link)  
✅ Guests read all messages; members additionally see the author and date  
✅ Secret passcode to join the club, separate passcode to become admin  
✅ Admin-only message deletion, enforced on the route as well as in the UI  
✅ New accounts start as non-members, and the client cannot grant itself privileges  
✅ Sessions stored in Postgres, so a redeploy doesn't log everyone out  
✅ Auth-aware navigation and an idempotent seed script covering every permission level

## 🛠 Built With

- [Node.js](https://nodejs.org/) as the runtime
- [Express](https://expressjs.com/) for routing and middleware
- [PostgreSQL](https://www.postgresql.org/) for persistence
- [pg](https://node-postgres.com/) as the PostgreSQL client
- [Passport](https://www.passportjs.org/) with `passport-local` for authentication
- [express-session](https://github.com/expressjs/session) and [connect-pg-simple](https://github.com/voxpelli/node-connect-pg-simple) for session storage
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js) for password hashing
- [express-validator](https://express-validator.github.io/docs/) for server-side validation
- [EJS](https://ejs.co/) for server-rendered views
- [Tailwind CSS v4](https://tailwindcss.com/) (CLI) for styling
- [Render](https://render.com/) for hosting the live demo
- [Neon](https://neon.tech/) for hosted, serverless PostgreSQL in production

## 🧪 Getting Started

Requires Node.js 24.x and either a local PostgreSQL instance or a free [Neon](https://neon.tech/) project.

```bash
# Clone the repository
git clone https://github.com/BatetDev/top-project-members-only.git

# Navigate to project directory
cd top-project-members-only

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# then edit .env (see below)

# Create the tables
psql -d members_only -f db/schema.sql

# Optional: seed demo users and messages
node db/seed.js

# Run development server
npm run dev
```

### Environment variables

| Variable         | Purpose                                          |
| ---------------- | ------------------------------------------------ |
| `DATABASE_URL`   | PostgreSQL connection string                     |
| `SESSION_SECRET` | Signs the session cookie                         |
| `CLUB_PASSCODE`  | Passcode that grants membership                  |
| `ADMIN_PASSCODE` | Passcode that grants membership and admin rights |
| `PORT`           | Optional, defaults to `3000`                     |

Generate a session secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> Leave `NODE_ENV` unset locally. It is set to `production` on Render, which enables `Secure` cookies. Over plain `http://localhost` the browser refuses to return a secure cookie, and login silently fails.

### Database setup

**Option A: Local PostgreSQL**

```bash
createdb members_only
psql -d members_only -f db/schema.sql
```

Then point `DATABASE_URL` at your local instance in `.env`.

**Option B: Neon**

1. Create a project at [neon.tech](https://neon.tech/).
2. Copy the connection string from the Neon dashboard into `.env`, keeping `sslmode=verify-full`.
3. Apply `db/schema.sql` in the Neon SQL Editor.

`db/schema.sql` drops and recreates the tables, so never run it against data you want to keep. The `session` table is created automatically on first boot.

### Scripts

| Command           | Description                                 |
| ----------------- | ------------------------------------------- |
| `npm run dev`     | Server with file watching                   |
| `npm run dev:css` | Tailwind v4 watch build                     |
| `npm run dev:all` | Server, CSS watch and browser-sync together |
| `npm start`       | Production start                            |

The app runs at `http://localhost:3000`.

## 📜 Credits

- Original project by: [The Odin Project](https://www.theodinproject.com/lessons/node-path-nodejs-members-only)
