# Portfolio API — Assignment 2

**Rakhat Tazhmaganbetov · SE-2508**

## Objective

Build a REST API with Node.js and Express to create, read, update and delete portfolio profiles. The API returns JSON. You can test it in Postman without a frontend.

## Run the project

Install Node.js with npm. Open a terminal in the project folder and run these commands.

```sh
npm ci
node server.js
```

In Windows PowerShell, use `npm.cmd ci` if script execution is blocked. Keep the terminal open and visit [localhost:3000](http://localhost:3000/). Press Ctrl+C to stop the server.

Profiles are stored in a JavaScript array. Restarting the server restores the original profile with ID 1 and clears all changes.

## Endpoints

| Method | Path | Action | Success |
| --- | --- | --- | --- |
| GET | `/` | Check the server | 200 |
| GET | `/api/profiles` | List profiles | 200 |
| GET | `/api/profiles/:id` | Find one profile | 200 |
| POST | `/api/profiles` | Create a profile | 201 |
| PUT | `/api/profiles/:id` | Replace all four profile fields | 200 |
| DELETE | `/api/profiles/:id` | Delete a profile | 200 |

Replace `:id` with a number, for example `1`. For POST and PUT, select **Body → raw → JSON** in Postman. All four fields are required. The server assigns the ID.

```json
{
  "name": "Arman",
  "email": "arman@example.com",
  "title": "Developer",
  "bio": "I am a web developer"
}
```

## Setup and project structure

### 1. Install Express

The initial setup used `npm init -y` and `npm install express`. The lock file lets `npm ci` install the same dependency versions.

![1. Install Express](screenshots/01-setup.png)

### 2. Start the server

The last two lines show the launch command and the port used by `server.js`.

![2. Start the server](screenshots/02-server.png)

### 3. Check GET /

Postman received `200 OK` and the message `Portfolio API is running`.

![3. Check GET /](screenshots/03-root.png)

### 4. Separate the project files

This early screenshot shows the folder named `routers`. Its final name is `routes`.

![4. Separate the project files](screenshots/04-initial-structure.png)

| File | Responsibility |
| --- | --- |
| `server.js` | Starts the server on port 3000. |
| `app.js` | Reads JSON, connects the router and handles errors. |
| `routes/profileRoutes.js` | Matches the HTTP method and path to a controller function. |
| `middleware/validateProfile.js` | Checks the four required fields before POST and PUT. |
| `controllers/profileController.js` | Reads request data, calls the model and sends a JSON response. |
| `models/profileModel.js` | Stores profiles, assigns IDs and updates the array. |

## Postman tests

### GET /api/profiles — list profiles

The square brackets show that the response is an array, even with only one profile.

![GET /api/profiles — list profiles](screenshots/05-list.png)

### GET /api/profiles/1 — read one profile

The response contains one object with ID 1.

![GET /api/profiles/1 — read one profile](screenshots/06-get-one.png)

### POST /api/profiles — create a profile

The server returned `201 Created` and assigned ID 2 to Arman.

![POST /api/profiles — create a profile](screenshots/08-create.png)

### PUT /api/profiles/1 — update a profile

The title changed from Student to Backend Developer. The ID stayed the same.

![PUT /api/profiles/1 — update a profile](screenshots/09-update.png)

### DELETE /api/profiles/1 — remove a profile

The server returned `200 OK` with a confirmation message.

![DELETE /api/profiles/1 — remove a profile](screenshots/10-delete.png)

## Error handling

### DELETE — repeat the same request

The second request returned `404 Profile not found` because the first request removed the profile.

![DELETE — repeat the same request](screenshots/11-delete-again.png)

### GET — missing profile

A lookup for an ID outside the array returned `404 Profile not found`.

![GET — missing profile](screenshots/07-missing-profile.png)

### POST — missing fields

Sending only a name returned `400 All fields are required`.

![POST — missing fields](screenshots/12-incomplete-post.png)

### PUT — missing fields

Validation runs before the controller looks up the ID. An incomplete body therefore returns 400 even if the profile is missing.

![PUT — missing fields](screenshots/14-incomplete-put.png)

### POST — invalid JSON

A trailing comma after the last field caused a 400 response. The JSON parser rejected the body before the validation middleware ran.

![POST — invalid JSON](screenshots/15-invalid-json.png)

### GET /api/test — unknown route

No route matches this path, so the server returned `404 Route not found`.

![GET /api/test — unknown route](screenshots/13-unknown-route.png)

## Additional checks

### Local API test results

A separate local run checked 14 requests against a fresh copy of the in-memory data. The final test simulated a model failure to check that the error handler returns `500` with `Server error` and hides internal details.

![Local API test results](screenshots/16-local-tests.png)

## Reflection

The two 404 responses show why the message matters. A missing profile means the request reached the controller. An unknown route means the path did not match a handler. The main limitation is that restarting the server clears changes. A database would keep profiles between runs.

