# Hashnode — Project Requirements

## 1. Project Overview

**Project Name:** Hashnode — Developer-First Blogging & Publishing Platform

**Project Type:** Full-Stack Web Application

**Technology:** MERN Stack (MongoDB, Express.js, React.js, Node.js)

Hashnode is a developer-focused blogging and publishing platform where users can create, manage, and publish technical articles. It aims to provide a simple writing and reading experience for developers to share knowledge, tutorials, and programming-related content.

## 2. Project Objectives

- Build a full-stack blogging platform using the MERN stack.
- Provide secure user registration and login.
- Allow users to create, edit, publish, and delete blog posts.
- Support Markdown content and code syntax highlighting.
- Display published articles in a public feed.
- Organize articles using technology tags.
- Provide user profiles and a personal dashboard.

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcryptjs |
| API Communication | Axios |
| Routing | React Router |
| Markdown Rendering | react-markdown |
| Code Highlighting | react-syntax-highlighter |

## 4. Functional Requirements

### 4.1 User Authentication

- Users can register with their name, email, and password.
- Users can log in using their credentials.
- Passwords must be securely hashed.
- Authentication must use JWT.
- Authenticated users can access protected routes.
- Users can log out of their accounts.

### 4.2 Blog Post Management

- Authenticated users can create blog posts.
- Each post contains a title and Markdown content.
- Posts can include tags and a cover image URL.
- Users can save posts as drafts or publish them.
- Authors can edit and delete their own posts.
- Users must not be allowed to modify another author's posts.

### 4.3 Public Feed

- Display published blog posts.
- Show post title, excerpt, author, publication date, cover image, and tags.
- Display the newest published posts first.
- Support searching posts by title.
- Draft posts must not appear in the public feed.

### 4.4 Markdown Editor

- Allow users to write articles using Markdown.
- Support formatted text, headings, lists, links, and code blocks.
- Provide code syntax highlighting.

### 4.5 Tags

- Allow posts to be associated with technology tags.
- Provide a way to browse posts by tag.
- Display tag information and related posts.

### 4.6 User Profiles

- Provide public user profiles.
- Display the user's name, biography, and published posts.
- Allow users to update their own profile information.

### 4.7 Dashboard

- Provide a protected dashboard for authenticated users.
- Display the user's published posts and drafts.
- Allow users to manage their own articles.

## 5. Application Routes

| Route | Purpose | Access |
|---|---|---|
| `/` | Public post feed | Public |
| `/post/:slug` | View a blog post | Public |
| `/tag/:slug` | View posts by tag | Public |
| `/login` | User login | Public |
| `/register` | User registration | Public |
| `/dashboard` | Manage personal posts | Protected |
| `/editor/new` | Create a new post | Protected |
| `/editor/:id` | Edit an existing post | Protected |
| `/profile/:id` | View a user profile | Public |
| `/settings` | Update account settings | Protected |

## 6. Non-Functional Requirements

- **Security:** Password hashing, JWT authentication, and protected API routes.
- **Performance:** Efficient API requests and database queries.
- **Maintainability:** Organized frontend and backend code.
- **Usability:** Simple and responsive user interface.
- **Reliability:** Proper error handling and input validation.
- **Scalability:** Modular application structure.

## 7. Future Enhancements

The following features can be considered after completing the core requirements:

- Likes and comments.
- Following authors.
- Bookmarks.
- Reading-time estimation.
- Pagination.
- Cloud image uploads.
- Dark mode.

## 8. Project Constraints

- The project uses JavaScript.
- The application follows the MERN architecture.
- TypeScript and server-side rendering are outside the project scope.
- The project is developed as an individual capstone project.
- The planned development duration is approximately 3 weeks (15–18 working days).

## 9. Expected Outcome

A functional developer-focused blogging platform that allows users to securely create accounts, write technical articles, manage their posts, and discover published content through a public feed.