import { db } from "./index";
import type { Guideline } from "@/types/guideline";

const SAMPLE_GUIDELINES: Guideline[] = [
  {
    id: "cliproxyapi-vps",
    title: "Cài CLIProxyAPI trên VPS",
    description: "Hướng dẫn từng bước cài đặt CLIProxyAPI bằng Docker trên VPS Ubuntu và đăng nhập Antigravity",
    category: "tech",
    estimated_time: "10 phút",
    tags: ["docker", "vps", "api", "proxy", "ubuntu"],
    steps: [
      {
        id: "step_1",
        title: "Chuẩn bị VPS",
        goal: "Có VPS Ubuntu và truy cập được SSH",
        content: "Đảm bảo bạn đã có VPS chạy Ubuntu 20.04+ và có thể SSH vào server.",
        code: "ssh root@your-server-ip",
        common_mistake: "Quên mở port 22 (SSH) trong firewall của VPS provider",
        duration_frames: 90,
        order: 0,
      },
      {
        id: "step_2",
        title: "Cập nhật hệ thống",
        goal: "Hệ thống được cập nhật mới nhất",
        content: "Cập nhật danh sách packages và upgrade các gói hiện có.",
        code: "apt update && apt upgrade -y",
        common_mistake: "Không chạy apt update trước khi cài đặt packages mới",
        duration_frames: 120,
        order: 1,
      },
      {
        id: "step_3",
        title: "Cài Docker",
        goal: "Docker daemon đang chạy",
        content: "Cài đặt Docker từ repository chính thức của Ubuntu.",
        code: "apt install docker.io -y && systemctl enable docker && systemctl start docker",
        common_mistake: "Quên start Docker service sau khi cài đặt",
        duration_frames: 150,
        order: 2,
      },
      {
        id: "step_4",
        title: "Kiểm tra Docker",
        goal: "Xác nhận Docker hoạt động bình thường",
        content: "Chạy container hello-world để kiểm tra Docker đã được cài đặt đúng cách.",
        code: "docker run hello-world",
        common_mistake: "Không có quyền root hoặc không thêm user vào group docker",
        duration_frames: 90,
        order: 3,
      },
      {
        id: "step_5",
        title: "Pull CLIProxyAPI image",
        goal: "Image CLIProxyAPI đã có trên máy",
        content: "Tải Docker image của CLIProxyAPI từ Docker Hub.",
        code: "docker pull cliproxyapi/server:latest",
        common_mistake: "Sai tên image hoặc không có kết nối internet",
        duration_frames: 120,
        order: 4,
      },
      {
        id: "step_6",
        title: "Chạy container",
        goal: "CLIProxyAPI container đang chạy",
        content: "Khởi động container với các port và volume mount cần thiết.",
        code: "docker run -d --name cliproxyapi --restart=always -p 8080:8080 -v /opt/cliproxyapi/data:/app/data cliproxyapi/server:latest",
        common_mistake: "Port 8080 đã được sử dụng bởi service khác",
        duration_frames: 120,
        order: 5,
      },
      {
        id: "step_7",
        title: "Mở port firewall",
        goal: "Port 8080 có thể truy cập từ bên ngoài",
        content: "Mở port 8080 trong firewall để có thể truy cập API từ internet.",
        code: "ufw allow 8080/tcp && ufw reload",
        common_mistake: "Quên enable ufw hoặc không mở port trong cloud provider firewall",
        duration_frames: 90,
        order: 6,
      },
      {
        id: "step_8",
        title: "Đăng nhập Antigravity",
        goal: "Đã đăng nhập và có API key",
        content: "Truy cập web interface tại http://your-server-ip:8080 và đăng nhập.",
        code: null,
        common_mistake: "Sử dụng HTTP thay vì HTTPS trong môi trường production",
        duration_frames: 120,
        order: 7,
      },
    ],
    metadata: {
      isFavorite: false,
      viewCount: 0,
      hasVideo: true,
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "youtube-channel-setup",
    title: "Tạo kênh YouTube từ 0",
    description: "Hướng dẫn tạo và tối ưu kênh YouTube cho người mới bắt đầu",
    category: "content",
    estimated_time: "20 phút",
    tags: ["youtube", "content-creator", "social-media"],
    steps: [
      {
        id: "yt_step_1",
        title: "Tạo tài khoản Google",
        goal: "Có tài khoản Google cho kênh",
        content: "Tạo tài khoản Google mới hoặc sử dụng tài khoản hiện có.",
        code: null,
        common_mistake: "Sử dụng email cá nhân thay vì tạo email riêng cho kênh",
        duration_frames: 90,
        order: 0,
      },
      {
        id: "yt_step_2",
        title: "Tạo kênh YouTube",
        goal: "Kênh YouTube đã được tạo",
        content: "Đăng nhập YouTube và tạo kênh với tên thương hiệu.",
        code: null,
        common_mistake: "Chọn sai loại kênh (cá nhân vs thương hiệu)",
        duration_frames: 120,
        order: 1,
      },
      {
        id: "yt_step_3",
        title: "Thiết kế banner & avatar",
        goal: "Có hình ảnh đại diện chuyên nghiệp",
        content: "Tạo banner (2560x1440px) và avatar (800x800px) cho kênh.",
        code: null,
        common_mistake: "Sử dụng hình ảnh không đúng kích thước, bị crop xấu",
        duration_frames: 150,
        order: 2,
      },
      {
        id: "yt_step_4",
        title: "Viết mô tả kênh",
        goal: "Có mô tả kênh chứa keywords",
        content: "Viết mô tả ngắn gọn, có keywords để SEO tốt hơn.",
        code: null,
        common_mistake: "Mô tả quá dài hoặc không chứa keywords quan trọng",
        duration_frames: 120,
        order: 3,
      },
      {
        id: "yt_step_5",
        title: "Thêm links liên kết",
        goal: "Có links social media khác",
        content: "Thêm links đến website, Instagram, TikTok, Facebook.",
        code: null,
        common_mistake: "Quên thêm links hoặc links bị sai",
        duration_frames: 90,
        order: 4,
      },
      {
        id: "yt_step_6",
        title: "Tạo video intro",
        goal: "Có video giới thiệu kênh",
        content: "Tạo video trailer 30-60s giới thiệu nội dung kênh.",
        code: null,
        common_mistake: "Video quá dài hoặc không hấp dẫn",
        duration_frames: 150,
        order: 5,
      },
    ],
    metadata: {
      isFavorite: false,
      viewCount: 0,
      hasVideo: true,
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "onboard-new-dev",
    title: "Onboard nhân sự Dev mới",
    description: "Quy trình onboard developer mới vào team, từ ngày đầu đến khi productive",
    category: "onboarding",
    estimated_time: "1 tuần",
    tags: ["onboarding", "hr", "developer", "team"],
    steps: [
      {
        id: "onb_step_1",
        title: "Setup accounts",
        goal: "Có đầy đủ accounts cần thiết",
        content: "Tạo email công ty, Slack, GitHub, Jira, Notion.",
        code: null,
        common_mistake: "Quên mời vào các channels Slack quan trọng",
        duration_frames: 120,
        order: 0,
      },
      {
        id: "onb_step_2",
        title: "Clone codebase",
        goal: "Code đã có trên máy local",
        content: "Clone tất cả repositories cần thiết và chạy được local.",
        code: "git clone git@github.com:company/main-repo.git && cd main-repo && npm install",
        common_mistake: "Thiếu SSH key hoặc không có quyền access repo",
        duration_frames: 150,
        order: 1,
      },
      {
        id: "onb_step_3",
        title: "Đọc documentation",
        goal: "Hiểu architecture và conventions",
        content: "Đọc qua tài liệu về architecture, coding conventions, và workflows.",
        code: null,
        common_mistake: "Skip đọc docs và hỏi lại những thứ đã có trong docs",
        duration_frames: 120,
        order: 2,
      },
      {
        id: "onb_step_4",
        title: "Pair programming",
        goal: "Đã code cùng mentor 1 task",
        content: "Pair với mentor để làm 1 task nhỏ, hiểu quy trình làm việc.",
        code: null,
        common_mistake: "Ngại hỏi và im lặng khi không hiểu",
        duration_frames: 180,
        order: 3,
      },
      {
        id: "onb_step_5",
        title: "Task độc lập đầu tiên",
        goal: "Hoàn thành 1 task độc lập",
        content: "Nhận và hoàn thành 1 task nhỏ một mình, có review từ team.",
        code: null,
        common_mistake: "Chọn task quá phức tạp cho lần đầu",
        duration_frames: 200,
        order: 4,
      },
    ],
    metadata: {
      isFavorite: false,
      viewCount: 0,
      hasVideo: true,
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export async function seedSampleGuidelines(): Promise<void> {
  const existingCount = await db.guidelines.count();

  if (existingCount > 0) {
    console.log("Guidelines already seeded, skipping...");
    return;
  }

  console.log("Seeding sample guidelines...");

  for (const guideline of SAMPLE_GUIDELINES) {
    await db.guidelines.put(guideline);
  }

  console.log(`Seeded ${SAMPLE_GUIDELINES.length} sample guidelines`);
}

export async function resetAndSeedGuidelines(): Promise<void> {
  await db.guidelines.clear();
  await db.guidelineProgress.clear();

  for (const guideline of SAMPLE_GUIDELINES) {
    await db.guidelines.put(guideline);
  }

  console.log(`Reset and seeded ${SAMPLE_GUIDELINES.length} sample guidelines`);
}
