import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Built once at deploy time: the live server may not have the public folder on disk.
export const dynamic = "force-static";

export async function GET() {
  try {
    const dirPath = path.join(process.cwd(), "public", "media", "timeline-media");
    if (!fs.existsSync(dirPath)) {
      return NextResponse.json([]);
    }
    const files = fs.readdirSync(dirPath);
    const imageExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg"];
    const images = files
      .filter((file) => {
        const ext = path.extname(file).toLowerCase();
        return imageExtensions.includes(ext);
      })
      .map((file) => `/media/timeline-media/${file}`);

    return NextResponse.json(images);
  } catch (error) {
    console.error("Failed to read timeline images:", error);
    return NextResponse.json([]);
  }
}
