# AdRemix - AI-Powered Social Media Ad Generator

> **Spin up ad variations and auto-post them to your test social accounts in minutes.**

AdRemix is a comprehensive web application that leverages AI to generate platform-optimized ad creatives for TikTok and Instagram, with automated posting capabilities and performance tracking.

## 🚀 Features

### ✅ **Implemented Core Features**

- **🤖 AI-Powered Creative Generation**: Upload a product image and generate 3-5 distinct ad variations using OpenAI/OpenRouter
- **📱 Platform-Specific Optimization**: Tailored creatives for TikTok (vertical video format) and Instagram (multiple formats)
- **🔗 Automated Test Deployment**: Post generated creatives to connected social media test accounts
- **📊 Performance Tracking**: Monitor impressions, engagement, and other key metrics
- **💳 Micro-transaction Payments**: Pay-per-ad-spin model with Web3 wallet integration
- **🎨 Responsive UI/UX**: Modern design with Tailwind CSS and shadcn/ui components

### 🆕 **Enhanced Features Added**

- **🏗️ Complete Backend API**: RESTful API with SQLite database
- **🔐 User Authentication**: JWT-based auth with wallet integration
- **📈 Advanced Analytics**: Campaign dashboard with exportable reports
- **🔄 Real Social Media Integration**: OAuth flows for Instagram and TikTok
- **📁 File Management**: Secure image/video upload and processing
- **⚡ Production Ready**: Error handling, rate limiting, and security middleware

## 🏗️ Architecture

### Frontend (React + Vite)
```
src/
├── components/          # Reusable UI components
│   ├── PageHeader.jsx
│   ├── ImageUpload.jsx
│   ├── PlatformSelector.jsx
│   ├── CreativePreviewCard.jsx
│   ├── AccountLinker.jsx
│   ├── AdsSpinner.jsx
│   ├── PerformanceTracker.jsx
│   └── CampaignDashboard.jsx
├── hooks/              # Custom React hooks
│   ├── useOpenAI.js
│   ├── usePaymentContext.js
│   ├── useSocialMedia.js
│   └── useAnalytics.js
├── api/                # API client and endpoints
│   ├── client.js
│   └── endpoints.js
└── App.jsx             # Main application component
```

