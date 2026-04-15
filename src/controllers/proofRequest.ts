import axios from "axios";
import { ndiVerifierConfig } from "../config/ndiConfig";
import https from "https";
import QRCode from "qrcode";

const httpsAgent = new https.Agent({ rejectUnauthorized: false });

const proofs = [{
    proofname: "Verify Foundational ID",
    proofAttributes: [
            {
      name: "ID Type", restrictions: [{ schema_name: "https://dev-schema.ngotag.com/schemas/c7952a0a-e9b5-4a4b-a714-1e5d0a1ae076" }],
    },
    {
      name: "ID Number", restrictions: [{ schema_name: "https://dev-schema.ngotag.com/schemas/c7952a0a-e9b5-4a4b-a714-1e5d0a1ae076" }],
    },
    {
      name: "Full Name", restrictions: [{ schema_name: "https://dev-schema.ngotag.com/schemas/c7952a0a-e9b5-4a4b-a714-1e5d0a1ae076" }],
    },
    {
      name: "Gender", restrictions: [{ schema_name: "https://dev-schema.ngotag.com/schemas/c7952a0a-e9b5-4a4b-a714-1e5d0a1ae076" }],
    },
    {
      name: "Date of Birth", restrictions: [{ schema_name: "https://dev-schema.ngotag.com/schemas/c7952a0a-e9b5-4a4b-a714-1e5d0a1ae076" }],
    },
    {
      name: "Citizenship", restrictions: [{ schema_name: "https://dev-schema.ngotag.com/schemas/c7952a0a-e9b5-4a4b-a714-1e5d0a1ae076" }],
    },
 
    ],
    purpose: "eKYC",
    // email: String  

}, 
]

// src/store/requestedAttributes.store.ts
export const requestedAttributesStore = new Map<string, string[]>();
export const proofResultStore = new Map<string, Record<string, any>>();
export const processedThreadIds = new Set<string>();

const buildProofPayload = (proofName: string, email?: string) => {
  const matchedProofs = proofs.filter(p => p.proofname === proofName);

  const proofAttributes = matchedProofs.flatMap(
    p => p.proofAttributes
  );

  if (proofAttributes.length === 0) {
    throw new Error("No proofAttributes found for proofName: " + proofName);
  }

  // if (!email) {
  //   throw new Error("Email is required but undefined");
  // }

  return {
    proofName,
    proofAttributes,
    autoAcceptProof: "true",
    isShortenUrl: true,
    purpose: "ekyc",
    authenticationLevel: "Standard",

    ...(email && { emailId: [email.trim()] }),
  };
};



export const requestProof = async (
  accessToken: string, 
  email?: string
) => {
  try {
    console.log("Received email in requestProof", email);

    const proofPayload = buildProofPayload(
      "Verify Foundational ID", 
      email
    );

    console.log("email", email)
    console.log("proof Payload:", proofPayload);

    const response = await axios.post(
      `${ndiVerifierConfig.baseUrl}${ndiVerifierConfig.proofRequestPath}`,
      proofPayload,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        httpsAgent,
      }
    );

    console.log("NDI Proof Request Response:", response.data.data);

    const data = response.data.data;

    let proofRequestThreadId: string | undefined;
    let proofRequestURL: string | undefined;
    let deepLinkURL: string | undefined;
    let proofRequestName: string | undefined;

    /* ---------------------------------------------------------------------- */
    /*                     HANDLE BOTH RESPONSE TYPES                          */
    /* ---------------------------------------------------------------------- */
    let qrCodeImage: string | undefined;

    if (proofRequestURL) {
      qrCodeImage = await QRCode.toDataURL(proofRequestURL);
    }
    // ✅ EMAIL FLOW (array)
    if (Array.isArray(data)) {

      // console.log("Proof Request URL:", response.data.data[0].proofRequestURL);
      const proofResponse = data[0]; // ✅ get first object

      proofRequestThreadId = proofResponse?.proofRequestThreadId;
      proofRequestName = proofPayload.proofName;

      console.log("Extracted Thread ID:", proofRequestThreadId);
      console.log("response:", data);
    }

    // ✅ QR FLOW (object)
    else if (typeof data === "object" && data !== null) {

      proofRequestThreadId = data.proofRequestThreadId;
      proofRequestURL = data.proofRequestURL;
      deepLinkURL = data.deepLinkURL;
      proofRequestName = data.proofRequestName;

      console.log("QR Flow Response:", data);
    }

    else {
      throw new Error("Unexpected NDI response format");
    }

    /* ---------------------------------------------------------------------- */
    /*                        TERMINAL QR GENERATION                           */
    /* ---------------------------------------------------------------------- */
    // console.log("Payload sent:", proofPayload);

    // console.log("\n================= NDI PROOF REQUEST =================\n");
    // console.log(`Proof Name     : ${proofRequestName}`);
    // console.log(`Thread ID      : ${proofRequestThreadId}\n`);

    // console.log("Scan this QR Code using Bhutan NDI App:\n");

    // Render QR directly in terminal
    // const terminalQR = await QRCode.toString(proofRequestURL, {
    //   type: "terminal",
    //   small: true,
    // });
    // const qrCodeImage = await QRCode.toDataURL(proofRequestURL);
    // console.log(terminalQR);

    console.log("Deep Link (Mobile Only):");
    console.log(deepLinkURL);
    console.log("\n=====================================================\n");

    const requestedAttributeNames = proofPayload.proofAttributes.map(
      (attr) => attr.name
    );

    if (!proofRequestThreadId) {
      throw new Error("NDI did not return proofRequestThreadId");
    }

    return {
      proofRequestName,
      proofRequestThreadId,
      deepLinkURL,
      proofRequestURL,
      qrCodeImage,
      requestedAttributeNames,
    };

  } catch (error: any) {
    console.error(
      "PROOF REQUEST FAILED:",
      error.response?.status,
      error.response?.data || error.message,
      // error.message,
    );
    throw error;
  }
};
