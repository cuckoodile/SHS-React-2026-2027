# Penwork Blog API

Base URL: `http://127.0.0.1:8000/api` (or your tunnel URL + `/api`)

**Live docs (try the endpoints in the browser)**

| Page | URL |
|---|---|
| Swagger UI (demo) | `http://127.0.0.1:8000/` or `/api/docs/` |
| ReDoc (read-only) | `/api/redoc/` |
| OpenAPI schema | `/api/schema/` (also saved as `docs/openapi.yaml`) |

## Authentication

The API uses JWT (SimpleJWT). Log in to get an `access` token, then send it on every request except login and register:

```
Authorization: Bearer <access token>
```

Access tokens last 1 day, refresh tokens 7 days.

## Errors

| Status | Meaning | Example body |
|---|---|---|
| 400 | Validation failed | `{"password": ["This password is too common."]}` |
| 401 | Missing or invalid token | `{"detail": "Authentication credentials were not provided."}` |
| 403 | Not the owner | `{"detail": "You can only update your own blogs."}` |
| 404 | Not found | `{"detail": "No Blog matches the given query."}` |

## Endpoints

### Auth

**POST `/token/`**: Log in. No token needed.
Body (JSON): `{"username": "ana", "password": "..."}`
Response 200: `{"access": "...", "refresh": "..."}`

**POST `/token/refresh/`**: Get a new access token. No token needed.
Body (JSON): `{"refresh": "..."}`
Response 200: `{"access": "..."}`

### Users

**POST `/users/`**: Register. No token needed. Send `multipart/form-data` to include an avatar, or JSON without one.

| Field | Type | Required |
|---|---|---|
| username | string | yes |
| email | string (unique) | yes |
| password | string | yes |
| confirm_password | string | yes, must match password |
| first_name, last_name | string | no |
| middle_name | string | no |
| bio | string | no |
| avatar | image file | no |

Response 201: the user object.

**GET `/users/`**: List writers. Query: `search` (username, first name, last name).

**GET `/users/me/`**: The logged in user.

**GET `/users/{id}/`**: View any profile.

**PATCH `/users/{id}/`**: Update a profile. Owner only (403 otherwise). All fields optional. Send `password` and `confirm_password` together to change the password.

User object:
```json
{
  "id": 1,
  "username": "ana",
  "email": "ana@example.com",
  "first_name": "Ana",
  "middle_name": "",
  "last_name": "Cruz",
  "bio": "I write about travel.",
  "avatar": "http://127.0.0.1:8000/media/avatars/ana.png",
  "date_joined": "2026-12-02T10:15:00+08:00"
}
```

### Blogs

**GET `/blogs/`**: List blogs, newest first. Queries: `search` (title or content), `author` (user id).

**POST `/blogs/`**: Write a blog. The logged in user becomes the author.

| Field | Type | Required |
|---|---|---|
| title | string (max 200) | yes |
| content | string | yes |
| image | image file | no |

**GET `/blogs/{id}/`**: Read a blog.

**PATCH `/blogs/{id}/`**: Edit a blog. Author only (403 otherwise). All fields optional.

**DELETE `/blogs/{id}/`**: Delete a blog. Author only (403 otherwise). Response 200: `{"detail": "Blog deleted."}`

Blog object:
```json
{
  "id": 3,
  "title": "Three days in Cebu",
  "content": "We landed early...",
  "image": "http://127.0.0.1:8000/media/blogs/cebu.jpg",
  "author": { "id": 1, "username": "ana", "...": "same as the user object" },
  "created_at": "2026-12-02T10:20:00+08:00",
  "updated_at": "2026-12-02T10:20:00+08:00"
}
```

## curl examples

```bash
# Register
curl -X POST http://127.0.0.1:8000/api/users/ \
  -F username=ana -F email=ana@example.com \
  -F password='Str0ng-pass-99' -F confirm_password='Str0ng-pass-99' \
  -F first_name=Ana -F avatar=@ana.png

# Log in
curl -X POST http://127.0.0.1:8000/api/token/ \
  -H "Content-Type: application/json" \
  -d '{"username":"ana","password":"Str0ng-pass-99"}'

# Write a blog
curl -X POST http://127.0.0.1:8000/api/blogs/ \
  -H "Authorization: Bearer $TOKEN" \
  -F title="Hello" -F content="My first post" -F image=@cover.jpg

# Search blogs by one author
curl "http://127.0.0.1:8000/api/blogs/?author=1&search=hello" \
  -H "Authorization: Bearer $TOKEN"
```
