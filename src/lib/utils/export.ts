import type { Guideline } from '@/types/guideline';

export interface ExportOptions {
  orientation?: 'portrait' | 'landscape';
  format?: 'a4' | 'letter';
  includeMetadata?: boolean;
}

export interface ImageOptions {
  scale?: number;
  backgroundColor?: string;
  format?: 'image/png' | 'image/jpeg';
  quality?: number;
}

/**
 * Format date to readable string
 */
function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Export guideline to HTML - printable version
 */
export function exportToHTML(guideline: Guideline): string {
  const sortedSteps = [...guideline.steps].sort((a, b) => a.order - b.order);

  return `
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${guideline.title}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      background: #f5f5f5;
      padding: 20px;
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      padding: 40px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .header {
      border-bottom: 3px solid #3b82f6;
      padding-bottom: 20px;
      margin-bottom: 20px;
    }

    .title {
      font-size: 28px;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 10px;
    }

    .description {
      font-size: 16px;
      color: #6b7280;
      margin-bottom: 15px;
    }

    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
      font-size: 13px;
      color: #6b7280;
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .meta-label {
      font-weight: 600;
    }

    .tags {
      margin-top: 15px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .tag {
      background: #e5e7eb;
      padding: 4px 10px;
      border-radius: 9999px;
      font-size: 12px;
      color: #374151;
    }

    .step {
      margin: 30px 0;
      padding: 20px;
      background: #f9fafb;
      border-left: 4px solid #3b82f6;
      border-radius: 8px;
      page-break-inside: avoid;
    }

    .step-header {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 12px;
    }

    .step-number {
      background: #3b82f6;
      color: white;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 14px;
      flex-shrink: 0;
    }

    .step-title {
      font-size: 18px;
      font-weight: 600;
      color: #1f2937;
    }

    .step-goal {
      font-size: 14px;
      color: #6b7280;
      font-style: italic;
      margin-bottom: 12px;
      padding-left: 44px;
    }

    .step-content {
      font-size: 14px;
      line-height: 1.7;
      color: #374151;
      padding-left: 44px;
    }

    .code-block {
      background: #1f2937;
      color: #e5e7eb;
      padding: 15px;
      border-radius: 6px;
      font-family: 'Courier New', monospace;
      font-size: 13px;
      overflow-x: auto;
      margin: 12px 0;
    }

    .warning {
      background: #fef3c7;
      border-left: 4px solid #f59e0b;
      padding: 12px 15px;
      border-radius: 4px;
      margin: 12px 0 0 0;
      font-size: 13px;
      color: #92400e;
    }

    .warning-label {
      font-weight: 700;
    }

    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #e5e7eb;
      text-align: center;
      font-size: 12px;
      color: #9ca3af;
    }

    @media print {
      body {
        background: white;
        padding: 0;
      }

      .container {
        box-shadow: none;
        padding: 0;
        max-width: 100%;
      }

      .step {
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 class="title">${guideline.title}</h1>
      ${guideline.description ? `<p class="description">${guideline.description}</p>` : ''}

      <div class="meta">
        <div class="meta-item">
          <span class="meta-label">Danh mục:</span>
          <span>${guideline.category}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Thời gian:</span>
          <span>${guideline.estimated_time}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Số bước:</span>
          <span>${sortedSteps.length}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Ngày tạo:</span>
          <span>${formatDate(guideline.createdAt)}</span>
        </div>
      </div>

      ${guideline.tags && guideline.tags.length > 0 ? `
        <div class="tags">
          ${guideline.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
        </div>
      ` : ''}
    </div>

    ${sortedSteps.map((step, index) => `
      <div class="step">
        <div class="step-header">
          <div class="step-number">${index + 1}</div>
          <div class="step-title">${step.title}</div>
        </div>
        <div class="step-goal">🎯 ${step.goal}</div>
        <div class="step-content">
          ${step.content.replace(/\n/g, '<br>')}
        </div>
        ${step.code ? `<div class="code-block">${step.code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>` : ''}
        ${step.common_mistake ? `
          <div class="warning">
            <span class="warning-label">⚠️ Lỗi thường gặp:</span> ${step.common_mistake}
          </div>
        ` : ''}
      </div>
    `).join('')}

    <div class="footer">
      Generated by Content Creator Hub • ${formatDate(new Date())}
    </div>
  </div>
</body>
</html>
  `.trim();
}

/**
 * Export guideline and open print dialog
 */
export function exportAndPrint(guideline: Guideline): void {
  const html = exportToHTML(guideline);

  // Open new window with the HTML content
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();

    // Wait for content to load, then show print dialog
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
      }, 250);
    };
  }
}

/**
 * Export guideline to HTML file
 */
export function exportToHTMLFile(guideline: Guideline, filename?: string): void {
  const html = exportToHTML(guideline);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  downloadBlob(blob, filename || `${guideline.title}.html`);
}

/**
 * Export guideline to Markdown
 */
export function exportToMarkdown(guideline: Guideline): string {
  const sortedSteps = [...guideline.steps].sort((a, b) => a.order - b.order);

  let markdown = `# ${guideline.title}\n\n`;

  // Description
  if (guideline.description) {
    markdown += `${guideline.description}\n\n`;
  }

  // Metadata
  markdown += `---\n\n`;
  markdown += `**Danh mục:** ${guideline.category}\n\n`;
  markdown += `**Thời gian ước tính:** ${guideline.estimated_time}\n\n`;
  markdown += `**Số bước:** ${sortedSteps.length}\n\n`;
  markdown += `---\n\n`;

  // Steps
  for (let i = 0; i < sortedSteps.length; i++) {
    const step = sortedSteps[i];
    markdown += `## Bước ${i + 1}: ${step.title}\n\n`;
    markdown += `**Mục tiêu:** ${step.goal}\n\n`;
    markdown += `${step.content}\n\n`;

    if (step.code) {
      markdown += `\`\`\`bash\n${step.code}\n\`\`\`\n\n`;
    }

    if (step.common_mistake) {
      markdown += `> ⚠️ **Lỗi thường gặp:** ${step.common_mistake}\n\n`;
    }
  }

  // Tags
  if (guideline.tags && guideline.tags.length > 0) {
    markdown += `---\n\n`;
    markdown += `**Tags:** ${guideline.tags.map(tag => `#${tag}`).join(' ')}\n\n`;
  }

  // Footer
  markdown += `---\n\n`;
  markdown += `*Generated by Content Creator Hub*\n`;

  return markdown;
}

/**
 * Export element to image
 */
export async function exportToImage(
  elementId: string,
  _filename: string,
  options: ImageOptions = {}
): Promise<Blob> {
  // Dynamic import to avoid SSR issues
  const html2canvas = (await import('html2canvas')).default;

  const {
    scale = 2,
    backgroundColor = '#ffffff',
    format = 'image/png',
    quality = 0.95,
  } = options;

  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with id "${elementId}" not found`);
  }

  // Capture element as canvas
  const canvas = await html2canvas(element, {
    scale,
    backgroundColor,
    logging: false,
    useCORS: true,
  });

  // Convert canvas to blob
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Failed to create image blob'));
        }
      },
      format,
      quality
    );
  });
}

/**
 * Download blob as file
 */
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Download text content as file
 */
export function downloadText(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  downloadBlob(blob, filename);
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}
