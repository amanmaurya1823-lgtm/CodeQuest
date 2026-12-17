# CodeQuest

A coding practice app with courses, concept lessons, quizzes and an achievements dashboard. The React client uses Vite. The Express API uses MongoDB through Mongoose and JWT for authentication.

## Local setup

Use Node.js 22.12+ and a running MongoDB instance. Copy server/.env.example to server/.env. Set JWT_SECRET to a unique random value generated with `node -p "require('crypto').randomBytes(32).toString('hex')"`. Keep .env private.

Install dependencies from the repository root, including Axios at the root.

```sh
npm install
cd server
npm install
```

Use a fresh development database. The seed scripts delete existing course or quiz records. Run these once from server, then start the API on port 5000.

```sh
node seedCourses.js
node seedConcepts.js
node seedQuiz.js
npm start
```

From the repository root in a second terminal, start the client.

```sh
cd client
npm install
npm run dev
```

Open the local URL printed by Vite, register and choose a course.
