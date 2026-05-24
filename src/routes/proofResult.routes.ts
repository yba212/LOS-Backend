import { Router, Request, Response } from "express";
import { getProofByThreadId } from "../controllers/ndiWebhook.controllers";

const router = Router();

router.get("/:threadId", async(req, res) => {
  const { threadId } = req.params;

  // const { email } = req.body;
  
  const proofResponse = getProofByThreadId(threadId);

  console.log("Thread ID:", threadId);
  console.log("Proof response:", proofResponse);

  if (proofResponse.status === "PENDING") {
    return res.status(202).json(proofResponse);
  }

  return res.json({
    status: "COMPLETED",
    attributes: proofResponse.userData,
    scanCount: proofResponse.scanCount,

    receivedAt: proofResponse.receivedAt,
  });
});


export default router;
