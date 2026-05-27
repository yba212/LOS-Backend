import axios from "axios";
import https from "https";
import QRCode from "qrcode";
import { ndiVerifierConfig, ndiWebhookConfig } from "../config/ndiConfig";

const httpsAgent = new https.Agent({ rejectUnauthorized: false });


/* -------------------------------------------------------------------------- */
/*                             Register Webhook                                */
/* -------------------------------------------------------------------------- */

export const registerWebhook = async (accessToken: string) => {
  const payload = {
    webhookId: ndiWebhookConfig.webhookId,
    webhookURL: ndiWebhookConfig.webhookURL,
    authentication: {
      type: "OAuth2",
      version: "v2",
      data: {
        token: ndiWebhookConfig.fixedAccessToken,
      },
    },
  };

  try {
    console.log("Registering NDI Webhook:", payload);

    const response = await axios.post(
      `${ndiWebhookConfig.baseURL}${ndiWebhookConfig.registerPath}`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
          Accept: "*/*",
        },
        httpsAgent,
      }
    );

    console.log("Webhook registered successfully");
    return response.data;
  } catch (error: any) {
    console.log("Registration RESPONSE:", error.response.data);

    if (error.response?.status === 409) {
      console.log("Webhook already exists. Skipping registration.");
      
      return;
    }

    console.error(
      "NDI WEBHOOK REGISTER FAILED:",
      error.response?.status,
      error.response?.data || error.message
    );
    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/*                             Subscribe Webhook                               */
/* -------------------------------------------------------------------------- */

export const subscribeWebhook = async (
  accessToken: string,
  threadId: string
) => {
  const payload = {
    webhookId: ndiWebhookConfig.webhookId,
    threadId,
  };

  try {
    console.log("Subscribing to NDI Webhook:", payload);

    const response = await axios.post(
      `${ndiWebhookConfig.baseURL}${ndiWebhookConfig.subscribePath}`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
          Accept: "*/*",
        },
        httpsAgent,
      }
    );

    console.log("Webhook subscription successful");
    return response.data;
  } catch (error: any) {
    console.error(
      "NDI WEBHOOK SUBSCRIBE FAILED:",
      error.response?.status,
      error.response?.data || error.message
    );
    throw error;
  }
};

