# FinanceTracker

A comprehensive personal finance tracking application built with Next.js 15, Supabase, and TypeScript. This application covers all modern web development concepts including authentication, database management, file uploads, and beautiful UI design.

## Features

### 🎨 UI & Components
- **Modern Design**: Beautiful, responsive UI with dark/light mode support
- **Component Library**: Reusable UI components built with Radix UI and Tailwind CSS
- **Form Handling**: Advanced form validation with React Hook Form and Zod
- **Loading States**: Skeleton loaders and loading spinners for better UX

### 🔐 Authentication & Authorization
- **Magic Link Authentication**: Passwordless login with Supabase Auth
- **Row Level Security**: Database-level security with RLS policies
- **Protected Routes**: Middleware-based route protection
- **User Management**: Profile management and settings

### 💰 Financial Features
- **Transaction Management**: Add, edit, delete income and expenses
- **Financial Trends**: Monthly trend analysis with percentage calculations
- **Transaction Summary**: Income, expenses, and balance overview
- **Category Management**: Organized transaction categorization

### 📊 Data Management
- **Real-time Updates**: Server actions with automatic revalidation
- **Pagination**: Efficient data loading with pagination
- **Filtering**: Filter transactions by type, category, and date range
- **Search**: Find transactions quickly

### 📁 File Management
- **Avatar Upload**: Profile picture management with Supabase Storage
- **File Security**: Secure file uploads with RLS policies
- **Image Optimization**: Automatic image processing and optimization

### 🛠️ Technical Features
- **TypeScript**: Full type safety throughout the application
- **Server Actions**: Modern Next.js server actions for data mutations
- **Database Functions**: Custom PostgreSQL functions for complex queries
- **Error Handling**: Comprehensive error boundaries and validation
- **Performance**: Optimized with Suspense and streaming

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd sanddep1
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Copy the SQL schema from `supabase-schema.sql` and run it in your Supabase SQL editor

### 4. Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The application uses the following main tables:

### Users Table
- Extends Supabase auth.users
- Stores user profile information
- Includes avatar URL and metadata

### Transactions Table
- Stores all financial transactions
- Includes amount, description, category, type, and date
- Linked to users with foreign key relationship

### Key Features of the Schema:
- **Row Level Security**: All tables have RLS enabled
- **Triggers**: Automatic timestamp updates
- **Functions**: Custom PostgreSQL functions for trends and pagination
- **Indexes**: Optimized for common queries

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication routes
│   ├── transactions/      # Transaction management
│   ├── settings/          # User settings
│   └── login/             # Login page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── header.tsx        # Navigation header
│   ├── transaction-*.tsx # Transaction-related components
│   └── theme-*.tsx       # Theme management
├── lib/                  # Utility functions and configurations
│   ├── actions/          # Server actions
│   ├── supabase/         # Supabase client configurations
│   ├── types.ts          # TypeScript type definitions
│   ├── utils.ts          # Utility functions
│   └── validations.ts    # Zod schemas
└── middleware.ts         # Next.js middleware for auth
```

## Key Concepts Covered

### 1. Modern React Patterns
- Server Components vs Client Components
- Suspense for loading states
- Error boundaries
- Custom hooks

### 2. Next.js 15 Features
- App Router
- Server Actions
- Middleware
- Route handlers

### 3. Database Design
- PostgreSQL with Supabase
- Row Level Security
- Custom functions
- Triggers and indexes

### 4. Authentication & Security
- Magic link authentication
- JWT token management
- Route protection
- Data isolation

### 5. Form Handling
- React Hook Form
- Zod validation
- Server-side validation
- Error handling

### 6. File Management
- Supabase Storage
- Image uploads
- Security policies
- File optimization

### 7. UI/UX Design
- Responsive design
- Dark/light themes
- Loading states
- Error states
- Accessibility

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

If you have any questions or need help setting up the project, please open an issue on GitHub.

---

Built with ❤️ using Next.js, Supabase, and modern web technologies.