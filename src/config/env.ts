import dotenv from "dotenv";

dotenv.config();

function required(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const ENV = {

  // NDI
  NDI_AUTH_URL: required("NDI_AUTH_URL"),
  NDI_VERIFIER_BASE_URL: required("NDI_VERIFIER_BASE_URL"),
  NDI_WEBHOOK_BASE_URL: required("NDI_WEBHOOK_BASE_URL"),

  // Credentials
  NDI_CLIENT_ID: required("NDI_CLIENT_ID"),
  NDI_CLIENT_SECRET: required("NDI_CLIENT_SECRET"),

  // Webhook
  NDI_WEBHOOK_ID: required("NDI_WEBHOOK_ID"),
  NDI_WEBHOOK_URL: required("NDI_WEBHOOK_URL"),
  NDI_FIXED_ACCESS_TOKEN: required("NDI_FIXED_ACCESS_TOKEN"),

//   ACCESS_TOKEN: required("ACCESS_TOKEN"),
  NDI_SCHEMA_BASE_URL: required("NDI_SCHEMA_BASE_URL"),

  

  PORT: process.env.PORT || "3001",
};