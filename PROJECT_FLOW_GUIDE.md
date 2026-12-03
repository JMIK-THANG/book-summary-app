# Book Summary App — My Project Flow Guide

This guide is my quick map for understanding how the frontend, backend, and database work together.

## The most important idea

Every feature follows approximately the same journey:

```text
User opens a page or clicks a button
                ↓
React calls a frontend function
                ↓
fetch() sends an HTTP request
                ↓
Express finds the matching backend route
                ↓
The route calls a controller function
                ↓
The controller queries PostgreSQL
                ↓
PostgreSQL returns a result
                ↓
The controller sends JSON to the frontend
                ↓
response.json() converts the JSON to JavaScript
                ↓
React saves the result in state
                ↓
React renders the updated screen
```

The four pieces I should always find are:

1. **Frontend function** — Where is `fetch()` called?
2. **Backend route** — Which method and path match the request?
3. **Controller** — What work happens after the route matches?
4. **Database query** — What SQL reads or changes the data?

---

## How an endpoint is identified

An endpoint is the combination of an HTTP method and a path.

```text
GET    /books       Get all books
POST   /books       Add a book
PUT    /books/:id   Update a book
DELETE /books/:id   Delete a book
```

`GET /books` and `POST /books` are different endpoints even though their paths are the same.

Common HTTP methods:

- `GET` reads data.
- `POST` creates data.
- `PUT` replaces or updates data.
- `PATCH` changes one part of data.
- `DELETE` removes data.

---

## Where the backend URL comes from

The frontend reads the URL in `src/hooks/useBook.js`:

```js
const backendUrl = import.meta.env.VITE_BACKEND_URL;
```

For local development, `.env` contains:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Therefore:

```js
fetch(`${backendUrl}/books`)
```

becomes:

```text
http://localhost:5000/books
```

In production, `.env.production` supplies the deployed backend URL.

---

# Flow 1: Load all books

## What starts it?

No button is required. Opening or refreshing the app renders `App.jsx`, which calls:

```js
const { books } = useBook();
```

Inside `src/hooks/useBook.js`, `useEffect` calls `getBooks()`:

```js
useEffect(() => {
  getBooks();
  getCounts();
}, []);
```

## Frontend request

```js
const response = await fetch(`${backendUrl}/books`);
```

Because no method is specified, `fetch()` uses `GET`.

## Backend route

In `server.js`:

```js
app.use("/books", bookRoutes(pool));
```

In `routes/bookRoutes.js`:

```js
bookRouter.get("/", bookController(pool).getBooks);
```

The two paths combine:

```text
/books + / = GET /books
```

Express then calls the backend `getBooks` controller.

## Controller and database

```js
const result = await pool.query(
  "SELECT * FROM books ORDER BY id DESC",
);
```

Meaning:

- `SELECT *` gets every column.
- `FROM books` reads the `books` table.
- `ORDER BY id DESC` puts the newest/highest ID first.
- The returned records are stored in `result.rows`.

The controller sends the result:

```js
res.json({
  data: result.rows,
  status: "success",
});
```

## Frontend receives the books

```js
const bookData = await response.json();
setBooks(bookData.data);
```

`setBooks()` changes React state. React then renders the books on Home and Library.

Complete flow:

```text
App renders
→ useBook runs
→ useEffect calls getBooks
→ GET /books
→ book route
→ getBooks controller
→ SELECT from PostgreSQL
→ JSON response
→ setBooks
→ books appear on screen
```

---

# Flow 2: Add a book

## What starts it?

An administrator fills out the book form and clicks the submit/add button.

The form eventually calls the frontend `addBook(newBook)` function in `useBook.js`.

## Frontend request

```js
const response = await fetch(`${backendUrl}/books`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
  },
  body: formData,
});
```

Important details:

- `POST` means create something.
- `formData` contains the title, author, summary, category, and image.
- The token proves that the user is logged in.

## Backend route

```js
bookRouter.post(
  "",
  authenticateToken,
  upload.single("image"),
  bookController(pool).addBook,
);
```

Order of execution:

```text
POST /books
→ authenticateToken checks the login token
→ upload handles the image
→ addBook controller inserts the book
```

## Frontend updates the screen

After the backend returns the created book:

```js
setBooks((previousBooks) => [bookData.data, ...previousBooks]);
```

The new book is placed at the beginning of the existing array.

---

# Flow 3: Edit a book

The frontend sends:

```js
fetch(`${backendUrl}/books/${id}`, {
  method: "PUT",
  headers: {
    Authorization: `Bearer ${token}`,
  },
  body: formData,
});
```

If the ID is `12`, the request becomes:

```text
PUT /books/12
```

The backend matches:

```js
bookRouter.put(
  "/:id",
  authenticateToken,
  upload.single("image"),
  bookController(pool).updateBook,
);
```

`:id` is a route parameter. Express makes it available as:

