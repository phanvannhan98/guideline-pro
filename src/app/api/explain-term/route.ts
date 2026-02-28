import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

export const dynamic = 'force-dynamic';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.term) {
      return NextResponse.json(
        { error: "Term is required" },
        { status: 400 }
      );
    }

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `Bạn là chuyên gia giải thích thuật ngữ kỹ thuật. Giải thích ngắn gọn, dễ hiểu cho người mới.

Format JSON:
{
  "definition": "Định nghĩa ngắn gọn (1-2 câu)",
  "example": "Ví dụ minh họa đơn giản (optional)",
  "related": ["Thuật ngữ liên quan 1", "Thuật ngữ liên quan 2"]
}`,
        },
        {
          role: "user",
          content: `Giải thích thuật ngữ: "${body.term}"${body.context ? `\n\nContext: ${body.context}` : ""}`,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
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

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error explaining term:", error);
    return NextResponse.json(
      { error: "Lỗi khi giải thích thuật ngữ" },
      { status: 500 }
    );
  }
}
