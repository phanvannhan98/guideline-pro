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

interface ChatRequest {
  message: string;
  context: string;
  history?: { role: "user" | "assistant"; content: string }[];
}

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json();

    if (!body.message || body.message.trim().length === 0) {
      return NextResponse.json(
        { error: "Vui lòng nhập câu hỏi" },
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

    // Build messages array
    const messages: { role: "system" | "user" | "assistant"; content: string }[] = [
      {
        role: "system",
        content: `Bạn là trợ lý AI thân thiện, giúp người dùng hiểu và thực hiện guideline sau:

${body.context}

Quy tắc:
1. Trả lời ngắn gọn, dễ hiểu (2-4 câu)
2. Nếu câu hỏi liên quan đến step cụ thể, trích dẫn nội dung step đó
3. Viết tiếng Việt có dấu
4. Không tạo guideline mới, chỉ giải thích guideline hiện có
5. Nếu không biết, nói rằng không có thông tin trong guideline này`,
      },
    ];

    // Add conversation history if exists
    if (body.history && body.history.length > 0) {
      for (const msg of body.history.slice(-6)) { // Keep last 6 messages for context
        messages.push({
          role: msg.role,
          content: msg.content,
        });
      }
    }

    // Add current user message
    messages.push({
      role: "user",
      content: body.message,
    });

    const completion = await groq.chat.completions.create({
      messages,
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 500,
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "Không nhận được phản hồi từ AI" },
        { status: 500 }
      );
    }

    return NextResponse.json({ answer: content });
  } catch (error) {
    console.error("Error in chat:", error);
    return NextResponse.json(
      { error: "Lỗi khi xử lý câu hỏi" },
      { status: 500 }
    );
  }
}
