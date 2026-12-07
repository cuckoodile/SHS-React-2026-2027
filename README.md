# 12/14/26 (Monday)

Create a Blog System using our backend URL `https://lqh1wsct-8000.asse.devtunnels.ms/`. All users must be able to post, view, update, and delete their own Blogs, other users can only view other people's Blogs.

In order for any users to access any page other than the `Auth`, they must be logged in first or else, they will be redirected to login page.

# Pages

- **Blogs** (Landing page)
- **Blogs/:id** (Dynamic using URL Params)
- **Writers** (All users page)
- **MyProfile** (Automatically shows the logged in user's data)
- **MyProfile/:id** (Get the user's data using the URL id Params)
- **Auth** (Merged login and register page)
- **NotFound**

# Notes

- Store the `access token` and `id` gained from logging in to localStorage.

# Model Attributes

1. `Users`

- first_name
- middle_name
- last_name
- email
- middle_name
- bio
- avatar

2. `Blogs`

- title
- content
- image
- created_at
- updated_at
- author
