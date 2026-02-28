import { NextRequest, NextResponse } from "next/server";
import { guidelinesRepository } from "@/lib/db/guidelines";

interface RouteContext {
  params: { id: string };
}

// POST /api/guidelines/[id]/share - Make guideline public
export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const shareId = await guidelinesRepository.makePublic(context.params.id);

    if (!shareId) {
      return NextResponse.json(
        { error: "Guideline not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ shareId });
  } catch (error) {
    console.error("Error making guideline public:", error);
    return NextResponse.json(
      { error: "Failed to make guideline public" },
      { status: 500 }
    );
  }
}

// DELETE /api/guidelines/[id]/share - Make guideline private
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    await guidelinesRepository.makePrivate(context.params.id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error making guideline private:", error);
    return NextResponse.json(
      { error: "Failed to make guideline private" },
      { status: 500 }
    );
  }
}
