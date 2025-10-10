# MooveIt - Errand & Delivery Platform

🚀 **MooveIt** is a stress-free errands and delivery platform that helps users get everyday tasks done easily. Clients can post errands like "Pick up medicine from MedPlus Ikeja and deliver to Maryland," and verified Movers complete the task for a fee.

## 🧠 Architecture Overview

- **Backend**: Node.js (Express)
- **Database**: MySQL with Sequelize ORM
- **Authentication**: JWT (server-side, auto-refresh, HTTP-only cookies)
- **Real-Time**: Socket.io (for chat + live tracking)
- **Payments**: Paystack (escrow + wallet)
- **Email Service**: Nodemailer
- **Maps**: Google Maps API (autocomplete + tracking)

## 👥 User Roles

### 1️⃣ Client (Task Poster)

- Registers via email and OTP
- Verifies account before posting tasks
- Can post delivery requests, set price, and select from up to 5 applicants
- Provides Start OTP and Delivery OTP for each task
- Pays via wallet or direct payment

### 2️⃣ Mover

- Registers and completes KYC (BVN, NIN, NEPA bill, passport photo)
- Waits for admin approval before accessing available jobs
- Views and applies for tasks (only one active application at a time)
- Tracks jobs in real-time and confirms delivery using OTP
- Earnings are credited instantly after Client payment confirmation

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MySQL database
- Git

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Tonyfash/Errand_Hackathon_Project
   cd Errand_Hackathon_Project
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**

   ```bash
   cp env.example .env
   # Edit .env file with your actual configuration values
   ```

4. **Database Setup**
   - Create MySQL database
   - Update database credentials in `.env`
   - Run database migrations (when implemented)

5. **Start the server**

   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📁 Project Structure

```
Errand_Hackathon_Project/
├── config/                 # Configuration files
│   ├── database.js        # Database configuration
│   └── index.js           # Main configuration
├── controllers/           # Request handlers
│   ├── authController.js  # Authentication logic
│   ├── taskController.js  # Task management logic
│   └── applicationController.js # Application logic
├── middleware/            # Custom middleware
│   ├── auth.js           # Authentication middleware
│   └── validation.js     # Input validation middleware
├── models/               # Database models
│   ├── User.js          # User model
│   ├── Task.js          # Task model
│   ├── Application.js   # Application model
│   ├── Payment.js       # Payment model
│   ├── Chat.js          # Chat model
│   ├── Wallet.js        # Wallet model
│   ├── KYC.js           # KYC model
│   └── index.js         # Model associations
├── routes/               # API routes
│   ├── auth.js          # Authentication routes
│   ├── tasks.js         # Task routes
│   ├── applications.js  # Application routes
│   └── index.js         # Route aggregator
├── services/             # Business logic services
│   ├── emailService.js  # Email functionality
│   ├── paymentService.js # Payment processing
│   └── socketService.js # Real-time communication
├── utils/                # Utility functions
│   └── helpers.js       # Helper functions
├── server.js            # Main server file
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## 🔧 Development Workflow

This project is set up with comprehensive TODOs for team collaboration. Each team member can:

1. **Pick a TODO** from any file
2. **Implement the functionality** described in the TODO
3. **Test the implementation**
4. **Commit and push** the changes

### TODO Categories

- **🔐 Authentication**: User registration, login, email verification
- **📋 Task Management**: Creating, updating, and managing tasks
- **💼 Applications**: Applying for tasks, accepting/rejecting applications
- **💰 Payments**: Wallet management, payment processing, withdrawals
- **💬 Real-time Features**: Chat, live tracking, notifications
- **📧 Email Services**: OTP, welcome emails, notifications
- **🛡️ Security**: Input validation, authentication middleware

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run tests with coverage
npm run test:coverage
```

## 📚 API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh-token` - Token refresh

### Task Endpoints

- `POST /api/tasks` - Create new task
- `GET /api/tasks/available` - Get available tasks
- `GET /api/tasks/:id` - Get task details
- `PUT /api/tasks/:id/status` - Update task status
- `POST /api/tasks/:id/verify-otp` - Verify OTP

### Application Endpoints

- `POST /api/applications/:taskId` - Apply for task
- `GET /api/applications/:taskId` - Get task applications
- `PUT /api/applications/:id/accept` - Accept application
- `PUT /api/applications/:id/reject` - Reject application

## 🔒 Security Features

- JWT-based authentication with HTTP-only cookies
- Password hashing with bcrypt
- Input validation and sanitization
- Rate limiting
- CORS protection
- Helmet security headers

## 🚀 Deployment

### Environment Variables

Make sure to set all required environment variables in production:

- Database credentials
- JWT secrets
- Email service credentials
- Paystack API keys
- Google Maps API key

### Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Configure HTTPS
- [ ] Set up database connection pooling
- [ ] Configure rate limiting
- [ ] Set up monitoring and logging
- [ ] Configure backup strategies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Implement your TODO
4. Test your changes
5. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions, please contact the development team.

---

**Happy Coding! 🎉**
