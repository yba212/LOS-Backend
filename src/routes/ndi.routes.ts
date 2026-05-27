import { Router, Request, Response } from "express";

import { getNDIAccessToken } from "../controllers/ndiAuth.controller";
import {
  // registerNdiWebhook,
  startNdiVerification,
  ndiWebhookHandler
} from "../controllers/ndiWebhook.controllers";

// import { getProofByThreadId } from "../controllers/ndiWebhook.controllers";


const router = Router();

// Webhook registration & NDI callbacks
router.post("/webhook", ndiWebhookHandler); // NDI will call this endpoint

// NDI Auth
router.post("/auth", getNDIAccessToken);

// NDI Verifier flow
router.post("/proof-request", startNdiVerification); //proof-request

// Existing session-related endpoints


// router.post("/ndi/webhook", ndiWebhookHandler);

export default router;
