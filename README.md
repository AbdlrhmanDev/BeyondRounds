# BeyondRounds Project Structure

## Overview
BeyondRounds is a Next.js 14 application built with TypeScript, Tailwind CSS, and Supabase, designed as a premium social networking platform for medical professionals.

## Root Directory Structure

\`\`\`
beyondrounds/
├── app/                          # Next.js App Router directory
│   ├── layout.tsx               # Root layout with fonts and theme provider
│   ├── page.tsx                 # Homepage with hero, features, and CTA
│   ├── globals.css              # Global styles with Tailwind CSS v4 and design tokens
│   ├── loading.tsx              # Global loading component
│   ├── error.tsx                # Global error boundary
│   ├── not-found.tsx            # 404 page
│   │
│   ├── auth/                    # Authentication pages
│   │   ├── login/
│   │   │   └── page.tsx         # Login form with demo mode support
│   │   ├── signup/
│   │   │   └── page.tsx         # Registration form
│   │   ├── forgot-password/
│   │   │   └── page.tsx         # Password reset form
│   │   └── callback/
│   │       └── route.ts         # Supabase auth callback handler
│   │
│   ├── onboarding/              # Multi-step onboarding flow
│   │   └── page.tsx             # Main onboarding wizard
│   │
│   ├── dashboard/               # User dashboard
│   │   └── page.tsx             # Main dashboard with groups and matches
│   │
│   ├── chat/                    # Real-time messaging
│   │   └── [groupId]/
│   │       └── page.tsx         # Group chat interface
│   │
│   ├── admin/                   # Admin panel
│   │   ├── page.tsx             # Admin dashboard with tabs
│   │   └── loading.tsx          # Admin loading state
│   │
│   ├── settings/                # User settings
│   │   └── page.tsx             # Profile and preferences
│   │
│   ├── verify/                  # Medical license verification
│   │   └── page.tsx             # Document upload and verification
│   │
│   ├── legal/                   # Legal pages
│   │   ├── privacy/
│   │   │   └── page.tsx         # Privacy policy
│   │   └── terms/
│   │       └── page.tsx         # Terms of service
│   │
│   ├── contact/                 # Contact page
│   │   └── page.tsx             # Contact form and information
│   │
│   ├── help/                    # Help center
│   │   ├── page.tsx             # FAQ and support
│   │   └── loading.tsx          # Help loading state
│   │
│   ├── pricing/                 # Pricing page
│   │   └── page.tsx             # Subscription plans
│   │
│   ├── how-it-works/            # How it works page
│   │   └── page.tsx             # Process explanation
│   │
│   ├── about/                   # About page
│   │   └── page.tsx             # Company information
│   │
│   └── api/                     # API routes
│       ├── auth/
│       │   ├── login/
│       │   │   └── route.ts     # Login endpoint
│       │   └── logout/
│       │       └── route.ts     # Logout endpoint
│       ├── users/
│       │   └── profile/
│       │       └── route.ts     # Profile management
│       ├── verification/
│       │   └── upload/
│       │       └── route.ts     # Document upload
│       ├── groups/
│       │   └── route.ts         # Group management
│       ├── messages/
│       │   └── route.ts         # Message handling
│       ├── reports/
│       │   └── route.ts         # User reporting
│       ├── onboarding/
│       │   └── route.ts         # Onboarding data
│       └── admin/
│           ├── verifications/
│           │   ├── route.ts     # Admin verification management
│           │   └── [id]/
│           │       └── route.ts # Individual verification actions
│
├── components/                   # Reusable React components
│   ├── navigation.tsx           # Main navigation header
│   ├── footer.tsx               # Site footer
│   ├── mode-toggle.tsx          # Dark/light theme toggle
│   ├── auth-guard.tsx           # Authentication protection wrapper
│   ├── theme-provider.tsx       # Theme context provider
│   │
│   ├── onboarding/              # Onboarding step components
│   │   ├── city-specialty-step.tsx
│   │   ├── interests-step.tsx
│   │   ├── fandoms-step.tsx
│   │   ├── social-preference-step.tsx
│   │   ├── availability-step.tsx
│   │   └── matching-preference-step.tsx
│   │
│   └── ui/                      # shadcn/ui components
│       ├── accordion.tsx
│       ├── alert.tsx
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── dropdown-menu.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── progress.tsx
│       ├── radio-group.tsx
│       ├── select.tsx
│       ├── switch.tsx
│       ├── table.tsx
│       ├── tabs.tsx
│       ├── textarea.tsx
│       └── toaster.tsx
│
├── hooks/                       # Custom React hooks
│   ├── use-profile.ts           # User profile management
│   ├── use-mobile.tsx           # Mobile detection
│   └── use-toast.ts             # Toast notifications
│
├── lib/                         # Utility libraries
│   ├── utils.ts                 # Common utilities (cn function, etc.)
│   ├── mock-data.ts             # Mock data for development/demo
│   ├── supabase-browser.ts      # Supabase client for browser
│   └── supabase/                # Supabase configuration
│       ├── client.ts            # Browser client
│       ├── server.ts            # Server client
│       └── middleware.ts        # Auth middleware helper
│
├── public/                      # Static assets
│   ├── doctor-woman.png         # Hero image assets
│   ├── doctor-man.png
│   └── doctor-woman-2.jpg
│
├── scripts/                     # Database scripts
│   ├── 001_create_profiles.sql  # User profiles table
│   ├── 002_create_groups.sql    # Groups table
│   ├── 003_create_group_members.sql # Group membership
│   ├── 004_create_messages.sql  # Chat messages
│   ├── 005_create_reports.sql   # User reports
│   ├── 006_create_triggers.sql  # Database triggers
│   └── 007_fix_profiles_policies.sql # RLS policy fixes
│
├── middleware.ts                # Next.js middleware for auth
├── next.config.mjs              # Next.js configuration
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
└── PROJECT_STRUCTURE.md         # This documentation file
\`\`\`

## Key Technologies

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with custom design system
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **UI Components**: shadcn/ui
- **Fonts**: Work Sans (headings), Open Sans (body text)
- **Icons**: Lucide React

## Design System

- **Color Palette**: Green-based medical theme with emerald primary colors
- **Layout**: 80% width centered container with responsive design
- **Typography**: Work Sans Bold for headings, Open Sans Regular for body
- **Components**: Consistent shadcn/ui components with custom medical styling

## Features

- **Authentication**: Email/password and Google OAuth with demo mode
- **Onboarding**: 6-step wizard for profile completion
- **Matching**: Algorithm-based doctor grouping
- **Chat**: Real-time messaging with Supabase Realtime
- **Admin Panel**: User management and verification system
- **Responsive**: Mobile-first design with dark/light theme support

## Development Workflow

1. **Demo Mode**: Uses mock data for development and testing
2. **Database**: SQL scripts for schema management
3. **API**: RESTful endpoints with proper error handling
4. **Styling**: Utility-first CSS with custom design tokens
5. **Type Safety**: Full TypeScript coverage
#   s  
 