```js
req.params.id
```

After receiving the updated book, React replaces only the matching item:

```js
setBooks((previousBooks) =>
  previousBooks.map((book) =>
    Number(book.id) === Number(id) ? bookData.data : book,
  ),
);
```

---

# Flow 4: Delete a book

The delete button calls:

```js
deleteBook(id);
```

The frontend sends:

```js
fetch(`${backendUrl}/books/${id}`, {
  method: "DELETE",
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
```

The backend matches:

```js
bookRouter.delete(
  "/:id",
  authenticateToken,
  bookController(pool).deleteBook,
);
```

After success, React removes the book from state:

```js
setBooks((previousBooks) =>
  previousBooks.filter(
    (book) => Number(book.id) !== Number(id),
  ),
);
```

---

# Flow 5: Login

## What starts it?

The user enters an email and password and clicks **Login**.

The form calls:

```js
checkLogin();
```

## Frontend request

In `src/pages/Login/Login.jsx`:

```js
fetch(`${backendUrl}/auth/login`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    email,
    password,
  }),
});
```

## Backend route

In `server.js`:

```js
app.use("/auth", authRoutes(pool));
```

In `routes/authRoutes.js`:

```js
authRouter.post("/login", authController(pool).login);
```

Combined endpoint:

```text
POST /auth/login
```

## What the controller does

```text
Find user by email
→ compare entered password with hashed password
→ create a JWT token
→ return user and token
```

The frontend saves them:

```js
localStorage.setItem("token", userDetail.token);
localStorage.setItem("user", JSON.stringify(userDetail.data));
```

Later, protected requests send the token:

```js
Authorization: `Bearer ${token}`
```

---

# Flow 6: Registration

The user submits the registration form, which sends:

```text
POST /auth/register
```

Route combination:

```text
app.use("/auth", authRoutes(pool))
                    +
authRouter.post("/register", register)
                    =
POST /auth/register
```

The controller:

1. Checks whether the email already exists.
2. Hashes the password with bcrypt.
3. Inserts the user into PostgreSQL.
4. Sends a success response.

---

# Flow 7: Comments

The backend mounts comment routes with:

```js
app.use("/comments", commentRoutes(pool));
```

Load comments for book `12`:

```text
Frontend: GET /comments/12
Backend:  commentRouter.get("/:bookId", getComment)
```

Add a comment:

```text
Frontend: POST /comments
Backend:  commentRouter.post("/", authenticateToken, addComment)
```

Adding a comment requires a login token. Reading comments does not.

---

# Flow 8: Short Reads

The backend mounts:

```js
app.use("/short-reads", shortReadRoutes(pool));
```

The complete endpoints are:

```text
GET    /short-reads      Get all Short Reads
POST   /short-reads      Add a Short Read
PUT    /short-reads/:id  Update a Short Read
DELETE /short-reads/:id  Delete a Short Read
```

`useShortReads.js` automatically loads Short Reads with `useEffect`, similar to books:

```text
Component renders
→ useEffect calls getShortReads
→ GET /short-reads
→ backend route
→ controller queries short_reads
→ JSON returns
→ setShortReads
→ cards appear on screen
```

---

# How Express combines route paths

Always combine the path in `server.js` with the path in the route file.

Example:

```js
app.use("/auth", authRoutes(pool));
authRouter.post("/login", login);
```

Result:

```text
POST /auth/login
```

Another example:

```js
app.use("/books", bookRoutes(pool));
bookRouter.put("/:id", updateBook);
```

Result:

```text
PUT /books/:id
```

This is the first thing to check when an endpoint returns `404 Not Found`.

---

# My debugging checklist

When something does not work, check these in order:

## 1. Did the frontend function run?

Add a temporary log:

```js
console.log("getBooks is running");
```

## 2. What exact request was sent?

Open browser Developer Tools → Network and check:

- Request URL
- Method
- Status code
- Response body

## 3. Does the backend route match?

Compare both the method and complete path:

```text
Frontend: GET /books
Backend:  GET /books
```

## 4. Did the controller run?

Add a temporary backend log:

```js
console.log("getBooks controller is running");
```

## 5. Did PostgreSQL return data?

```js
console.log(result.rows);
```

## 6. What status code was returned?

Common meanings:

- `200` — success
- `400` — invalid user input
- `401` — missing or invalid login token
- `403` — logged in but not allowed
- `404` — no matching route or resource
- `500` — backend/controller/database error

## 7. Is the backend running?

For local development, the frontend expects:

```text
http://localhost:5000
```

## 8. Did I restart or redeploy?

- Restart the local backend after backend changes.
- Deploy the frontend after frontend changes.
- Deploy the backend after backend changes.
- Hard-refresh the live site if it still loads old files.

---

# One sentence to remember

```text
The frontend does not directly access PostgreSQL: fetch calls an Express route, the route calls a controller, and the controller queries the database.
```