### Backend (Node.js + Express)
```
server/
├── routes/             # API route handlers
├── middleware/         # Authentication & error handling
├── database/           # SQLite database setup
├── services/           # Business logic services
└── index.js           # Server entry point
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- OpenAI/OpenRouter API key
- Stripe account (for payments)
- Instagram/TikTok developer accounts (for social posting)

### 1. Clone the Repository
```bash
git clone https://github.com/vistara-apps/this-is-a-0293.git
cd this-is-a-0293
```

### 2. Install Frontend Dependencies
```bash
npm install
```

### 3. Install Backend Dependencies
```bash
cd server
npm install
cd ..
```

### 4. Environment Configuration

#### Frontend (.env)
```bash
cp .env.example .env
```
Configure your environment variables:
```env
VITE_API_BASE_URL=http://localhost:3001/api
VITE_OPENAI_API_KEY=your_openai_api_key_here
VITE_OPENROUTER_API_KEY=your_openrouter_api_key_here
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
```

#### Backend (server/.env)
```bash
cd server
cp .env.example .env
```
Configure your server environment:
```env
NODE_ENV=development
PORT=3001
JWT_SECRET=your-super-secret-jwt-key
OPENAI_API_KEY=your_openai_api_key_here
STRIPE_SECRET_KEY=your_stripe_secret_key_here
INSTAGRAM_CLIENT_ID=your_instagram_client_id
INSTAGRAM_CLIENT_SECRET=your_instagram_client_secret
TIKTOK_CLIENT_KEY=your_tiktok_client_key
TIKTOK_CLIENT_SECRET=your_tiktok_client_secret
```

### 5. Initialize Database
```bash
cd server
npm run migrate
npm run seed  # Optional: Add sample data
```

## 🚀 Running the Application

### Development Mode

#### Start Backend Server
```bash
cd server
npm run dev
```
Server runs on: http://localhost:3001

#### Start Frontend Development Server
```bash
npm run dev
```
Frontend runs on: http://localhost:5173

### Production Mode

#### Build Frontend
```bash
npm run build
```

#### Start Production Server
```bash
cd server
npm start
```

## 📊 Database Schema

### Core Entities

#### Users
- `id` (Primary Key)
- `email` (Unique)
- `wallet_address` (Unique)
- `created_at`, `updated_at`

#### AdSets
- `id` (Primary Key)
- `user_id` (Foreign Key)
- `name`
- `original_image_url`
- `platform_targets` (JSON)
- `status`

#### AdCreatives
- `id` (Primary Key)
- `ad_set_id` (Foreign Key)
- `platform`
- `creative_type`
- `creative_url`
- `ad_copy`
- `platform_features` (JSON)
- `post_status`

#### PerformanceMetrics
- `id` (Primary Key)
- `ad_creative_id` (Foreign Key)
- `platform`
- `impressions`, `likes`, `comments`, `shares`
- `engagement_rate`
- `recorded_at`

## 🔌 API Endpoints

### Authentication
- `POST /api/users` - Create/authenticate user
- `GET /api/users/:id` - Get user profile

### Ad Management
- `POST /api/ad-sets` - Create new ad set
- `GET /api/users/:id/ad-sets` - Get user's ad sets
- `POST /api/ad-creatives/generate` - Generate AI creatives
- `POST /api/ad-creatives/:id/post` - Post to social media

### Social Media
- `GET /api/social/instagram/auth-url` - Get Instagram OAuth URL
- `POST /api/social/instagram/callback` - Handle OAuth callback
- `POST /api/social/instagram/post` - Post to Instagram
- `GET /api/social/instagram/insights/:id` - Get post insights

### Analytics
- `GET /api/users/:id/analytics/dashboard` - Dashboard data
- `GET /api/ad-sets/:id/analytics` - Campaign performance
- `GET /api/users/:id/analytics/export` - Export analytics

### Payments
- `POST /api/payments/create-session` - Create payment session
- `POST /api/payments/verify` - Verify payment

## 🎨 Design System

### Colors
- **Primary**: `hsl(220, 89%, 58%)` - Main brand color
- **Accent**: `hsl(280, 90%, 65%)` - Highlight color
- **Surface**: `hsl(0, 0%, 100%)` - Card backgrounds
- **Text**: `hsl(220, 28%, 21%)` - Primary text
- **Muted**: `hsl(220, 15%, 65%)` - Secondary text

### Typography
- **Display**: `text-5xl font-extrabold`
- **Headline**: `text-3xl font-bold`
- **Subheadline**: `text-xl font-semibold`
- **Body**: `text-base leading-7`
- **Caption**: `text-sm text-muted-foreground`

### Components
- **PageHeader**: App header with branding and navigation
- **ImageUpload**: Drag-and-drop file upload with preview
- **PlatformSelector**: Multi-select for social platforms
- **CreativePreviewCard**: Display generated ad creatives
- **AccountLinker**: Social media account connection
- **PerformanceTracker**: Analytics and metrics display

## 🔐 Security Features

- **JWT Authentication**: Secure user sessions
- **Rate Limiting**: Prevent API abuse
- **Input Validation**: Sanitize all user inputs
- **CORS Protection**: Restrict cross-origin requests
- **Helmet.js**: Security headers
- **File Upload Validation**: Secure file handling
- **Environment Variables**: Sensitive data protection

## 📈 Performance Optimizations

- **Database Indexing**: Optimized queries
- **Image Compression**: Sharp.js for image processing
- **Caching**: Analytics data caching
- **Lazy Loading**: Component-based code splitting
- **Compression**: Gzip compression for responses

## 🧪 Testing

### Run Tests
```bash
# Frontend tests
npm test

# Backend tests
cd server
npm test
```

### Test Coverage
- Unit tests for hooks and utilities
- Integration tests for API endpoints
- E2E tests for critical user flows

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder
```

### Backend Deployment (Railway/Heroku)
```bash
cd server
# Set environment variables
# Deploy with your preferred platform
```

### Environment Variables for Production
- Set all required API keys
- Configure database connection
- Update CORS origins
- Set secure JWT secret

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenAI** for AI-powered creative generation
- **Stripe** for payment processing
- **RainbowKit** for Web3 wallet integration
- **Tailwind CSS** for styling
- **Vite** for fast development experience

## 📞 Support

For support, email support@adremix.com or join our Discord community.

---

**Built with ❤️ by the AdRemix Team**
