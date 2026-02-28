import { NextRequest, NextResponse } from "next/server";
import { guidelinesRepository } from "@/lib/db/guidelines";

interface RouteContext {
  params: { shareId: string };
}

// GET /api/guidelines/share/[shareId] - Get a public guideline by share ID
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const guideline = await guidelinesRepository.getByShareId(context.params.shareId);

    if (!guideline) {
      return NextResponse.json(
        { error: "Guideline not found or not public" },
        { status: 404 }
      );
    }

    return NextResponse.json({ guideline });
  } catch (error) {
    console.error("Error fetching shared guideline:", error);
    return NextResponse.json(
      { error: "Failed to fetch guideline" },
      { status: 500 }
    );
  }
}
