import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Built once at deploy time: the live server may not have the public folder on disk.
export const dynamic = "force-static";

export async function GET() {
  const filePath = path.join(process.cwd(), "public", "resume.pdf");
  if (fs.existsSync(filePath)) {
    const fileBuffer = fs.readFileSync(filePath);
    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="Aditi_Soni_Resume.pdf"',
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  return new NextResponse("Resume file not found", { status: 404 });
}
