import { NextRequest, NextResponse } from "next/server";
import { progressRepository } from "@/lib/db/guidelines";

interface RouteContext {
  params: { id: string };
}

// GET /api/guidelines/[id]/progress - Get progress
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const progress = await progressRepository.getProgress(context.params.id);

    if (!progress) {
      return NextResponse.json({ progress: null });
    }

    return NextResponse.json({ progress });
  } catch (error) {
    console.error("Error fetching progress:", error);
    return NextResponse.json(
      { error: "Failed to fetch progress" },
      { status: 500 }
    );
  }
}

// POST /api/guidelines/[id]/progress - Start progress
export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const body = await request.json();
    const { firstStepId } = body;

    if (!firstStepId) {
      return NextResponse.json(
        { error: "firstStepId is required" },
        { status: 400 }
      );
    }

    const progress = await progressRepository.startGuideline(context.params.id, firstStepId);

    return NextResponse.json({ progress });
  } catch (error) {
    console.error("Error starting progress:", error);
    return NextResponse.json(
      { error: "Failed to start progress" },
      { status: 500 }
    );
  }
}

// PATCH /api/guidelines/[id]/progress - Update progress
export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const body = await request.json();
    const { stepId, status, nextStepId, action } = body;

    if (action === "complete") {
      // Complete step and move to next
      const progress = await progressRepository.completeStep(
        context.params.id,
        stepId,
        nextStepId || null
      );
      return NextResponse.json({ progress });
    } else {
      // Update step status
      const progress = await progressRepository.updateStepStatus(
        context.params.id,
        stepId,
        status
      );
      return NextResponse.json({ progress });
    }
  } catch (error) {
    console.error("Error updating progress:", error);
    return NextResponse.json(
      { error: "Failed to update progress" },
      { status: 500 }
    );
  }
}

// DELETE /api/guidelines/[id]/progress - Reset progress
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    await progressRepository.resetProgress(context.params.id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error resetting progress:", error);
    return NextResponse.json(
      { error: "Failed to reset progress" },
      { status: 500 }
    );
  }
}
