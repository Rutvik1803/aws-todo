const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const {
  DynamoDBDocumentClient,
  GetCommand,
  UpdateCommand,
} = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const TABLE_NAME = process.env.TABLE_NAME || 'TodoTasks';

exports.handler = async (event) => {
  console.log('Received event:', JSON.stringify(event, null, 2));

  try {
    // Get taskId from path parameters
    const taskId = event.pathParameters?.taskId;

    if (!taskId) {
      return {
        statusCode: 400,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ error: 'Task ID is required' }),
      };
    }

    // Parse request body
    const body = JSON.parse(event.body);

    // Check if task exists
    const getCommand = new GetCommand({
      TableName: TABLE_NAME,
      Key: { taskId: taskId },
    });

    const existingTask = await docClient.send(getCommand);

    if (!existingTask.Item) {
      return {
        statusCode: 404,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ error: 'Task not found' }),
      };
    }

    // Validate status if provided
    if (body.status) {
      const validStatuses = ['pending', 'in-progress', 'completed'];
      if (!validStatuses.includes(body.status)) {
        return {
          statusCode: 400,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            error:
              'Invalid status. Must be one of: pending, in-progress, completed',
          }),
        };
      }
    }

    // Build update expression dynamically
    let updateExpression = 'SET updatedAt = :updatedAt';
    const expressionAttributeValues = {
      ':updatedAt': new Date().toISOString(),
    };

    if (body.title !== undefined) {
      updateExpression += ', title = :title';
      expressionAttributeValues[':title'] = body.title;
    }

    if (body.description !== undefined) {
      updateExpression += ', description = :description';
      expressionAttributeValues[':description'] = body.description;
    }

    if (body.status !== undefined) {
      updateExpression += ', #status = :status';
      expressionAttributeValues[':status'] = body.status;
    }

    // Update task in DynamoDB
    const updateCommand = new UpdateCommand({
      TableName: TABLE_NAME,
      Key: { taskId: taskId },
      UpdateExpression: updateExpression,
      ExpressionAttributeValues: expressionAttributeValues,
      ExpressionAttributeNames:
        body.status !== undefined ? { '#status': 'status' } : undefined,
      ReturnValues: 'ALL_NEW',
    });

    const response = await docClient.send(updateCommand);

    console.log('Task updated successfully:', response.Attributes);

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: 'Task updated successfully',
        task: response.Attributes,
      }),
    };
  } catch (error) {
    console.error('Error updating task:', error);
    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ error: 'Internal server error' }),
    };
  }
};
