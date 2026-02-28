import { NextRequest, NextResponse } from "next/server";
import { guidelinesRepository } from "@/lib/db/guidelines";

interface RouteContext {
  params: { id: string };
}

// POST /api/guidelines/[id]/favorite - Toggle favorite
export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const guideline = await guidelinesRepository.toggleFavorite(context.params.id);

    if (!guideline) {
      return NextResponse.json(
        { error: "Guideline not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ guideline });
  } catch (error) {
    console.error("Error toggling favorite:", error);
    return NextResponse.json(
      { error: "Failed to toggle favorite" },
      { status: 500 }
    );
  }
}
