import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { code: "PREORDER_SALES_ENDED", detail: "Fishki preorder sales have ended." },
    { status: 410, headers: { "Cache-Control": "no-store" } },
  );
}
