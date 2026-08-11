# Allison Golden — Developer Portfolio

My personal developer portfolio, built to showcase my software development projects, technical experience, education, and approach to building accessible, responsive, and user-focused applications.
The portfolio itself is also a demonstration of my development process, including frontend development, server-side functionality, accessibility, responsive design, API communication, and deployment.

**Live Portfolio:** [allisongolden.vercel.app](https://allisongolden.vercel.app)

## About
I am an Application Development student focused on building a career in software engineering and full-stack development.
I enjoy solving problems through software and creating applications that are not only functional, but also intuitive, accessible, responsive, and maintainable.
This portfolio was built from the ground up to demonstrate both my technical skills and my approach to user experience.

## Portfolio Tech Stack 
### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Font Awesome

### Backend
- Next.js App Router
- Next.js Route Handlers
- Node.js
- EmailJS Node.js SDK

### Development & Deployment
- Git
- GitHub
- Vercel
- npm

## Features
### Responsive Design
The portfolio is designed to provide a consistent experience across a range of screen sizes, from mobile devices to large desktop displays.
Layouts, typography, spacing, navigation, and interactive elements adapt to different viewport sizes rather than relying on a single fixed layout.

### Accessibility
Accessibility is considered throughout the application, including:
- Semantic HTML
- Proper form labels
- Keyboard-accessible interactions
- Visible focus states
- ARIA attributes where appropriate
- Screen-reader considerations
- `prefers-reduced-motion` support

Accessibility is treated as part of the development process rather than as an afterthought.

### Interactive UI
Framer Motion is used selectively to create transitions and animations throughout the portfolio.
Animations are designed to enhance the interface without interfering with usability, with reduced-motion considerations for users who prefer less animation.

### Contact Form
The contact form uses a client/server architecture rather than sending email directly from the browser.
The client submits the form data to a Next.js API route:

```text
User
 │
 ▼
┌─────────────────────────┐
│    Contact Form         │
│    Next.js Client       │
└────────────┬────────────┘
             │
             │ POST /api/contact
             ▼
┌─────────────────────────┐
│   Next.js Route Handler │
│      /api/contact       │
├─────────────────────────┤
│  Request Validation     │
│  ├─ Data type checks    │
│  ├─ Input trimming      │
│  ├─ Required fields     │
│  ├─ Length limits       │
│  ├─ Email validation    │
│  └─ Honeypot check      │
│                         │
│  Server-side secrets    │
│  remain off the client  │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│   EmailJS Node.js SDK   │
│    Server-side only     │
└────────────┬────────────┘
             │
             ▼
        ┌───────────┐
        │   Email   │
        └───────────┘
```

The EmailJS private key and other service credentials are kept server-side using environment variables rather than being exposed to the browser.
The project also includes:
- Server-side input validation
- Input length restrictions
- Email format validation
- Honeypot spam protection
- Rate limiting
- HTTP status handling
- Client-side submission states
- Accessible success/error messaging
  
This provided an opportunity to learn how frontend and backend responsibilities can be separated within a Next.js application.

## Project Structure
```text
src/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── sections/
│   │   └── Contact.tsx
│   └── ...
│
└── ...
```

The project uses the Next.js App Router, with server-side functionality separated into API route handlers.
For example:
`src/app/api/contact/route.ts`
handles the server-side contact form request while:
`src/components/sections/Contact.tsx`
handles the client-side form interface and user interaction.

## Engineering Decisions
### Client vs. Server Responsibilities
The contact form initially handled EmailJS directly from the browser. As part of improving the application's architecture, the email functionality was moved to a server-side Next.js route.
This allowed sensitive credentials to remain outside of client-side JavaScript while providing a centralized location for request validation and server-side protections.

### Environment Variables
Credentials and service configuration are stored using environment variables.
Local development uses environment configuration that is excluded from version control, while production credentials are configured through Vercel's environment variable system.
Sensitive private credentials are never committed to the repository.

### Validation
Validation is performed on both the client and server.
Client-side validation provides immediate feedback and improved the user experience, while server-side validation ensures that requests cannot bypass validation simply by avoiding the frontend.

## Development Practices
This project has helped me practice:
- Component-based React development
- Typescript
- Next.js App Router architecture
- Client/server separation
- REST-style API requests
- Server-side validation
- Environment variable management
- Responsive UI development
- Accessibility
- Animation and interaction design
- Git version control
- Branch-based development
- Production deployment with Vercel
- Debugging and troubleshooting

## Goals
I am currently pursuing opportunities where I can continue developing my skills in:
- Software Engineering
- Full-Stack Development
- Frontend Development
- Mobile Application Development
- Application Development

I am particularly interested in opportunities where I can contribute to real-world software while continuing to learn from experienced developers and teams.

## Contact
**Portfolio:** <https://allisongolden.vercel.app>  
**LinkedIn:** <https://www.linkedin.com/in/allison-golden301/>  
**GitHub:** <https://github.com/AllisonG399>  
**Email:** adgolden301@gmail.com  

## License
This repository contains my personal portfolio and project work. Please contact me before reusing substantial portions of the design or implementation.
