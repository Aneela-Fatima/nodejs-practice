# URL Shortener App

A simple Express.js URL shortener with user signup/login, short URL creation, and click analytics. The app uses MongoDB via Mongoose, EJS for rendering views, and an in-memory session store for login state.

## Project Structure

- `index.js` - main Express server and route registration
- `connect.js` - MongoDB connection helper
- `middlewares/auth.js` - routes protection and user session loader
- `service/auth.js` - in-memory session storage
- `controllers/url.js` - short URL creation and analytics handlers
- `controllers/user.js` - signup and login handlers
- `routes/url.js` - URL-related routes
- `routes/staticRouter.js` - public page routes
- `routes/user.js` - user signup/login POST routes
- `models/url.js` - Mongoose URL schema
- `models/user.js` - Mongoose User schema
- `views/` - EJS templates for pages

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start MongoDB locally or set `MONGODB`:

```bash
npm start
```

3. Open the app in your browser:

```text
http://localhost:8001
```

## How the App Works

### `index.js`

This file sets up Express and registers middleware and routes:

- `app.use(express.json())` and `app.use(express.urlencoded({ extended: false }))` parse request bodies.
- `app.use(cookieParser())` parses cookies for login sessions.
- `app.use("/url", restrictToLoggedinUserOnly, urlRoute)` protects the URL routes and requires login.
- `app.use("/user", userRoute)` handles signup and login POST requests.
- `app.use("/", checkAuth, staticRoute)` loads the current user if a session cookie exists and serves public pages.
- `app.get("/url/:shortId", ...)` redirects short URLs to the original destination and records one visit.

### `connect.js`

- `connectToMongoDB(url)` connects Mongoose to MongoDB.
- Uses `process.env.MONGODB` or defaults to `mongodb://localhost:27017/short-url`.

### `middlewares/auth.js`

- `restrictToLoggedinUserOnly(req, res, next)`
  - reads `uid` cookie
  - looks up the user via `getUser(uid)`
  - redirects to `/login` if no session is found
  - sets `req.user` when logged in

- `checkAuth(req, res, next)`
  - reads `uid` cookie
  - loads the user if available,
  - sets `req.user = user` or leaves it undefined.

### `service/auth.js`

- stores sessions in-memory with a `Map`
- `setUser(id, user)` saves a session id and user object
- `getUser(id)` retrieves the logged-in user by session id

> Note: This is not persistent across server restarts.

## Models

### `models/user.js`

`User` schema fields:

- `name` - required string
- `email` - required unique string
- `password` - required string

### `models/url.js`

`URL` schema fields:

- `shortId` - required unique short identifier
- `redirectURL` - required original URL
- `visitHistory` - array of `{ timestamp }`
- `createdBy` - reference to the creating user

## Controllers

### `controllers/user.js`

- `handleUserSignup(req, res)`
  - reads `name`, `email`, `password` from `req.body`
  - creates a new `User`
  - redirects to `/`

- `handleUserLogin(req, res)`
  - reads `email`, `password` from `req.body`
  - finds a matching user in MongoDB
  - if missing, renders `login` with `Invalid Username or Password`
  - otherwise generates a `sessionId` using `uuid`
  - stores the session with `setUser(sessionId, user)`
  - sets `uid` cookie and redirects to `/`

### `controllers/url.js`

- `handleGenerateNewShortURL(req, res)`
  - requires `req.body.url`
  - creates a short ID with `shortid()`
  - saves a new `URL` document with `shortId`, `redirectURL`, empty `visitHistory`, and `createdBy: req.user._id`
  - renders `home` with the generated short ID

- `handleGetAnalytics(req, res)`
  - reads `shortId` from `req.params`
  - finds the URL document
  - returns JSON with `totalClicks` and the raw `visitHistory`

## Routes

### `routes/user.js`

- `POST /user` → `handleUserSignup`
- `POST /user/login` → `handleUserLogin`

### `routes/url.js`

- `POST /url` → create a new short URL
- `GET /url/analytics/:shortId` → return analytics for a short URL

### `routes/staticRouter.js`

- `GET /` → home page, shows URLs for logged-in user
- `GET /signup` → signup page
- `GET /login` → login page

## Page Flow

1. User opens `/signup` to create a new account.
2. User signs in via `/login`.
3. After login, the home page `/` loads and shows `req.user` URLs.
4. User posts `/url` with `url` to generate a short link.
5. The app renders `home` and shows the new short ID.
6. Visiting `/url/:shortId` records a click and redirects to the original destination.
7. Visiting `/url/analytics/:shortId` returns click analytics in JSON.

## Important Notes

- Authentication is session-based using a `uid` cookie and an in-memory store.
- Passwords are stored as plain text in MongoDB. For production, use hashing like `bcrypt`.
- The session store does not survive server restart.
- `nodemon` is used for development restart.

## Run Commands

```bash
npm install
npm start
```

Then open:

```text
http://localhost:8001
```

## Improvements to Add

- password hashing with `bcrypt`
- persistent sessions or JWT
- logout route
- better analytics UI instead of raw JSON
- input validation and sanitization
