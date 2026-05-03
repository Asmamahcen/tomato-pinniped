import { readFileSync } from "fs";
import { join } from "path";
import { NextResponse } from "next/server";

const ALLOWED = ["confusion_matrix.png", "training_curves.png"];

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;
  if (!ALLOWED.includes(name)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  try {
    const buf = readFileSync(
      join(process.cwd(), "model", "output", name)
    );
    return new NextResponse(buf, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }
}
