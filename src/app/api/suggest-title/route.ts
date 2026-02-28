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

interface SuggestTitleRequest {
  steps: { title: string; goal?: string }[];
  description?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: SuggestTitleRequest = await request.json();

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
      .map((s, i) => `${i + 1}. ${s.title}${s.goal ? ` - ${s.goal}` : ""}`)
      .join("\n");

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `Bạn là chuyên gia đặt tên tiêu đề cho guideline/hướng dẫn.
Dựa vào danh sách các bước, hãy đề xuất 3 tiêu đề khác nhau.

Quy tắc:
1. Tiêu đề phải MÔ TẢ RÕ nội dung guideline (30-60 ký tự)
2. Bắt đầu bằng: "Hướng dẫn...", "Cách...", "Từng bước..." hoặc tương tự
3. Phải cụ thể, KHÔNG chung chung (VD: "Cách tạo kênh YouTube từ A-Z" thay vì "Tạo Kênh YouTube")
4. Viết tiếng Việt có dấu, chuyên nghiệp
5. Mỗi tiêu đề phải khác nhau về cách diễn đạt

Ví dụ tốt:
- "Hướng dẫn tạo kênh YouTube cho người mới bắt đầu"
- "Cách thiết lập Docker trên Ubuntu 22.04 từng bước"
- "Từng bước xây dựng REST API với Node.js"

Ví dụ XẤU (quá ngắn/chung chung):
- "Tạo Kênh YouTube"
- "Cách Tạo Kênh"
- "Hướng dẫn Docker"

Trả về JSON: {"titles": ["Tiêu đề 1", "Tiêu đề 2", "Tiêu đề 3"]}`,
        },
        {
          role: "user",
          content: `Các bước:\n${stepsText}${body.description ? `\n\nMô tả: ${body.description}` : ""}`,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.8,
      max_tokens: 300,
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

    if (!result.titles || !Array.isArray(result.titles)) {
      return NextResponse.json(
        { error: "Response không hợp lệ" },
        { status: 500 }
      );
    }

    return NextResponse.json({ titles: result.titles });
  } catch (error) {
    console.error("Error suggesting titles:", error);
    return NextResponse.json(
      { error: "Lỗi khi tạo tiêu đề" },
      { status: 500 }
    );
  }
}
