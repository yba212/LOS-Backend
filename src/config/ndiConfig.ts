import { ENV } from "./env";

export const ndiAuthConfig = {
  authUrl: ENV.NDI_AUTH_URL,
  clientId: ENV.NDI_CLIENT_ID,
  clientSecret: ENV.NDI_CLIENT_SECRET,
};

export const ndiVerifierConfig = {
  baseUrl: ENV.NDI_VERIFIER_BASE_URL,
  proofRequestPath: "/v1/proof-request",
};

export const ndiWebhookConfig = {
  baseURL: ENV.NDI_WEBHOOK_BASE_URL,
  registerPath: "/webhook/v1/register",
  subscribePath: "/webhook/v1/subscribe",
  getRegisteredWebhooksPath: "/webhook/v1/list",
  unsubscribePath: "/webhook/v1/unsubscribe",

  webhookId: ENV.NDI_WEBHOOK_ID,
  webhookURL: ENV.NDI_WEBHOOK_URL,
  fixedAccessToken: ENV.NDI_FIXED_ACCESS_TOKEN,
};