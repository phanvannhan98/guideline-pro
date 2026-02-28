import { NextRequest, NextResponse } from "next/server";
import { guidelinesRepository } from "@/lib/db/guidelines";

interface RouteContext {
  params: { id: string };
}

// POST /api/guidelines/[id]/fork - Fork a guideline
export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const forked = await guidelinesRepository.fork(context.params.id);

    if (!forked) {
      return NextResponse.json(
        { error: "Guideline not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ guideline: forked }, { status: 201 });
  } catch (error) {
    console.error("Error forking guideline:", error);
    return NextResponse.json(
      { error: "Failed to fork guideline" },
      { status: 500 }
    );
  }
}
