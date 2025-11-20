# AWS Serverless Todo App - Frontend

A beautiful, modern React frontend for the AWS Serverless Todo application, built with Vite, React, and Tailwind CSS.

## 🎨 Features

- **Modern UI/UX** - Clean, minimalistic design with smooth animations
- **Responsive** - Works perfectly on desktop, tablet, and mobile
- **Real-time Updates** - Instant feedback on all CRUD operations
- **Status Management** - Visual indicators for pending, in-progress, and completed tasks
- **Statistics Dashboard** - Overview of task counts by status
- **Smooth Animations** - Fade-in and slide-in effects for better UX

## 🛠️ Tech Stack

- **React 18** - Modern React with Hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **AWS API Gateway** - Backend API integration

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your API Gateway URL:
   ```
   VITE_API_BASE_URL=https://your-api-id.execute-api.your-region.amazonaws.com/prod
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

## 🚀 Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

To preview the production build:
```bash
npm run preview
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx       # App header with branding
│   │   ├── StatsCard.jsx    # Statistics card component
│   │   ├── TodoForm.jsx     # Form for creating tasks
│   │   ├── TodoList.jsx     # List container
│   │   └── TodoItem.jsx     # Individual task item
│   ├── services/            # API service layer
│   │   └── api.js          # API functions
│   ├── lib/                # Utilities
│   │   └── utils.js        # Helper functions
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── .env                    # Environment variables (create this)
├── .env.example           # Environment template
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🎨 Color Scheme

The app uses a modern purple/violet gradient theme:

- **Primary**: Violet (262° 83% 58%)
- **Accent**: Fuchsia
- **Background**: Gradient from violet to fuchsia
- **Status Colors**:
  - Pending: Blue
  - In Progress: Amber/Orange
  - Completed: Green

## 🔧 Configuration

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Your API Gateway base URL | `https://abc123.execute-api.us-east-1.amazonaws.com/prod` |

### API Endpoints Used

- `GET /tasks` - Fetch all tasks
- `POST /tasks` - Create new task
- `GET /tasks/{taskId}` - Get specific task
- `PUT /tasks/{taskId}` - Update task
- `DELETE /tasks/{taskId}` - Delete task

## 📱 Features Breakdown

### 1. Dashboard
- Real-time statistics
- Total tasks count
- Tasks by status (Pending, In Progress, Completed)
- Beautiful gradient cards

### 2. Task Management
- Create tasks with title, description, and status
- Edit existing tasks inline
- Delete tasks with confirmation
- Update task status with visual feedback

### 3. User Experience
- Smooth fade-in animations
- Loading states with spinner
- Empty state with helpful message
- Error handling with user-friendly messages
- Responsive design for all screen sizes

## 🎯 Usage

1. **Create a Task:**
   - Click "Create New Task" button
   - Fill in title (required), description (optional), and status
   - Click "Create Task"

2. **Edit a Task:**
   - Hover over any task
   - Click the pencil icon
   - Modify fields
   - Click "Save"

3. **Delete a Task:**
   - Hover over any task
   - Click the trash icon
   - Task is immediately removed

4. **View Statistics:**
   - Check the stats cards at the top
   - See counts for each status category

## 🐛 Troubleshooting

### API Connection Issues

If you see "Error fetching tasks":

1. Check your `.env` file has the correct API URL
2. Verify your API Gateway is deployed
3. Check browser console for CORS errors
4. Ensure your Lambda functions are working

### CORS Errors

If you see CORS errors:
1. Verify CORS is enabled on your API Gateway endpoints
2. Check Lambda functions return CORS headers
3. Restart dev server after changing `.env`

## 📸 Screenshots

*(Add screenshots here after taking them)*

### Home Page
![Home Page](./screenshots/home.png)

### Create Task
![Create Task](./screenshots/create-task.png)

### Task List
![Task List](./screenshots/task-list.png)

### Edit Task
![Edit Task](./screenshots/edit-task.png)

## 🚀 Deployment

### Option 1: AWS S3 + CloudFront

1. Build the app:
   ```bash
   npm run build
   ```

2. Upload `dist/` contents to S3 bucket

3. Configure S3 for static website hosting

4. (Optional) Add CloudFront for CDN

### Option 2: Vercel/Netlify

1. Connect your GitHub repository

2. Configure build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Add environment variables

3. Deploy automatically on push

## 📄 License

This project is part of the AWS Serverless Todo App learning project.

## 🤝 Contributing

This is a learning project. Feel free to fork and experiment!

## 💡 Tips for Interviews

When discussing this frontend in interviews:

1. **React Best Practices:**
   - Functional components with Hooks
   - Proper state management
   - Component composition
   - Clean separation of concerns

2. **API Integration:**
   - Async/await for API calls
   - Error handling
   - Loading states
   - Environment variables for configuration

3. **UI/UX:**
   - Responsive design
   - Smooth animations
   - User feedback (loading, errors)
   - Accessible interface

4. **Code Organization:**
   - Components folder structure
   - Services layer for API
   - Reusable utility functions
   - Clean, readable code

## 🔗 Related Links

- [AWS Lambda Documentation](https://docs.aws.amazon.com/lambda/)
- [API Gateway Documentation](https://docs.aws.amazon.com/apigateway/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite Documentation](https://vitejs.dev/)

---

Built with ❤️ for learning AWS Serverless Architecture
