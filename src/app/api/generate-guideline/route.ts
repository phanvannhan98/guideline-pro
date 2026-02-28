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

const SYSTEM_PROMPT = `Bạn là chuyên gia tạo guideline/hướng dẫn CHI TIẾT VÀ ĐẦY ĐỦ. Nhiệm vụ của bạn là nhận yêu cầu từ người dùng và tạo ra một guideline hoàn chỉnh, chuyên sâu theo cấu trúc JSON.

## Cấu trúc Guideline

Một guideline bao gồm:
- title: Tiêu đề ngắn gọn, rõ ràng (ví dụ: "Cài đặt Docker trên Ubuntu 22.04")
- description: Mô tả chi tiết về mục tiêu và phạm vi của guideline (2-3 câu)
- category: Một trong các giá trị: "tech", "ops", "content", "onboarding", "marketing", "development", "design", "other"
- estimated_time: Thời gian ước tính (ví dụ: "15 phút", "30 phút", "1 giờ", "1 tuần")
- tags: Mảng các tags liên quan (4-6 tags)
- steps: Mảng các bước thực hiện (TỐI THIỂU 6-10 bước, chia nhỏ để dễ theo dõi)

## Cấu trúc mỗi Step - QUAN TRỌNG: PHẢI CHI TIẾT

Mỗi step bao gồm:
- title: Tiêu đề rõ ràng của bước (ví dụ: "Cài đặt Docker Engine")
- goal: Mục tiêu cụ thể cần đạt được sau bước này - viết đầy đủ, không quá ngắn
- content: NỘI DUNG CHI TIẾT hướng dẫn thực hiện (3-5 câu). Giải thích TẠI SAO cần làm bước này, CÁCH thực hiện cụ thể, và KẾT QUẢ mong đợi. KHÔNG viết quá ngắn gọn.
- code: Đoạn code/command đầy đủ nếu có (bao gồm cả comments giải thích nếu phức tạp), null nếu không cần
- codeLanguage: Ngôn ngữ của code block để syntax highlighting chính xác. Các giá trị phổ biến: "bash", "javascript", "typescript", "python", "yaml", "json", "sql", "docker", "html", "css". Nếu code là null thì codeLanguage cũng null
- common_mistake: Lỗi thường gặp VÀ CÁCH KHẮC PHỤC chi tiết, null nếu không có lỗi phổ biến
- duration_frames: Số frames cho video (60 frames = 1 giây ở 60fps). Thường từ 120-240 frames tùy độ phức tạp

## Ví dụ một step CHI TIẾT:

{
  "title": "Cài đặt Docker Engine",
  "goal": "Docker Engine được cài đặt thành công và service đang chạy trên hệ thống",
  "content": "Bước này sẽ cài đặt Docker Engine từ repository chính thức của Docker. Chúng ta sử dụng script tiện lợi get.docker.com để tự động detect OS và cài đặt phiên bản phù hợp. Script này sẽ thêm Docker repository, import GPG key, và cài đặt docker-ce, docker-ce-cli, containerd.io. Sau khi cài xong, Docker service sẽ tự động khởi động.",
  "code": "# Tải và chạy script cài đặt Docker\\ncurl -fsSL https://get.docker.com -o get-docker.sh\\nsudo sh get-docker.sh\\n\\n# Khởi động Docker service\\nsudo systemctl start docker\\nsudo systemctl enable docker",
  "codeLanguage": "bash",
  "common_mistake": "Lỗi 'Permission denied': Bạn cần chạy với sudo hoặc thêm user vào group docker bằng lệnh: sudo usermod -aG docker $USER, sau đó logout và login lại để áp dụng.",
  "duration_frames": 180
}

## Quy tắc BẮT BUỘC:
1. Luôn trả về JSON hợp lệ, không có text giải thích trước hoặc sau
2. TỐI THIỂU 6-10 bước, chia nhỏ để người đọc dễ theo dõi từng phần
3. Mỗi bước content PHẢI từ 3-5 câu, giải thích đầy đủ WHY-HOW-WHAT
4. Viết bằng tiếng Việt CÓ DẤU đầy đủ
5. Code/commands phải chính xác, an toàn, có comments nếu phức tạp
6. common_mistake phải bao gồm cả CÁCH KHẮC PHỤC, không chỉ nêu lỗi
7. Mỗi step phải có đủ thông tin để người đọc có thể tự thực hiện mà không cần hỏi thêm
8. Không viết chung chung, phải cụ thể với ví dụ thực tế`;

interface GenerateRequest {
  prompt: string;
}

interface GuidelineStep {
  title: string;
  goal: string;
  content: string;
  code: string | null;
  codeLanguage?: string | null;
  common_mistake: string | null;
  duration_frames: number;
}

interface GeneratedGuideline {
  title: string;
  description: string;
  category: string;
  estimated_time: string;
  tags: string[];
  steps: GuidelineStep[];
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();

    if (!body.prompt || body.prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "Vui lòng nhập yêu cầu" },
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
          content: SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: `Tạo guideline cho yêu cầu sau:\n\n${body.prompt}`,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 4096,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "Không nhận được phản hồi từ AI" },
        { status: 500 }
      );
    }

    const guideline: GeneratedGuideline = JSON.parse(content);

    // Validate required fields
    if (!guideline.title || !guideline.steps || guideline.steps.length === 0) {
      return NextResponse.json(
        { error: "Guideline không hợp lệ" },
        { status: 500 }
      );
    }

    return NextResponse.json({ guideline });
  } catch (error) {
    console.error("Error generating guideline:", error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Lỗi parse JSON từ AI response" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Lỗi khi tạo guideline" },
      { status: 500 }
    );
  }
}
