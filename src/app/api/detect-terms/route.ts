import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

export const dynamic = 'force-dynamic';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.content) {
      return NextResponse.json(
        { error: "Content is required" },
        { status: 400 }
      );
    }

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `Bạn là chuyên gia phát hiện thuật ngữ kỹ thuật trong văn bản.

Nhiệm vụ: Tìm các thuật ngữ kỹ thuật, từ chuyên ngành, viết tắt, hoặc khái niệm mà người mới có thể không hiểu.

Trả về JSON:
{
  "terms": [
    {
      "term": "Thuật ngữ",
      "definition": "Định nghĩa ngắn gọn (1 câu)"
    }
  ]
}

Chỉ trả về tối đa 10 thuật ngữ quan trọng nhất. Bỏ qua các từ phổ biến.`,
        },
        {
          role: "user",
          content: body.content,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.3,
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

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error detecting terms:", error);
    return NextResponse.json(
      { error: "Lỗi khi phát hiện thuật ngữ" },
      { status: 500 }
    );
  }
}
