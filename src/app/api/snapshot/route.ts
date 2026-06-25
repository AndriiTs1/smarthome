import { NextRequest, NextResponse } from "next/server";
import { setSnapshot, getSnapshot } from "@/lib/snapshotStore";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: "Нет изображения" }, { status: 400 });
    }

    setSnapshot(imageBase64);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}

export async function GET() {
  const snapshot = getSnapshot();

  if (!snapshot) {
    return NextResponse.json({ error: "Нет снэпшота" }, { status: 404 });
  }

  return NextResponse.json(snapshot);
}
