# Kalsoom Saeed Portfolio

A modern, full-stack SaaS-style portfolio website with blog management, digital product store, and admin dashboard.

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first styling
- **next-themes** - Dark/Light mode
- **lucide-react** - Icons
- **react-hot-toast** - Notifications
- **axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **PostgreSQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Zod** - Validation
- **Helmet** - Security headers
- **express-rate-limit** - Rate limiting

## Features

- **Landing Page** - Hero, About, Skills, Projects, Blog Preview, Contact
- **Authentication** - JWT-based auth with secure password hashing
- **Admin Dashboard** - Manage blogs, projects, products, and messages
- **Blog System** - Create, edit, delete blog posts with categories
- **Project Showcase** - Display projects with tech stack and links
- **Digital Products** - Product listing with download links
- **Contact Form** - Save messages to database
- **Dark/Light Mode** - Theme switching
- **Responsive Design** - Mobile-first approach

## Project Structure

```
/
├── src/
│   ├── app/                    # Next.js app router
│   │   ├── (pages)/
│   │   ├── dashboard/          # Admin dashboard
│   │   ├── blog/
│   │   ├── projects/
│   │   ├── product/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── login/
│   │   └── register/
│   ├── components/
│   │   ├── ui/                 # Reusable UI components
│   │   ├── sections/           # Landing page sections
│   │   └── providers/          # Context providers
│   ├── context/                # React context
│   ├── hooks/                  # Custom hooks
│   └── lib/                    # Utilities & API
├── backend/
│   ├── src/
│   │   ├── config/             # Database config
│   │   ├── controllers/        # Route controllers
│   │   ├── middleware/         # Auth & error handling
│   │   ├── models/             # Database models
│   │   ├── routes/             # API routes
│   │   └── utils/              # Validation schemas
│   └── database/               # Seed data
├── docker-compose.yml
└── package.json
```

## Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL 16+ (or Docker)
- npm or yarn

### Option 1: Using Docker (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd kai-wealth-lab
```

2. Start with Docker Compose:
```bash
docker-compose up -d
```

This will start:
- PostgreSQL database on port 5432
- Backend API on port 5000

3. Install frontend dependencies:
```bash
npm install
```

4. Start the frontend:
```bash
npm run dev
```

5. Open http://localhost:3000

### Option 2: Manual Setup

1. Clone and install dependencies:
```bash
git clone <repository-url>
cd kai-wealth-lab
npm install
cd backend
npm install
cd ..
```

2. Set up PostgreSQL database:
```bash
# Create database
createdb kai_wealth_lab

# Run schema
psql -d kai_wealth_lab -f backend/src/config/database.sql
```

3. Configure environment variables:

Create `.env.local` in root:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Create `backend/.env`:
```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=kai_wealth_lab
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
ADMIN_SECRET_KEY=your_admin_secret
```

4. Start the backend:
```bash
cd backend
npm run dev
```

5. In a new terminal, start the frontend:
```bash
npm run dev
```

6. Open http://localhost:3000

### Creating the First Admin User

1. Go to http://localhost:3000/register
2. Fill in your details
3. Use the admin secret key (from `backend/.env` ADMIN_SECRET_KEY)
4. Submit to create your admin account

## API Endpoints

### Authentication
- `POST /api/register` - Register new admin
- `POST /api/login` - Login
- `GET /api/me` - Get current user

### Blogs
- `GET /api/blogs` - List all blogs
- `GET /api/blogs/:slug` - Get single blog
- `POST /api/blogs` - Create blog (protected)
- `PUT /api/blogs/:id` - Update blog (protected)
- `DELETE /api/blogs/:id` - Delete blog (protected)

### Projects
- `GET /api/projects` - List all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (protected)
- `PUT /api/projects/:id` - Update project (protected)
- `DELETE /api/projects/:id` - Delete project (protected)

### Products
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (protected)
- `PUT /api/products/:id` - Update product (protected)
- `DELETE /api/products/:id` - Delete product (protected)

### Messages
- `POST /api/contact` - Submit contact form
- `GET /api/messages` - Get all messages (protected)
- `PATCH /api/messages/:id/read` - Mark as read (protected)
- `DELETE /api/messages/:id` - Delete message (protected)

## Deployment

### Frontend (Vercel)
1. Push to GitHub
2. Connect to Vercel
3. Set environment variable: `NEXT_PUBLIC_API_URL`
4. Deploy

### Backend (Railway/Render)
1. Push backend to separate repo or use monorepo
2. Connect to Railway or Render
3. Set environment variables
4. Deploy

### Database (Railway/Supabase)
- Use managed PostgreSQL service
- Run schema SQL on deployment

## Scripts

```bash
# Development (both frontend and backend)
npm run dev:full

# Frontend only
npm run dev

# Backend only
cd backend && npm run dev

# Build
npm run build
cd backend && npm run build

# Database init
cd backend && npm run db:init
```

## License

MIT License - feel free to use this for your own portfolio!

## Author

**Kalsoom Saeed**
- Web Developer
- AI Enthusiast
- Digital Creator
