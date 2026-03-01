# Minimal Login App

A very minimal Next.js application with a login screen and a protected home page.

## Features

- Login page with form validation
- Protected home page accessible only after login
- Cookie-based authentication
- Minimalistic design

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Navigate to the login page
2. Enter any username and password (non-empty)
3. You'll be redirected to the home page
4. Click logout to return to the login page

## Technologies Used

- Next.js 14 with App Router
- React 18
- Tailwind CSS for styling
- Server Actions for authentication

## Design Documents

For detailed system design information, refer to:
- [High-Level Design](high-level-design.txt)
- [Low-Level Design](low-level-design.txt)
- [PlantUML Diagrams](requirement-documents/plantuml/)

The PlantUML diagrams are organized as follows:
- `001-system-architecture.puml` - System architecture diagram
- `002-login-sequence.puml` - Login sequence diagram  
- `003-component-diagram.puml` - Component structure diagram
- `004-data-flow-diagram.puml` - Data flow diagram
- `005-class-diagram.puml` - Class diagram

Generated PNG files are stored in `requirement-documents/diagrams/`

## Note

This is a demo application with minimal security. In a real application, you would:
- Use proper password hashing
- Implement a database for user storage
- Use proper session management
- Add comprehensive validation and error handling
