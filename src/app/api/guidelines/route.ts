import { NextRequest, NextResponse } from "next/server";
import { guidelinesRepository } from "@/lib/db/guidelines";
import type { GuidelineCategory } from "@/types/guideline";

// GET /api/guidelines - Get all guidelines
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const favorites = searchParams.get("favorites");

    let guidelines;
    if (favorites === "true") {
      guidelines = await guidelinesRepository.getFavorites();
    } else if (category) {
      guidelines = await guidelinesRepository.getByCategory(category as GuidelineCategory);
    } else if (search) {
      guidelines = await guidelinesRepository.search(search);
    } else {
      guidelines = await guidelinesRepository.getAll();
    }

    return NextResponse.json({ guidelines });
  } catch (error) {
    console.error("Error fetching guidelines:", error);
    return NextResponse.json(
      { error: "Failed to fetch guidelines" },
      { status: 500 }
    );
  }
}

// POST /api/guidelines - Create a guideline
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const guideline = await guidelinesRepository.create(body);

    return NextResponse.json({ guideline }, { status: 201 });
  } catch (error) {
    console.error("Error creating guideline:", error);
    return NextResponse.json(
      { error: "Failed to create guideline" },
      { status: 500 }
    );
  }
}

// DELETE /api/guidelines - Delete multiple guidelines
export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { ids } = body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        { error: "Invalid request" },
        { status: 400 }
      );
    }

    await guidelinesRepository.deleteMultiple(ids);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting guidelines:", error);
    return NextResponse.json(
      { error: "Failed to delete guidelines" },
      { status: 500 }
    );
  }
}
