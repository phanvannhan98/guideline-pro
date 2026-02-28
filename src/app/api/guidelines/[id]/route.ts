import { NextRequest, NextResponse } from "next/server";
import { guidelinesRepository } from "@/lib/db/guidelines";

interface RouteContext {
  params: { id: string };
}

// GET /api/guidelines/[id] - Get a guideline by ID
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const guideline = await guidelinesRepository.getById(context.params.id);

    if (!guideline) {
      return NextResponse.json(
        { error: "Guideline not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ guideline });
  } catch (error) {
    console.error("Error fetching guideline:", error);
    return NextResponse.json(
      { error: "Failed to fetch guideline" },
      { status: 500 }
    );
  }
}

// PUT /api/guidelines/[id] - Update a guideline
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const body = await request.json();
    const guideline = await guidelinesRepository.update(context.params.id, body);

    if (!guideline) {
      return NextResponse.json(
        { error: "Guideline not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ guideline });
  } catch (error) {
    console.error("Error updating guideline:", error);
    return NextResponse.json(
      { error: "Failed to update guideline" },
      { status: 500 }
    );
  }
}

// DELETE /api/guidelines/[id] - Delete a guideline
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    await guidelinesRepository.delete(context.params.id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting guideline:", error);
    return NextResponse.json(
      { error: "Failed to delete guideline" },
      { status: 500 }
    );
  }
}
