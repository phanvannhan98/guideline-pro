import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

export const dynamic = 'force-dynamic';

function getGroqClient() {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new Groq({ apiKey });
}

interface ManageStepsRequest {
  action: "add" | "insert" | "delete";
  guidelineTitle: string;
  guidelineDescription: string;
  currentSteps: { title: string; goal: string; content: string }[];
  instruction: string;
  targetStepIndex?: number; // For insert/delete
}

export async function POST(request: NextRequest) {
  try {
    const body: ManageStepsRequest = await request.json();

    if (!body.action || !body.instruction) {
      return NextResponse.json(
        { error: "Thiếu thông tin action hoặc instruction" },
        { status: 400 }
      );
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "GROQ_API_KEY chưa được cấu hình" },
        { status: 500 }
      );
    }

    const groq = getGroqClient();
    if (!groq) {
      return NextResponse.json(
        { error: "GROQ_API_KEY chưa được cấu hình" },
        { status: 500 }
      );
    }

    const stepsText = body.currentSteps
      .map((s, i) => `Step ${i + 1}: ${s.title} - ${s.goal}`)
      .join("\n");

    let systemPrompt = "";
    let userPrompt = "";

    if (body.action === "add" || body.action === "insert") {
      systemPrompt = `Bạn là chuyên gia tạo nội dung guideline.

Nhiệm vụ: Tạo một step mới theo yêu cầu của user.

Quy tắc:
1. Tạo step phù hợp với context của guideline
2. Viết tiếng Việt có dấu
3. Nội dung chi tiết, dễ hiểu (3-5 câu)
4. Thêm code nếu phù hợp

Trả về JSON:
{
  "step": {
    "title": "Tiêu đề step",
    "goal": "Mục tiêu của step",
    "content": "Nội dung chi tiết (3-5 câu)",
    "code": "code nếu cần, hoặc null",
    "codeLanguage": "ngôn ngữ code hoặc null",
    "common_mistake": "Lỗi thường gặp hoặc null"
  },
  "insertAfter": số thứ tự step (0 = đầu, 1 = sau step 1, etc.)
}`;

      userPrompt = `Guideline: ${body.guidelineTitle}
Mô tả: ${body.guidelineDescription}

Các step hiện có:
${stepsText}

Yêu cầu: ${body.instruction}
${body.targetStepIndex !== undefined ? `Vị trí chèn: sau step ${body.targetStepIndex}` : ""}`;
    } else if (body.action === "delete") {
      // For delete, we just confirm which step to delete
      return NextResponse.json({
        action: "delete",
        stepIndex: body.targetStepIndex,
        message: `Xóa step ${(body.targetStepIndex || 0) + 1}`,
      });
    }

    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 800,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "Không nhận được phản hồi từ AI" },
        { status: 500 }
      );
    }

    const result = JSON.parse(content);
    result.action = body.action;

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error managing steps:", error);
    return NextResponse.json(
      { error: "Lỗi khi xử lý yêu cầu" },
      { status: 500 }
    );
  }
}
