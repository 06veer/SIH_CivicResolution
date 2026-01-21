# 🏛️ CivicIssues - Smart Civic Complaint Resolution Platform

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native"/>
  <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo"/>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker"/>
</p>

<p align="center">
  <b>Empowering communities through technology - Your voice matters!</b>
</p>

---

## 📱 Overview

**CivicIssues** is a comprehensive civic complaint resolution platform that bridges the gap between citizens and local authorities. Our mission is to make it easier than ever to report issues and create positive change in your community.

### ✨ Key Features

- 📸 **Photo Evidence** - Capture and submit photos with automatic timestamps
- 📍 **GPS Location** - Precise location tracking for accurate issue reporting
- 🔔 **Real-time Notifications** - Stay updated on complaint status changes
- 👥 **Community Verification** - Neighbors can upvote to prioritize issues
- 🗺️ **Admin Map Integration** - Interactive maps showing complaint density
- 🏆 **Gamification** - Earn badges for successful resolutions
- 📊 **Analytics Dashboard** - Track your community impact

---

## 🚀 How It Works

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  1. REPORT      │ ──► │  2. VERIFY      │ ──► │  3. IN PROGRESS │ ──► │  4. RESOLVED    │
│  Submit issue   │     │  Community/     │     │  Work begins    │     │  Issue fixed +  │
│  with photo     │     │  Ground worker  │     │  on the issue   │     │  Badge awarded  │
└─────────────────┘     └─────────────────┘     └─────────────────┘     └─────────────────┘
```

1. **Report & Submit** - Take a photo, describe the issue, and submit with GPS location
2. **Community Verification** - Neighbors upvote or ground workers verify within 48 hours
3. **Under Process** - Complaint routed to appropriate department and work begins
4. **Resolution & Rewards** - Issue resolved, you get notified and earn badges!

---

## 🛠️ Tech Stack

### Mobile App (React Native)
- **Framework**: React Native with Expo
- **UI Library**: React Native Paper + Custom Components
- **Styling**: Linear Gradients, Glass Morphism Effects
- **Navigation**: React Navigation v6
- **State Management**: React Context API
- **Icons**: Ionicons

### Backend (Node.js)
- **Runtime**: Node.js with Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Cloudinary
- **Security**: Helmet, CORS, Rate Limiting

### Admin Panel (React)
- **Framework**: React with TypeScript
- **UI Library**: Material-UI v7
- **Build Tool**: Vite
- **Maps**: Integrated map view for complaint visualization

### DevOps
- **Containerization**: Docker & Docker Compose
- **Version Control**: Git & GitHub

---

## 📁 Project Structure

```
civic2/
├── mobile/                 # React Native Mobile App
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── screens/        # App screens
│   │   ├── navigation/     # Navigation configuration
│   │   ├── services/       # API services
│   │   ├── theme/          # Theme configuration
│   │   └── utils/          # Utility functions
│   └── App.js
│
├── backend/                # Node.js Backend API
│   ├── models/             # Sequelize models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   └── server.js
│
├── web/                    # React Admin Dashboard
│   ├── src/
│   │   ├── components/     # UI components
│   │   └── pages/          # Admin pages
│   └── index.html
│
└── docker-compose.yml      # Docker configuration
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn
- PostgreSQL
- Expo CLI
- Docker (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/06veer/SIH_CivicResolution.git
   cd SIH_CivicResolution
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env  # Configure your environment variables
   npm run dev
   ```

3. **Mobile App Setup**
   ```bash
   cd mobile
   npm install
   npx expo start
   ```

4. **Admin Panel Setup**
   ```bash
   cd web
   npm install
   npm run dev
   ```

### Environment Variables

Create a `.env` file in the backend directory:

```env
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/civic_db
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## 📱 App Screenshots

| Home Screen | Report Issue | My Complaints | Profile |
|-------------|--------------|---------------|---------|
| Modern dashboard with quick actions | Easy photo capture & GPS | Track all your reports | Your community impact |

---

## 🔐 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Register new user |
| POST | `/api/users/login` | User login |
| GET | `/api/users/profile` | Get user profile |
| PUT | `/api/users/profile` | Update profile |

### Complaints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/complaints` | Create complaint |
| GET | `/api/complaints/my-complaints` | Get user's complaints |
| GET | `/api/complaints/:id` | Get complaint details |
| PUT | `/api/complaints/:id/status` | Update status (Admin) |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/login` | Admin login |
| GET | `/api/admin/dashboard` | Dashboard stats |
| GET | `/api/admin/complaints` | All complaints |

---

## 🎯 Future Roadmap

- [ ] 🤖 **AI Photo Verification** - ML model to detect false reports
- [ ] 🗺️ **Public Community Maps** - Interactive issue maps for citizens
- [ ] 💬 **Neighbor Connect Forums** - Community discussion boards
- [ ] 🏆 **Advanced Gamification** - Leaderboards and challenges
- [ ] 🌐 **Multi-language Support** - Regional language options
- [ ] 🚨 **Emergency Integration** - Direct connection to emergency services
- [ ] 📊 **Advanced Analytics** - Detailed insights and trends

---

## ⚖️ Legal Compliance

> **Important**: Users found uploading false or misleading information will be held accountable under relevant laws for wasting government resources. We encourage honest, accurate reporting to ensure resources are directed where they're truly needed.

---

## 👥 Team VisionX

Built with ❤️ for better communities

**© 2025 VisionX**

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <b>"Transforming communities through technology, one voice at a time."</b>
  <br/>
  <i>Because every report matters, every citizen counts, and every solution builds a better tomorrow.</i>
</p>
