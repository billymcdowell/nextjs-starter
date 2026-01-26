# Next.js Starter

A modern, full-featured Next.js starter template with authentication, database integration, and a beautiful UI built with shadcn/ui components.

## 🚀 Features

- **Next.js 16** with App Router and React Server Components
- **Authentication** powered by Better Auth with:
  - Email/Password authentication
  - Google OAuth integration
  - Session management
  - Protected routes
- **Database** using Drizzle ORM with PostgreSQL:
  - Local development with Docker Compose
  - Production-ready with Neon Serverless
  - Type-safe database queries
- **UI Components** from shadcn/ui:
  - Comprehensive component library
  - Radix UI primitives
  - Tailwind CSS styling
  - Dark mode support
- **Modern Development Experience**:
  - TypeScript for type safety
  - ESLint for code quality
  - Responsive sidebar navigation
  - Theme provider with system preference detection

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher
- **npm** or **yarn** package manager
- **Docker** and **Docker Compose** (for local database)
- **Git** for version control

## 🛠️ Installation

1. **Clone the repository** (or use this as a template):
   ```bash
   git clone <your-repo-url>
   cd nextjs-starter
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory with the following variables:
   ```env
   # Database Configuration
   for local dev with docker use with the var below
   LOCAL_POSTGRES_URL=postgresql://postgres:postgres@localhost:5432/postgres

   for production and staging use neon with the var below
   POSTGRES_URL=your-production-postgres-url-here

   # Better Auth Configuration
   BETTER_AUTH_URL=http://localhost:3000
   BETTER_AUTH_SECRET=your-secret-key-here

   # Google OAuth (Optional - for social login)
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   ```

   **Note**: Generate a secure random string for `BETTER_AUTH_SECRET`. You can use:
   ```bash
   openssl rand -base64 32
   ```

4. **Start the local database**:
   ```bash
   npm run localdb:up
   ```
   This will start PostgreSQL and the Neon WebSocket proxy using Docker Compose.

5. **Run database migrations**:
   ```bash
   npm run db:push
   ```
   This will create the necessary tables in your database.

6. **Start the development server**:
   ```bash
   npm run dev
   ```

7. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

## 🗄️ Database Setup

### Local Development

The project includes a `docker-compose.yml` file that sets up:
- **PostgreSQL** database on port `5432`
- **Neon WebSocket Proxy** on port `5433` (required for Neon serverless driver)

To manage the local database:

```bash
# Start the database
npm run localdb:up

# Stop the database
npm run localdb:down

# Open Drizzle Studio (database GUI)
npm run db:studio
```

### Production Database

For production, you can use:
- **Neon** (recommended) - Serverless PostgreSQL
- **Supabase** - PostgreSQL with additional features
- **Any PostgreSQL database** - Standard connection string

Update the `POSTGRES_URL` environment variable with your production database connection string.

## 📁 Project Structure

```
nextjs-starter/
├── app/                          # Next.js App Router
│   ├── (protected)/             # Protected routes (require authentication)
│   │   ├── account/             # Account management pages
│   │   ├── dashboard/           # Dashboard page
│   │   └── layout.tsx           # Protected layout with sidebar
│   ├── api/                     # API routes
│   │   └── auth/                # Better Auth API endpoints
│   ├── auth/                    # Authentication pages (login, signup, etc.)
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── components/                   # React components
│   ├── ui/                      # shadcn/ui components
│   ├── app-sidebar.tsx          # Main navigation sidebar
│   ├── app-header.tsx           # App header component
│   ├── providers.tsx            # App providers (Auth, Theme)
│   └── theme-provider.tsx       # Theme context provider
├── db/                          # Database configuration
│   ├── auth-schema.ts           # Authentication schema (users, sessions, etc.)
│   └── index.ts                 # Database connection and Drizzle setup
├── lib/                         # Utility functions and configurations
│   ├── auth.ts                  # Better Auth server configuration
│   ├── auth-client.ts           # Better Auth client configuration
│   └── utils.ts                 # Utility functions
├── hooks/                        # Custom React hooks
├── drizzle/                     # Database migrations
├── public/                      # Static assets
├── docker-compose.yml           # Local database setup
├── drizzle.config.ts            # Drizzle ORM configuration
├── next.config.ts               # Next.js configuration
├── components.json              # shadcn/ui configuration
└── package.json                 # Dependencies and scripts
```

## 🎯 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint to check code quality |
| `npm run localdb:up` | Start local PostgreSQL database (Docker) |
| `npm run localdb:down` | Stop local PostgreSQL database |
| `npm run db:generate` | Generate database migrations |
| `npm run db:push` | Push schema changes to database |
| `npm run db:studio` | Open Drizzle Studio (database GUI) |

## 🔐 Authentication

This starter uses [Better Auth](https://www.better-auth.com/) for authentication. It provides:

- **Email/Password** authentication out of the box
- **Google OAuth** integration (configured but requires setup)
- **Session management** with secure cookies
- **Protected routes** using the `(protected)` route group

### Setting up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (development)
   - `https://yourdomain.com/api/auth/callback/google` (production)
6. Copy the Client ID and Client Secret to your `.env` file

### Authentication Pages

The authentication UI is handled by `@daveyplate/better-auth-ui` and is available at:
- `/auth/sign-in` - Sign in page
- `/auth/sign-up` - Sign up page
- `/auth/forgot-password` - Password reset
- `/account/*` - Account management pages

## 🎨 UI Components

This project uses [shadcn/ui](https://ui.shadcn.com/) components built on Radix UI and Tailwind CSS. The component library includes:

- Forms (Input, Textarea, Select, Checkbox, Radio)
- Navigation (Sidebar, Breadcrumbs, Navigation Menu)
- Overlays (Dialog, Sheet, Popover, Tooltip)
- Data Display (Table, Card, Badge, Avatar)
- Feedback (Alert, Toast, Progress, Skeleton)
- And many more...

All components are located in `components/ui/` and can be customized to match your design system.

## 🌙 Dark Mode

Dark mode is supported out of the box using `next-themes`. The theme automatically detects system preferences and allows users to toggle between light and dark modes.

## 🔧 Configuration

### TypeScript Path Aliases

The project uses path aliases for cleaner imports:
- `@/components` → `./components`
- `@/lib` → `./lib`
- `@/hooks` → `./hooks`
- `@/db` → `./db`

### Tailwind CSS

Tailwind CSS v4 is configured with CSS variables for theming. The configuration is in `app/globals.css` and uses the `radix-mira` style from shadcn/ui.

## 📝 Development Guidelines

1. **Type Safety**: This project uses TypeScript. Always type your components and functions.
2. **Component Organization**: Place reusable components in `components/ui/`, app-specific components in `components/`.
3. **Server vs Client**: Use Server Components by default. Add `"use client"` only when necessary (interactivity, hooks, etc.).
4. **Database**: Use Drizzle ORM for all database operations. Schema changes should be made in `db/auth-schema.ts` and pushed using `npm run db:push`.
5. **Styling**: Use Tailwind CSS utility classes. Custom styles should be added to `app/globals.css`.

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- **Netlify**
- **Railway**
- **Render**
- **AWS Amplify**
- **Self-hosted** with Node.js

Make sure to:
- Set all required environment variables
- Use a production PostgreSQL database
- Run `npm run build` before deployment
- Set `NODE_ENV=production`

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Better Auth Documentation](https://www.better-auth.com/docs)
- [Drizzle ORM Documentation](https://orm.drizzle.team/docs/overview)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Happy coding! 🎉**
