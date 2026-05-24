// server.ts (top of file)
import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.resolve(process.cwd(), ".env.local"),
});
import app from "./app";


console.log("NDI_AUTH_URL:", process.env.NDI_AUTH_URL);
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));