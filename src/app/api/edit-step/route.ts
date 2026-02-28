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

interface EditStepRequest {
  step: {
    title: string;
    goal: string;
    content: string;
    code?: string | null;
    codeLanguage?: string | null;
    common_mistake?: string | null;
  };
  instruction: string;
  guidelineContext?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: EditStepRequest = await request.json();

    if (!body.step || !body.instruction) {
      return NextResponse.json(
        { error: "Thiếu thông tin step hoặc yêu cầu chỉnh sửa" },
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

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `Bạn là chuyên gia chỉnh sửa nội dung guideline.

Nhiệm vụ: Chỉnh sửa step theo yêu cầu của user, giữ nguyên cấu trúc.

Quy tắc:
1. Chỉ chỉnh sửa theo yêu cầu, không thay đổi những gì không được yêu cầu
2. Giữ nguyên format và độ dài tương tự (trừ khi được yêu cầu)
3. Viết tiếng Việt có dấu
4. Nếu step có code, giữ nguyên hoặc cải thiện code theo yêu cầu
5. Nếu yêu cầu thêm code, thêm code phù hợp với nội dung step

Trả về JSON:
{
  "step": {
    "title": "Tiêu đề step",
    "goal": "Mục tiêu của step",
    "content": "Nội dung chi tiết",
    "code": "code nếu có, hoặc null",
    "codeLanguage": "ngôn ngữ code (bash, javascript, python, etc.) hoặc null",
    "common_mistake": "Lỗi thường gặp hoặc null"
  },
  "changes": "Mô tả ngắn những gì đã thay đổi"
}`,
        },
        {
          role: "user",
          content: `${body.guidelineContext ? `Context guideline:\n${body.guidelineContext}\n\n` : ""}Step hiện tại:
- Tiêu đề: ${body.step.title}
- Mục tiêu: ${body.step.goal}
- Nội dung: ${body.step.content}
${body.step.code ? `- Code:\n\`\`\`${body.step.codeLanguage || ""}\n${body.step.code}\n\`\`\`` : "- Code: không có"}
${body.step.common_mistake ? `- Lỗi thường gặp: ${body.step.common_mistake}` : ""}

Yêu cầu chỉnh sửa: ${body.instruction}`,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 1000,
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

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error editing step:", error);
    return NextResponse.json(
      { error: "Lỗi khi chỉnh sửa step" },
      { status: 500 }
    );
  }
}
