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

interface SuggestStepsRequest {
  title: string;
  description: string;
  steps: { title: string; goal: string; order: number }[];
}

export async function POST(request: NextRequest) {
  try {
    const body: SuggestStepsRequest = await request.json();

    if (!body.steps || body.steps.length === 0) {
      return NextResponse.json(
        { error: "Cần có ít nhất 1 step" },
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

    const stepsText = body.steps
      .sort((a, b) => a.order - b.order)
      .map((s, i) => `Step ${i + 1}: ${s.title} - ${s.goal}`)
      .join("\n");

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `Bạn là chuyên gia phân tích guideline và tìm các bước còn thiếu.

Nhiệm vụ: Phân tích guideline và tìm các bước quan trọng còn thiếu giữa các bước hiện có hoặc ở cuối.

Quy tắc:
1. Chỉ gợi ý bước THỰC SỰ CẦN THIẾT, không thêm bước thừa
2. Mỗi bước gợi ý phải có "insertAfter" chỉ định vị trí chèn:
   - insertAfter: 0 = chèn vào đầu (trước step 1)
   - insertAfter: 1 = chèn sau step 1
   - insertAfter: 2 = chèn sau step 2
   - v.v.
3. Nếu không thiếu bước nào, trả về mảng rỗng
4. Viết tiếng Việt có dấu
5. Mỗi step phải có: title, goal, content, insertAfter

Trả về JSON:
{
  "suggestions": [
    {
      "title": "Tên bước",
      "goal": "Mục tiêu của bước",
      "content": "Nội dung chi tiết hướng dẫn (2-3 câu)",
      "insertAfter": 2,
      "reason": "Lý do cần thêm bước này (ngắn gọn)"
    }
  ]
}`,
        },
        {
          role: "user",
          content: `Guideline: ${body.title}
Mô tả: ${body.description}

Các bước hiện có:
${stepsText}

Phân tích và tìm các bước còn thiếu.`,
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

    return NextResponse.json({
      suggestions: result.suggestions || []
    });
  } catch (error) {
    console.error("Error suggesting steps:", error);
    return NextResponse.json(
      { error: "Lỗi khi gợi ý steps" },
      { status: 500 }
    );
  }
}
