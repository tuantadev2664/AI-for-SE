<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://user-images.githubusercontent.com/9113740/201498864-2a900c64-d88f-4ed4-b5cf-770bcb57e1f5.png">
  <source media="(prefers-color-scheme: light)" srcset="https://user-images.githubusercontent.com/9113740/201498152-b171abb8-9225-487a-821c-6ff49ee48579.png">
</picture>

<div align="center"><strong>Next.js Admin Dashboard Starter Template With Shadcn-ui</strong></div>
<div align="center">Built with the Next.js 15 App Router</div>
<br />
<div align="center">
<a href="https://dub.sh/shadcn-dashboard">View Demo</a>
<span>
</div>

## Overview

This is a starter template using the following stack:

- Framework - [Next.js 15](https://nextjs.org/13)
- Language - [TypeScript](https://www.typescriptlang.org)
- Auth - [Clerk](https://go.clerk.com/ILdYhn7)
- Error tracking - [<picture><img alt="Sentry" src="public/assets/sentry.svg">
        </picture>](https://sentry.io/for/nextjs/?utm_source=github&utm_medium=paid-community&utm_campaign=general-fy26q2-nextjs&utm_content=github-banner-project-tryfree)
- Styling - [Tailwind CSS v4](https://tailwindcss.com)
- Components - [Shadcn-ui](https://ui.shadcn.com)
- Schema Validations - [Zod](https://zod.dev)
- State Management - [Zustand](https://zustand-demo.pmnd.rs)
- Search params state manager - [Nuqs](https://nuqs.47ng.com/)
- Tables - [Tanstack Data Tables](https://ui.shadcn.com/docs/components/data-table) • [Dice table](https://www.diceui.com/docs/components/data-table)
- Forms - [React Hook Form](https://ui.shadcn.com/docs/components/form)
- Command+k interface - [kbar](https://kbar.vercel.app/)
- Linting - [ESLint](https://eslint.org)
- Pre-commit Hooks - [Husky](https://typicode.github.io/husky/)
- Formatting - [Prettier](https://prettier.io)

_If you are looking for a Tanstack start dashboard template, here is the [repo](https://git.new/tanstack-start-dashboard)._

## Pages

| Pages                                                                                 | Specifications                                                                                                                                                                                                                                                          |
| :------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Signup / Signin](https://go.clerk.com/ILdYhn7)      | Authentication with **Clerk** provides secure authentication and user management with multiple sign-in options including passwordless authentication, social logins, and enterprise SSO - all designed to enhance security while delivering a seamless user experience. |
| [Dashboard (Overview)](https://shadcn-dashboard.kiranism.dev/dashboard)    | Cards with Recharts graphs for analytics. Parallel routes in the overview sections feature independent loading, error handling, and isolated component rendering. |
| [Product](https://shadcn-dashboard.kiranism.dev/dashboard/product)         | Tanstack tables with server side searching, filter, pagination by Nuqs which is a Type-safe search params state manager in nextjs                                                                                                                                       |
| [Product/new](https://shadcn-dashboard.kiranism.dev/dashboard/product/new) | A Product Form with shadcn form (react-hook-form + zod).                                                                                                                                                                                                                |
| [Profile](https://shadcn-dashboard.kiranism.dev/dashboard/profile)         | Clerk's full-featured account management UI that allows users to manage their profile and security settings                                                                                                                                                             |
| [Kanban Board](https://shadcn-dashboard.kiranism.dev/dashboard/kanban)     | A Drag n Drop task management board with dnd-kit and zustand to persist state locally.                                                                                                                                                                                  |
| [Not Found](https://shadcn-dashboard.kiranism.dev/dashboard/notfound)      | Not Found Page Added in the root level                                                                                                                                                                                                                                  |
| [Global Error](https://sentry.io/for/nextjs/?utm_source=github&utm_medium=paid-community&utm_campaign=general-fy26q2-nextjs&utm_content=github-banner-project-tryfree)           | A centralized error page that captures and displays errors across the application. Integrated with **Sentry** to log errors, provide detailed reports, and enable replay functionality for better debugging. |

## Feature based organization

```plaintext
src/
├── app/ # Next.js App Router directory
│ ├── (auth)/ # Auth route group
│ │ ├── (signin)/
│ ├── (dashboard)/ # Dashboard route group
│ │ ├── layout.tsx
│ │ ├── loading.tsx
│ │ └── page.tsx
│ └── api/ # API routes
│
├── components/ # Shared components
│ ├── ui/ # UI components (buttons, inputs, etc.)
│ └── layout/ # Layout components (header, sidebar, etc.)
│
├── features/ # Feature-based modules
│ ├── feature/
│ │ ├── components/ # Feature-specific components
│ │ ├── actions/ # Server actions
│ │ ├── schemas/ # Form validation schemas
│ │ └── utils/ # Feature-specific utilities
│ │
├── lib/ # Core utilities and configurations
│ ├── auth/ # Auth configuration
│ ├── db/ # Database utilities
│ └── utils/ # Shared utilities
│
├── hooks/ # Custom hooks
│ └── use-debounce.ts
│
├── stores/ # Zustand stores
│ └── dashboard-store.ts
│
└── types/ # TypeScript types
└── index.ts
```

## Getting Started

> [!NOTE]  
> We are using **Next 15** with **React 19**, follow these steps:

Clone the repo:

```
git clone https://github.com/Kiranism/next-shadcn-dashboard-starter.git
```

- `pnpm install` ( we have legacy-peer-deps=true added in the .npmrc)
- Create a `.env.local` file by copying the example environment file:
  `cp env.example.txt .env.local`
- Add the required environment variables to the `.env.local` file.
- `pnpm run dev`

##### Environment Configuration Setup

To configure the environment for this project, refer to the `env.example.txt` file. This file contains the necessary environment variables required for authentication and error tracking.

You should now be able to access the application at http://localhost:3000.

> [!WARNING]
> After cloning or forking the repository, be cautious when pulling or syncing with the latest changes, as this may result in breaking conflicts.

Cheers! 🥂

**Install Supabase CLI:**
```bash
# macOS (Homebrew)
brew install supabase/tap/supabase

# Windows (Scoop)
scoop bucket add supabase https://github.com/supabase/scoop-bucket.git
scoop install supabase

# NPM (Cross-platform)
npm install -g supabase
```

### Step-by-Step Local Setup

#### 1. **Clone and Install**
```bash
# Clone the repository


# Install dependencies
pnpm install
```

#### 2. **Start Local Supabase**
```bash
# Start all Supabase services locally
supabase start

# 🎯 IMPORTANT: Copy the output credentials!
# You'll see something like:
# ========================================
# API URL: http://127.0.0.1:54321
# anon key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
# service_role key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
# ========================================
```

#### 3. **Configure Environment Variables**
```bash
# Create local environment file
cp .env .env.local

# Edit .env.local with the credentials from step 2:
# NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
# NEXT_PUBLIC_SUPABASE_ANON_KEY=<paste-anon-key-from-supabase-start>
```

**Example `.env.local`:**
```env
# Local Supabase Instance
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0

# Copy other credentials from .env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_dHJ1c3R5LW95c3Rlci0xLmNsZXJrLmFjY291bnRzLmRldiQ
CLERK_SECRET_KEY=sk_test_334jVVEvcpgjBnjXk2kGdMBGRlHgFd0ipZlzjppKVA
# ... (other environment variables)
```

#### 4. **Initialize Database**
```bash
# Apply all migrations to local database
supabase db reset --local

# This will:
# ✅ Create database schema
# ✅ Set up Row Level Security (RLS) policies  
# ✅ Create admin functions
# ✅ Seed initial data
```

#### 5. **Start Development**
```bash
# Start Next.js development server
pnpm dev

# 🎉 Your app is now running at:
# Frontend: http://localhost:3000
# Supabase Studio: http://localhost:54323
```

### Local Development URLs

Once everything is running, you'll have access to:

| Service | URL | Description |
|---------|-----|-------------|
| **Next.js App** | http://localhost:3000 | Your main application |
| **Supabase Studio** | http://localhost:54323 | Database admin interface |
| **Supabase API** | http://localhost:54321 | API endpoint |
| **Inbucket (Email)** | http://localhost:54324 | Email testing interface |

### 🚀 Quick Test - User Registration & Email
1. **Register a user**: Go to http://localhost:3000 and sign up
2. **Check email**: Open http://localhost:54324 to see confirmation email
3. **Confirm email**: Click the confirmation link in the email
4. **Sign in**: User can now sign in successfully

## 🔧 Local Development Workflow

### Daily Development Commands

```bash
# 1. Start your local environment
supabase start              # Start local database
pnpm dev                   # Start Next.js development server

# 2. Access your development tools
open http://localhost:3000      # Your application
open http://localhost:54323     # Supabase Studio (database admin)

# 3. When done for the day
supabase stop              # Stop local database (saves resources)
```

### Database Development

#### Working with Migrations
```bash
# Create a new migration for schema changes
supabase migration new add_products_table

# Apply migrations to local database  
supabase db reset --local

# Aplly migration latest 
supabase db push --local


# Generate TypeScript types after schema changes
supabase gen types typescript --local > src/types/database.ts
```

#### Database Management
```bash
# Reset database (fresh start with all migrations)
supabase db reset --local

# View database logs
supabase logs db

# Access PostgreSQL directly
supabase db shell
```

#### Data Management
```bash
# Run custom seed scripts
supabase db seed

# Export data from local database
pg_dump postgresql://postgres:postgres@localhost:54322/postgres > backup.sql

# Import data to local database
psql postgresql://postgres:postgres@localhost:54322/postgres < backup.sql
```

### Testing & Debugging

#### Database Testing
- **Supabase Studio**: http://localhost:54323
  - Browse tables and data
  - Test SQL queries
  - Manage RLS policies
  - View real-time logs

#### Email Testing
- **Inbucket**: http://localhost:54324
  - Test email functionality without sending real emails
  - View all outgoing emails in development
  - **Important**: All emails (signup confirmations, password resets) appear here instead of real email
  - Email confirmations are **enabled by default** in local development

**Testing Email Flow:**
```bash
# 1. Register a new user in your app
open http://localhost:3000

# 2. Immediately check Inbucket for confirmation email
open http://localhost:54324

# 3. Click the confirmation link in the email
# 4. User can now sign in successfully
```

#### API Testing
- **Supabase API**: http://localhost:54321
  - Direct API endpoint for testing
  - Use with Postman or curl for API debugging

## 🌐 Working with Remote Database (Optional)

While local development is recommended, you may need to connect to the remote database for:
- Testing production data
- Collaborating with team members
- Deploying schema changes

### Connect to Remote Database

```bash
# 1. Login to Supabase
supabase login

# 2. Link to remote project
supabase link --project-ref suyvrwilgdaezvvqlrtm
# Enter password when prompted

# 3. Pull remote schema
supabase db pull

# 4. Generate types from remote
supabase gen types typescript --linked > src/types/database.ts
```

### Push Local Changes to Remote

```bash
# Push local migrations to remote database
supabase db push --linked

# Reset remote database (⚠️ DANGEROUS - deletes all data)
supabase db reset --linked
```

### Switch Between Local and Remote

**Use Local Database:**
```bash
# Ensure .env.local has local credentials
echo "NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321" > .env.local
echo "NEXT_PUBLIC_SUPABASE_ANON_KEY=<local-anon-key>" >> .env.local
```

**Use Remote Database:**
```bash
# Remove .env.local to use .env (remote) credentials
rm .env.local
# OR edit .env.local to use remote credentials from .env
```

## 📧 Email Configuration & Testing

### Local Email Development
The project is configured for **local email testing** using Inbucket. No real emails are sent during development.

#### Default Configuration
- **Email confirmations**: `enabled = true` (users must confirm email before signing in)
- **Email testing server**: Inbucket at http://localhost:54324
- **All emails** (signup, password reset, etc.) are captured locally

#### Email Flow Testing
1. **User Registration**: 
   ```bash
   # Register at your app
   open http://localhost:3000
   ```

2. **Email Confirmation**:
   ```bash
   # Check Inbucket for confirmation email
   open http://localhost:54324
   # Click confirmation link in email
   ```

3. **User Sign In**:
   - User can now sign in after email confirmation
   - Check auth status in Supabase Studio

#### Email Configuration Files
- **Main config**: `supabase/config.toml` (lines 166-182)
- **Key settings**:
  ```toml
  [auth.email]
  enable_confirmations = true    # Require email confirmation
  enable_signup = true          # Allow email signup
  max_frequency = "1s"          # Email rate limiting
  ```

#### Troubleshooting Email Issues
- **No emails in Inbucket**: Check if `enable_confirmations = true` in config.toml
- **User can't sign in**: Verify email confirmation in Inbucket
- **Email not appearing**: Restart Supabase after config changes:
  ```bash
  supabase stop && supabase start
  ```

### Production Email Setup (Optional)
For production, uncomment and configure SMTP in `supabase/config.toml`:
```toml
[auth.email.smtp]
enabled = true
host = "smtp.gmail.com"
port = 587
user = "your-email@gmail.com" 
pass = "env(EMAIL_PASSWORD)"
```

## 🗄️ Database Schema

The application uses Supabase (PostgreSQL) with the following main tables:

### Core Tables
- **users** - User accounts (customers, admins)
- **products** - Product catalog
- **categories** - Product categories
- **orders** - Customer orders
- **order_items** - Order line items

### E-commerce Tables
- **carts** - Shopping carts
- **cart_items** - Cart contents
- **wishlists** - User wishlists
- **product_variants** - Product variations (size, color)
- **product_images** - Product photos

### Content Management
- **banners** - Homepage banners
- **tags** - Product tags
- **colors** - Color options
- **size_sets** - Size configurations

## 🔐 Authentication & Authorization

### User Roles
- **Customer** - Can browse, purchase, manage own orders
- **Admin** - Can manage products, orders, customers
- **Super Admin** - Full access including user management

### Security Features
- **Row Level Security (RLS)** - Database-level access control
- **JWT Authentication** - Secure token-based auth
- **Role-based Permissions** - Granular access control
- **Password Security** - Encrypted password storage

## 🎨 Design System

### Color Palette
- **Primary**: Black (#000000)
- **Secondary**: Gray shades (50-900)
- **Background**: White (#ffffff)
- **Accent**: Red (for sales, alerts)

### Typography
- **Headings**: Bold, 24px-60px
- **Body**: 14px-20px
- **UI Elements**: 12px-14px, medium weight

### Components
- **Buttons**: 5 variants (default, outline, ghost, etc.)
- **Inputs**: 3 variants (default, rounded, search)
- **Cards**: Rounded corners with hover effects
- **Tables**: Advanced data tables with sorting/filtering

## 📱 Responsive Design

- **Mobile First** - Optimized for mobile devices
- **Breakpoints**:
  - `sm`: 640px (Mobile landscape)
  - `md`: 768px (Tablet)
  - `lg`: 1024px (Desktop)
  - `xl`: 1280px (Large desktop)

## 🚀 Deployment

### Build for Production
```bash
# Build the application
pnpm build

# Start production server
pnpm start
```

### Deployment Platforms
- **Vercel** (Recommended) - Seamless Next.js deployment
- **Netlify** - Alternative with good performance
- **Railway** - Full-stack deployment with database

### Environment Variables
Required for production:
```env
NEXT_PUBLIC_SUPABASE_URL=your-production-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-production-anon-key
```

## 🧪 Development Best Practices

### Local Development Commands Reference

```bash
# 🚀 Daily Development
pnpm dev                           # Start Next.js development
supabase start                     # Start local database
supabase studio                    # Open database admin (localhost:54323)

# 🗄️ Database Development  
supabase migration new <name>      # Create new migration
supabase db reset --local          # Apply all migrations fresh
supabase gen types typescript --local > src/types/database.ts  # Update types
supabase db seed                   # Run seed scripts

# 🔧 Code Quality
pnpm lint                          # Check linting
pnpm lint:fix                      # Auto-fix linting issues  
pnpm type-check                    # TypeScript validation
pnpm build                         # Test production build

# 📧 Email Testing
open http://localhost:54324        # Open Inbucket (email testing)
supabase stop && supabase start   # Restart after config changes

# 🛠️ Database Management
supabase logs db                   # View database logs
supabase db shell                  # Access PostgreSQL shell
supabase stop                      # Stop local services (save resources)
supabase db push --linked        # Push local migrations to remote
supabase db reset --linked       # Reset remote database (careful!)
supabase studio --linked         # Open remote database admin UI
```

### Code Style
- **ESLint** - Code linting and formatting
- **Prettier** - Code formatting (built into ESLint)
- **TypeScript** - Strict type checking
- **Import Organization** - Absolute imports with `@/`

## 📖 Architecture Patterns

### Data Fetching Pattern
```typescript
// Direct Supabase calls with TanStack Query
export function useAdminUsersQuery(filters: AdminUsersFilters) {
  return useQuery({
    queryKey: ['admin-users', filters],
    queryFn: () => adminUsersService.getAdminUsers(filters), // Direct service call
    staleTime: 5 * 60 * 1000 // 5 minutes
  });
}

// Service with direct Supabase calls
export class AdminUsersService {
  async getAdminUsers(filters: AdminUsersFilters) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .in('role', ['admin', 'super_admin']);
    
    if (error) throw error;
    return data;
  }
}

// Zustand for client state
export const useAdminUsersStore = create((set) => ({
  selectedUser: null,
  isDialogOpen: false,
  setSelectedUser: (user) => set({ selectedUser: user }),
  openDialog: () => set({ isDialogOpen: true })
}));
```

### Feature-based Organization
```typescript
// Modern architecture pattern (admin-users example)
features/
├── admin-users/
│   ├── components/     # UI components
│   │   ├── admin-user-listing.tsx
│   │   ├── admin-user-form.tsx
│   │   └── admin-user-tables/
│   ├── hooks/         # TanStack Query hooks
│   │   └── use-admin-users.query.ts
│   ├── services/      # Direct Supabase calls
│   │   └── admin-users.service.ts
│   └── stores/        # Zustand client state
│       └── admin-users.store.ts
```

## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit changes** (`git commit -m 'Add amazing feature'`)
4. **Push to branch** (`git push origin feature/amazing-feature`)
5. **Open Pull Request**

### Development Guidelines
- Follow TypeScript strict mode
- Use ESLint configuration
- Write meaningful commit messages
- Test on multiple devices/browsers
- Follow existing code patterns