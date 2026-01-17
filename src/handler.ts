import { APIGatewayProxyResult } from "aws-lambda";

export async function handler(): Promise<APIGatewayProxyResult> {
  console.log("Hello from users-svc!");

  return { statusCode: 200, body: JSON.stringify({ message: "Hello from users!" }) };
}


export async function enviarEmaol(): Promise<APIGatewayProxyResult> {
  

  return { statusCode: 200, body: JSON.stringify({ message: "Hello from users!" }) };
}
