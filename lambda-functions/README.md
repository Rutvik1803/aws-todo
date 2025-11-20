# AWS Lambda Functions

This directory contains all Lambda functions for the Serverless Todo App.

## Functions Overview

| Function | HTTP Method | Endpoint | Purpose |
|----------|-------------|----------|---------|
| createTask | POST | /tasks | Create a new task |
| listTasks | GET | /tasks | Get all tasks |
| getTask | GET | /tasks/{taskId} | Get a specific task |
| updateTask | PUT | /tasks/{taskId} | Update a task |
| deleteTask | DELETE | /tasks/{taskId} | Delete a task |

## Dependencies

All functions use AWS SDK v3:
- `@aws-sdk/client-dynamodb`
- `@aws-sdk/lib-dynamodb`
- `uuid` (for createTask only)

## Deployment Instructions

### 1. Install Dependencies Locally

```bash
npm install
```

### 2. Create Deployment Package

For each function, create a zip file:

```bash
# Install dependencies
npm install

# Package createTask
zip -r createTask.zip createTask.js node_modules/

# Package listTasks
zip -r listTasks.zip listTasks.js node_modules/

# Package getTask
zip -r getTask.zip getTask.js node_modules/

# Package updateTask
zip -r updateTask.zip updateTask.js node_modules/

# Package deleteTask
zip -r deleteTask.zip deleteTask.js node_modules/
```

### 3. Deploy via AWS Console

1. Go to AWS Lambda Console
2. Create a new function
3. Choose "Node.js 20.x" runtime
4. Upload the zip file
5. Set handler to `functionName.handler` (e.g., `createTask.handler`)
6. Configure environment variables:
   - `TABLE_NAME=TodoTasks`
7. Attach IAM role with DynamoDB permissions
8. Set timeout to 30 seconds
9. Set memory to 128MB

### 4. Deploy via AWS CLI

```bash
# Create function
aws lambda create-function \
  --function-name createTask \
  --runtime nodejs20.x \
  --role arn:aws:iam::YOUR_ACCOUNT:role/TodoAppLambdaRole \
  --handler createTask.handler \
  --zip-file fileb://createTask.zip \
  --timeout 30 \
  --memory-size 128 \
  --environment Variables={TABLE_NAME=TodoTasks}

# Update function code
aws lambda update-function-code \
  --function-name createTask \
  --zip-file fileb://createTask.zip
```

## Environment Variables

All functions require:

| Variable | Value | Description |
|----------|-------|-------------|
| TABLE_NAME | TodoTasks | DynamoDB table name |

## IAM Permissions Required

The Lambda execution role needs:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "dynamodb:PutItem",
        "dynamodb:GetItem",
        "dynamodb:UpdateItem",
        "dynamodb:DeleteItem",
        "dynamodb:Scan"
      ],
      "Resource": "arn:aws:dynamodb:REGION:ACCOUNT_ID:table/TodoTasks"
    },
    {
      "Effect": "Allow",
      "Action": [
        "logs:CreateLogGroup",
        "logs:CreateLogStream",
        "logs:PutLogEvents"
      ],
      "Resource": "arn:aws:logs:*:*:*"
    }
  ]
}
```

## Function Details

### createTask.js
- **Method:** POST
- **Body:** `{ title, description?, status? }`
- **Returns:** Created task object with UUID
- **Validation:** Title is required, status must be valid

### listTasks.js
- **Method:** GET
- **Returns:** Array of all tasks sorted by createdAt (newest first)
- **Response:** `{ tasks: [], count: number }`

### getTask.js
- **Method:** GET
- **Path Parameter:** taskId (UUID)
- **Returns:** Single task object
- **Error:** 404 if task not found

### updateTask.js
- **Method:** PUT
- **Path Parameter:** taskId (UUID)
- **Body:** `{ title?, description?, status? }` (partial update)
- **Returns:** Updated task object
- **Validation:** Status must be valid if provided
- **Error:** 404 if task not found

### deleteTask.js
- **Method:** DELETE
- **Path Parameter:** taskId (UUID)
- **Returns:** Success message
- **Error:** 404 if task not found

## Testing Locally

You can test Lambda functions locally using:

### 1. AWS SAM (Serverless Application Model)

Install SAM CLI and run:
```bash
sam local invoke createTask --event events/create-task-event.json
```

### 2. Lambda Runtime Interface Emulator

```bash
docker run -p 9000:8080 amazon/aws-lambda-nodejs:20 createTask.handler
```

### 3. Direct Node.js Execution

Create a test file:
```javascript
const handler = require('./createTask').handler;

const testEvent = {
  body: JSON.stringify({
    title: "Test Task",
    description: "Testing locally",
    status: "pending"
  })
};

handler(testEvent).then(console.log).catch(console.error);
```

## Monitoring and Logs

All functions automatically log to CloudWatch:

- **Log Group:** `/aws/lambda/functionName`
- **Retention:** 30 days (default)
- **Metrics:** Invocations, Duration, Errors, Throttles

View logs:
```bash
aws logs tail /aws/lambda/createTask --follow
```

## Error Handling

All functions implement consistent error handling:

- `400` - Bad Request (validation errors)
- `404` - Not Found (resource doesn't exist)
- `500` - Internal Server Error (unexpected errors)

All errors include CORS headers for frontend compatibility.

## Performance Optimization

- Functions use **128MB memory** (sufficient for CRUD operations)
- **30 second timeout** (well above typical execution time of <1s)
- **Provisioned Concurrency:** Not enabled (use on-demand scaling)
- **Reserved Concurrency:** Not set (uses account default)

## Cost Optimization

- Free Tier: 1 million requests/month
- After Free Tier: $0.20 per million requests
- Memory cost: $0.0000166667 per GB-second
- Typical cost: **$0.00** within Free Tier limits

## Security Best Practices

✅ **Implemented:**
- IAM role-based permissions (least privilege)
- Environment variables for configuration
- Input validation on all endpoints
- CloudWatch logging enabled

⚠️ **Consider for Production:**
- [ ] Enable AWS X-Ray for distributed tracing
- [ ] Implement API key authentication
- [ ] Add request throttling
- [ ] Enable Lambda function URLs with auth
- [ ] Add AWS WAF for API Gateway
- [ ] Implement rate limiting per user
- [ ] Add request signing validation

## Troubleshooting

### Function Times Out
- Increase timeout (max 15 minutes)
- Check DynamoDB table capacity
- Verify network connectivity

### Permission Denied
- Verify IAM role has DynamoDB permissions
- Check resource ARNs in IAM policy
- Ensure execution role is attached to function

### Task Not Created
- Check CloudWatch logs for errors
- Verify TABLE_NAME environment variable
- Ensure DynamoDB table exists
- Check request body format

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Deploy Lambda Functions

on:
  push:
    branches: [ main ]
    paths:
      - 'lambda-functions/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Install dependencies
        run: |
          cd lambda-functions
          npm install
      
      - name: Deploy to AWS
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
        run: |
          cd lambda-functions
          zip -r createTask.zip createTask.js node_modules/
          aws lambda update-function-code \
            --function-name createTask \
            --zip-file fileb://createTask.zip
```

## References

- [AWS Lambda Documentation](https://docs.aws.amazon.com/lambda/)
- [AWS SDK for JavaScript v3](https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/)
- [DynamoDB Document Client](https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/modules/_aws_sdk_lib_dynamodb.html)
