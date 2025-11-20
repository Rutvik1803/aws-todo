# 🚀 Quick Start Guide

Get the AWS Serverless Todo App running in minutes!

## ⚡ Prerequisites

- AWS Account (Free Tier)
- Node.js 18+ installed
- Git installed

## 📝 Step-by-Step Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/aws-serverless-todo-app.git
cd aws-serverless-todo-app
```

### 2️⃣ Backend Setup (AWS)

#### Create DynamoDB Table
1. Go to [AWS DynamoDB Console](https://console.aws.amazon.com/dynamodb/)
2. Click "Create table"
3. **Table name:** `TodoTasks`
4. **Partition key:** `taskId` (String)
5. **Table settings:** On-demand
6. Click "Create table"

#### Create IAM Role
1. Go to [AWS IAM Console](https://console.aws.amazon.com/iam/)
2. Create role → Lambda → Next
3. Attach policies:
   - `AWSLambdaBasicExecutionRole`
   - `AmazonDynamoDBFullAccess`
4. **Role name:** `TodoAppLambdaRole`
5. Create role

#### Deploy Lambda Functions
1. Go to [AWS Lambda Console](https://console.aws.amazon.com/lambda/)
2. For each function in `lambda-functions/`:
   - Create function
   - **Runtime:** Node.js 20.x
   - **Execution role:** Use existing `TodoAppLambdaRole`
   - Upload code (copy-paste from files)
   - **Environment variable:** `TABLE_NAME` = `TodoTasks`
   - **Timeout:** 30 seconds
   - **Memory:** 128MB

#### Setup API Gateway
1. Go to [API Gateway Console](https://console.aws.amazon.com/apigateway/)
2. Create API → REST API → Build
3. **API name:** `TodoAPI`
4. Create resource `/tasks`
5. Create methods:
   - POST → Lambda Function → `createTask`
   - GET → Lambda Function → `listTasks`
6. Create resource `/tasks/{taskId}`
7. Create methods:
   - GET → Lambda Function → `getTask`
   - PUT → Lambda Function → `updateTask`
   - DELETE → Lambda Function → `deleteTask`
8. Enable CORS on all methods
9. Deploy API → New stage → `dev`
10. **Copy the Invoke URL** 📋

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
```

#### Configure API Endpoint

Create `.env` file:
```bash
echo "VITE_API_BASE_URL=YOUR_API_GATEWAY_URL" > .env
```

Replace `YOUR_API_GATEWAY_URL` with your API Gateway invoke URL from step 2.

#### Start the App

```bash
npm run dev
```

Visit: **http://localhost:5173** 🎉

## ✅ Verification

Test the app:
1. Click "Create New Task"
2. Add a task with title and description
3. Change status using the dropdown
4. Edit and delete tasks
5. Check AWS CloudWatch logs

## 🐛 Troubleshooting

**CORS Errors?**
- Enable CORS in API Gateway
- Redeploy the API

**Tasks not loading?**
- Check `.env` file has correct API URL
- Verify Lambda functions are deployed
- Check CloudWatch logs for errors

**Permission errors?**
- Verify IAM role has DynamoDB permissions
- Check Lambda execution role is attached

## 📚 Next Steps

- Read [README.md](./README.md) for detailed documentation
- Check [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for API reference
- Follow [PROJECT_GUIDE.md](./PROJECT_GUIDE.md) for learning path

## 💡 Tips

- Use AWS Free Tier (no cost!)
- Keep CloudWatch logs open for debugging
- Take screenshots for your portfolio
- Deploy frontend to Vercel/Netlify for free hosting

## 🆘 Need Help?

- Check CloudWatch logs first
- Review API Gateway execution logs
- Test endpoints with Postman/cURL
- Open an issue on GitHub

---

**Total Setup Time:** ~20-30 minutes

**Enjoy building! 🚀**
