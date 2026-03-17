import fs from "node:fs";
import path from "node:path";
import { put } from "@vercel/blob";

const token = process.env.BLOB_READ_WRITE_TOKEN;
if (!token) {
  console.error("Missing BLOB_READ_WRITE_TOKEN environment variable.");
  process.exit(1);
}

const localFile = process.argv[2] || "public/Reel#2.mp4";
const blobPath = process.argv[3] || "walkthruny/reel-2.mp4";

const resolvedFile = path.resolve(localFile);
if (!fs.existsSync(resolvedFile)) {
  console.error(`File not found: ${resolvedFile}`);
  process.exit(1);
}

const file = fs.readFileSync(resolvedFile);

const uploaded = await put(blobPath, file, {
  access: "public",
  token,
  addRandomSuffix: false,
  contentType: "video/mp4",
});

console.log("Uploaded blob URL:");
console.log(uploaded.url);
console.log("");
console.log("Set this in .env.local:");
console.log(`NEXT_PUBLIC_REEL_VIDEO_URL=${uploaded.url}`);
