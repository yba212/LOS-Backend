// // src/controllers/ndiUser.controller.ts
// import { Request, Response } from "express";
// import { extractUserData } from "./ndiWebhook.controllers"; // your existing function

// // Temporary in-memory proofResultStore (optional)
// const proofResultStore = new Map<string, any>();

// export const getUserDataForThread = (req: Request, res: Response) => {
//   const { threadId } = req.params;

//   if (!threadId) {
//     return res.status(400).json({ message: "threadId is required" });
//   }

//   const payload = proofResultStore.get(threadId);
//   if (!payload) {
//     return res.status(404).json({ message: "No proof found for this thread" });
//   }

//   // Use the requested attributes or fallback
//   const requestedAttrs = Object.keys(payload.requested_presentation?.revealed_attrs || {});
//   const userData = extractUserData(payload, requestedAttrs);

//   if (!userData) {
//     return res.status(404).json({ message: "No user data extracted" });
//   }

//   return res.status(200).json({
//     threadId,
//     userData,
//   });
// };