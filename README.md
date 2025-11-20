# ☁️ AWS Serverless Todo Application

> A production-ready, full-stack serverless task management application built with AWS Lambda, API Gateway, DynamoDB, and React.

![Application Banner](./screenshots/app-screenshot.png)

[![AWS](https://img.shields.io/badge/AWS-Serverless-orange?logo=amazon-aws)](https://aws.amazon.com/)
[![React](https://img.shields.io/badge/React-18.3.1-blue?logo=react)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-green?logo=node.js)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Architecture](#️-architecture)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Screenshots](#-screenshots)
- [AWS Services](#-aws-services)
- [Project Structure](#-project-structure)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Cost Analysis](#-cost-analysis)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

This is a **modern, serverless todo application** demonstrating best practices for building scalable cloud-native applications using AWS services. The project showcases the implementation of a complete CRUD API with a responsive React frontend, leveraging AWS's serverless ecosystem to minimize operational overhead and costs.

**Perfect for:**
- Learning AWS serverless architecture
- Interview preparation and portfolio projects
- Understanding modern full-stack development
- Exploring cloud-native application patterns

---

## ✨ Features

### Backend
- ✅ **RESTful API** with 5 endpoints (Create, Read, List, Update, Delete)
- ✅ **Serverless Architecture** using AWS Lambda (Node.js 20.x)
- ✅ **NoSQL Database** with DynamoDB for scalable data storage
- ✅ **API Gateway** for HTTP request routing
- ✅ **CloudWatch Integration** for logging and monitoring
- ✅ **CORS Enabled** for cross-origin requests
- ✅ **UUID Generation** for unique task identifiers
- ✅ **Timestamp Tracking** (createdAt, updatedAt)

### Frontend
- ✅ **Modern React UI** with Vite for fast development
- ✅ **Tailwind CSS** for beautiful, responsive styling
- ✅ **Real-time Toast Notifications** for user feedback
- ✅ **Inline Status Updates** (no edit mode required)
- ✅ **Task Statistics Dashboard** (Total, Pending, In Progress, Completed)
- ✅ **Centered Modern Layout** with clean, professional design
- ✅ **Loading States** and error handling
- ✅ **Responsive Design** for mobile and desktop

---

## 🏗️ Architecture

### Architecture Diagram
```
User → React Frontend → API Gateway → Lambda Functions → DynamoDB
                              ↓
                         CloudWatch Logs
```

### Request Flow:
```
User → React Frontend → API Gateway → Lambda Function → DynamoDB
                              ↓
                         CloudWatch Logs
```

### Components:
1. **Frontend (React)**: User interface hosted locally or on S3/CloudFront
2. **API Gateway**: REST API endpoint (`/tasks` resource with methods)
3. **Lambda Functions**: 5 independent functions for each operation
4. **DynamoDB**: TodoTasks table with `taskId` as partition key
5. **CloudWatch**: Centralized logging and monitoring
6. **IAM**: Role-based permissions for Lambda execution

---

## 🛠 Tech Stack

### Backend (AWS)
| Service | Purpose | Details |
|---------|---------|---------|
| **AWS Lambda** | Serverless Compute | Node.js 20.x runtime, 128MB memory |
| **API Gateway** | HTTP API Endpoint | REST API with Lambda Proxy Integration |
| **DynamoDB** | NoSQL Database | On-demand capacity, single table design |
| **CloudWatch** | Logging & Monitoring | Automatic log capture, 30-day retention |
| **IAM** | Security & Permissions | Lambda execution role with DynamoDB access |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3.1 | UI framework |
| **Vite** | 5.0.8 | Build tool & dev server |
| **Tailwind CSS** | 3.3.6 | Utility-first CSS framework |
| **Lucide React** | 0.294.0 | Icon library |
| **React Hot Toast** | 2.4.1 | Toast notifications |

---

## 📦 Prerequisites

### For Backend (AWS):
- AWS Account (Free Tier eligible)
- AWS CLI installed (optional)
- Basic understanding of AWS services

### For Frontend:
- Node.js 18+ and npm
- Git
- Code editor (VS Code recommended)

---

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/aws-serverless-todo-app.git
cd aws-serverless-todo-app
```

### 2. Backend Setup (AWS)

#### Step 1: Create DynamoDB Table
```bash
# Table Name: TodoTasks
# Partition Key: taskId (String)
# Capacity: On-demand
```

#### Step 2: Create IAM Role
Create `TodoAppLambdaRole` with policies:
- `AWSLambdaBasicExecutionRole` (for CloudWatch)
- `AmazonDynamoDBFullAccess` (for DynamoDB operations)

#### Step 3: Deploy Lambda Functions
Deploy 5 Lambda functions from the `lambda-functions` folder:
- `createTask.js` → POST /tasks
- `listTasks.js` → GET /tasks
- `getTask.js` → GET /tasks/{taskId}
- `updateTask.js` → PUT /tasks/{taskId}
- `deleteTask.js` → DELETE /tasks/{taskId}

**Lambda Configuration:**
- Runtime: Node.js 20.x
- Memory: 128MB
- Timeout: 30 seconds
- Environment Variable: `TABLE_NAME=TodoTasks`

#### Step 4: Configure API Gateway
1. Create REST API: `TodoAPI`
2. Create resource: `/tasks`
3. Add methods: GET, POST, PUT, DELETE
4. Enable Lambda Proxy Integration
5. Configure CORS
6. Deploy to `dev` stage

### 3. Frontend Setup

```bash
cd frontend
npm install
```

#### Configure Environment Variables
Create `.env` file:
```env
VITE_API_BASE_URL=https://your-api-id.execute-api.your-region.amazonaws.com/dev
```

#### Start Development Server
```bash
npm run dev
```

Visit `http://localhost:5173`

---

## 💻 Usage

### Running the Application

1. **Start the frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

2. **Open browser:** Navigate to `http://localhost:5173`

3. **Interact with the app:**
   - Click "Create New Task" to add tasks
   - Use dropdown to change task status inline
   - Click edit icon to modify title/description
   - Click delete icon to remove tasks
   - View statistics in the dashboard

### API Testing

Test endpoints using cURL or Postman:

```bash
# Create a task
curl -X POST https://your-api-url/dev/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","status":"pending"}'

# Get all tasks
curl https://your-api-url/dev/tasks
```

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API reference.

---

## 📚 API Documentation

Complete API documentation with request/response examples is available in:

**[📖 API_DOCUMENTATION.md](./API_DOCUMENTATION.md)**

Quick Summary:
- `POST /tasks` - Create new task
- `GET /tasks` - List all tasks
- `GET /tasks/{taskId}` - Get single task
- `PUT /tasks/{taskId}` - Update task
- `DELETE /tasks/{taskId}` - Delete task

---

## 📸 Screenshots

### Application Interface
![Application Screenshot](./screenshots/app-screenshot.png)
*Modern, minimalistic UI with task management features*

---

## ☁️ AWS Services

### API Gateway
- **Type:** REST API
- **Endpoint:** Regional
- **Features:** CORS enabled, Lambda Proxy Integration
- **Throttle:** Default AWS limits
- **Stages:** dev, prod

### Lambda Functions

| Function | Memory | Timeout | Concurrency |
|----------|--------|---------|-------------|
| createTask | 128MB | 30s | Default |
| listTasks | 128MB | 30s | Default |
| getTask | 128MB | 30s | Default |
| updateTask | 128MB | 30s | Default |
| deleteTask | 128MB | 30s | Default |

### DynamoDB
- **Table Name:** TodoTasks
- **Primary Key:** taskId (String)
- **Capacity Mode:** On-demand
- **Attributes:** taskId, title, description, status, createdAt, updatedAt

### CloudWatch
- **Log Groups:** Automatic per Lambda function
- **Retention:** 30 days (configurable)
- **Metrics:** Invocations, errors, duration

---

## 📁 Project Structure

```
aws-serverless-todo-app/
├── frontend/                   # React frontend application
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── Header.jsx
│   │   │   ├── StatsCard.jsx
│   │   │   ├── TodoForm.jsx
│   │   │   ├── TodoList.jsx
│   │   │   └── TodoItem.jsx
│   │   ├── services/          # API service layer
│   │   │   └── api.js
│   │   ├── lib/               # Utility functions
│   │   │   └── utils.js
│   │   ├── App.jsx            # Main app component
│   │   ├── main.jsx           # React entry point
│   │   └── index.css          # Global styles
│   ├── public/
│   ├── .env.example           # Environment template
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── lambda-functions/          # AWS Lambda function code
│   ├── createTask.js
│   ├── listTasks.js
│   ├── getTask.js
│   ├── updateTask.js
│   └── deleteTask.js
├── screenshots/               # Application screenshots
│   ├── banner.png
│   ├── architecture-diagram.png
│   ├── home-page.png
│   ├── create-task.png
│   ├── task-list.png
│   ├── empty-state.png
│   ├── mobile-view.png
│   └── toast-notifications.png
├── API_DOCUMENTATION.md       # Complete API reference
├── PROJECT_GUIDE.md           # Step-by-step learning guide
└── README.md                  # This file
```

---

## 🔐 Environment Variables

### Frontend (.env)
```env
# API Gateway endpoint URL
VITE_API_BASE_URL=https://your-api-id.execute-api.your-region.amazonaws.com/dev
```

### Lambda Functions (AWS Console)
```env
# DynamoDB table name
TABLE_NAME=TodoTasks
```

---

## 🚀 Deployment

### Backend Deployment
Already deployed on AWS! Update your Lambda functions:
```bash
# Zip function code
zip createTask.zip createTask.js

# Update Lambda function
aws lambda update-function-code \
  --function-name createTask \
  --zip-file fileb://createTask.zip
```

### Frontend Deployment Options

#### Option 1: AWS S3 + CloudFront
```bash
npm run build
aws s3 sync dist/ s3://your-bucket-name
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

#### Option 2: Vercel
```bash
npm run build
vercel --prod
```

#### Option 3: Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

---

## 💰 Cost Analysis

### Free Tier Eligible ✅

| Service | Free Tier | Expected Cost |
|---------|-----------|---------------|
| Lambda | 1M requests/month | $0.00 |
| API Gateway | 1M requests/month | $0.00 |
| DynamoDB | 25GB storage, 25 RCU/WCU | $0.00 |
| CloudWatch | 5GB logs | $0.00 |

**Estimated Monthly Cost:** $0 (within Free Tier limits)

### Production Costs (beyond Free Tier)
- Lambda: $0.20 per 1M requests
- API Gateway: $3.50 per million requests
- DynamoDB: $1.25 per million write requests

---

## 🔧 Troubleshooting

### Common Issues

#### 1. CORS Errors
**Problem:** Browser blocks API requests  
**Solution:** Enable CORS in API Gateway with:
- Origin: `*` (or your domain)
- Headers: `Content-Type, Authorization`
- Methods: `GET, POST, PUT, DELETE, OPTIONS`

#### 2. Lambda Timeout
**Problem:** Function times out after 3 seconds  
**Solution:** Increase timeout in Lambda configuration (max 15 minutes)

#### 3. DynamoDB Access Denied
**Problem:** Lambda can't read/write to DynamoDB  
**Solution:** Verify IAM role has `AmazonDynamoDBFullAccess` policy

#### 4. Task Not Updating
**Problem:** Updates don't reflect in UI  
**Solution:** Check browser console for errors, verify API endpoint URL

#### 5. Environment Variables Not Loading
**Problem:** `import.meta.env.VITE_API_BASE_URL` is undefined  
**Solution:** 
- Ensure `.env` file exists in frontend root
- Restart dev server after creating/modifying `.env`
- Variables must start with `VITE_` prefix

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch:** `git checkout -b feature/amazing-feature`
3. **Commit changes:** `git commit -m 'Add amazing feature'`
4. **Push to branch:** `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow existing code style
- Add comments for complex logic
- Update documentation for new features
- Test changes locally before submitting

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)
- Portfolio: [yourwebsite.com](https://yourwebsite.com)

---

## 🙏 Acknowledgments

- AWS Free Tier for providing infrastructure
- React team for the amazing framework
- Tailwind CSS for the utility-first CSS approach
- Lucide Icons for beautiful SVG icons

---

## 📚 Learning Resources

- [AWS Lambda Documentation](https://docs.aws.amazon.com/lambda/)
- [API Gateway Developer Guide](https://docs.aws.amazon.com/apigateway/)
- [DynamoDB Documentation](https://docs.aws.amazon.com/dynamodb/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)

---

## 🎯 Future Enhancements

- [ ] User authentication with AWS Cognito
- [ ] Task categories and tags
- [ ] Due dates and reminders
- [ ] Task priority levels
- [ ] Search and filter functionality
- [ ] Dark mode toggle
- [ ] Export tasks to CSV/JSON
- [ ] Email notifications
- [ ] Task sharing and collaboration
- [ ] Analytics dashboard

---

## 📧 Support

For questions or issues:
- Open an [issue](https://github.com/yourusername/aws-serverless-todo-app/issues)
- Email: your.email@example.com

---

<div align="center">

**⭐ Star this repo if you found it helpful!**

Made with ❤️ and ☁️ AWS Serverless

</div>
