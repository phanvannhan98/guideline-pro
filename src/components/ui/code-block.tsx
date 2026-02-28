"use client";

import { useState } from "react";
import { Highlight, themes, type Language } from "prism-react-renderer";
import { Check, Copy, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
  className?: string;
}

// Supported languages by prism-react-renderer
const SUPPORTED_LANGUAGES: Language[] = [
  "markup", "html", "xml", "svg", "mathml", "ssml", "atom", "rss",
  "css", "clike", "javascript", "js", "jsx", "typescript", "ts", "tsx",
  "bash", "shell", "python", "py", "java", "c", "cpp", "csharp", "cs",
  "go", "rust", "ruby", "rb", "php", "swift", "kotlin", "scala",
  "sql", "json", "yaml", "yml", "markdown", "md", "diff", "docker",
  "graphql", "regex", "sass", "scss", "less", "makefile", "nginx",
  "objectivec", "perl", "powershell", "r", "scheme", "lisp",
];

// Language display names
const LANGUAGE_NAMES: Record<string, string> = {
  bash: "Bash",
  shell: "Shell",
  javascript: "JavaScript",
  js: "JavaScript",
  typescript: "TypeScript",
  ts: "TypeScript",
  jsx: "JSX",
  tsx: "TSX",
  python: "Python",
  py: "Python",
  json: "JSON",
  yaml: "YAML",
  yml: "YAML",
  sql: "SQL",
  html: "HTML",
  css: "CSS",
  scss: "SCSS",
  markdown: "Markdown",
  md: "Markdown",
  docker: "Dockerfile",
  nginx: "Nginx",
  go: "Go",
  rust: "Rust",
  java: "Java",
  cpp: "C++",
  c: "C",
  csharp: "C#",
  php: "PHP",
  ruby: "Ruby",
  swift: "Swift",
  kotlin: "Kotlin",
  diff: "Diff",
  graphql: "GraphQL",
  makefile: "Makefile",
};

// Auto-detect language from code content
function detectLanguage(code: string): Language {
  const trimmed = code.trim();
  const firstLine = trimmed.split("\n")[0].toLowerCase();
  const lines = trimmed.split("\n");

  // Check for shebang
  if (trimmed.startsWith("#!/bin/bash") || trimmed.startsWith("#!/bin/sh")) {
    return "bash";
  }
  if (trimmed.startsWith("#!/usr/bin/env python") || trimmed.startsWith("#!/usr/bin/python")) {
    return "python";
  }
  if (trimmed.startsWith("#!/usr/bin/env node")) {
    return "javascript";
  }

  // Dockerfile patterns - check early as they're distinctive
  if (/^(FROM|RUN|CMD|ENTRYPOINT|COPY|ADD|WORKDIR|ENV|EXPOSE|ARG|LABEL|USER|VOLUME)\s/i.test(trimmed)) {
    return "docker";
  }

  // JSON patterns - check early
  if ((trimmed.startsWith("{") && trimmed.endsWith("}")) ||
      (trimmed.startsWith("[") && trimmed.endsWith("]"))) {
    try {
      JSON.parse(trimmed);
      return "json";
    } catch {
      // Not valid JSON, might be JS object
    }
  }

  // YAML patterns - check BEFORE bash to avoid false positives
  // YAML has key: value patterns without braces, and often uses indentation
  if (!trimmed.includes("{") && !trimmed.includes("=>") && !trimmed.startsWith("$")) {
    const yamlLines = lines.filter(l =>
      /^\s*[\w_-]+:\s/.test(l) || // key: value
      /^\s*-\s/.test(l) ||         // list item
      /^\s*#/.test(l)              // comment
    ).length;
    // If more than 40% of lines look like YAML, it's probably YAML
    if (yamlLines >= lines.length * 0.4 && yamlLines >= 2) {
      return "yaml";
    }
    // Also check for common YAML top-level keys
    if (/^(version|services|name|apiVersion|kind|metadata|spec|data|env|volumes|ports|image|container_name|depends_on|networks|build|command|environment|restart|deploy|labels|healthcheck):\s/i.test(trimmed)) {
      return "yaml";
    }
  }

  // SQL patterns
  if (/^(SELECT|INSERT\s+INTO|UPDATE|DELETE\s+FROM|CREATE\s+(TABLE|DATABASE|INDEX)|DROP|ALTER|TRUNCATE|GRANT|REVOKE)\s/i.test(trimmed)) {
    return "sql";
  }

  // Shell/Bash patterns - check for common commands
  const bashCommands = [
    "sudo", "apt", "apt-get", "yum", "dnf", "brew", "pacman",
    "npm", "npx", "yarn", "pnpm", "bun",
    "docker", "docker-compose", "kubectl", "helm",
    "git", "gh",
    "cd", "ls", "pwd", "mkdir", "rm", "cp", "mv", "touch", "chmod", "chown",
    "cat", "echo", "grep", "awk", "sed", "find", "xargs",
    "curl", "wget", "ssh", "scp", "rsync",
    "systemctl", "service", "journalctl",
    "pip", "pip3", "python", "python3",
    "node", "deno",
    "export", "source", "alias", "unset",
    "tar", "zip", "unzip", "gzip",
    "make", "cmake", "gcc", "g++",
    "ufw", "iptables", "nginx", "apache2",
  ];

  const firstWord = trimmed.split(/\s+/)[0].replace(/^[$#]/, "");
  if (bashCommands.includes(firstWord)) {
    return "bash";
  }

  // Commands starting with $ or # (shell prompt)
  if (/^[$#]\s/.test(trimmed)) {
    return "bash";
  }

  // Contains && or || or | pipe (common in shell)
  if (/\s&&\s|\s\|\|\s|\s\|\s/.test(trimmed) && !trimmed.includes("=>")) {
    return "bash";
  }

  // JavaScript/TypeScript patterns
  if (/^(import\s+.*\s+from\s+['"]|export\s+(default\s+)?(function|class|const|let|var|interface|type))/.test(trimmed)) {
    if (/:\s*(string|number|boolean|any|void|never|unknown)\b/.test(trimmed) ||
        /interface\s+\w+/.test(trimmed) ||
        /<\w+>/.test(trimmed)) {
      return "typescript";
    }
    return "javascript";
  }

  if (/^(const|let|var|function|class)\s+\w+/.test(trimmed)) {
    if (/:\s*(string|number|boolean|any|void)\b/.test(trimmed)) {
      return "typescript";
    }
    return "javascript";
  }

  // JSX/TSX patterns
  if (/<[A-Z]\w*[\s/>]/.test(trimmed) && /\{/.test(trimmed)) {
    if (/:\s*(React\.|FC|Props|string|number)/.test(trimmed)) {
      return "tsx";
    }
    return "jsx";
  }

  // Python patterns
  if (/^(def\s+\w+\s*\(|class\s+\w+[:\(]|from\s+\w+\s+import|import\s+\w+)/.test(trimmed)) {
    return "python";
  }
  if (/^\s*(if|for|while|with|try|except|finally|async\s+def|await)\s/.test(trimmed) &&
      /:$/.test(firstLine)) {
    return "python";
  }

  // HTML patterns
  if (/^<!DOCTYPE\s+html/i.test(trimmed) || /^<html[\s>]/i.test(trimmed)) {
    return "markup";
  }
  if (/^<[a-z]+[\s>]/i.test(trimmed) && /<\/[a-z]+>$/i.test(trimmed)) {
    return "markup";
  }

  // CSS patterns
  if (/^([.#@][\w-]+|[\w-]+)\s*\{[\s\S]*\}/.test(trimmed)) {
    return "css";
  }

  // Go patterns
  if (/^(package\s+\w+|func\s+\w+|import\s+\()/.test(trimmed)) {
    return "go";
  }

  // Rust patterns
  if (/^(fn\s+\w+|use\s+\w+|impl\s+|struct\s+|enum\s+|pub\s+(fn|struct|enum|mod))/.test(trimmed)) {
    return "rust";
  }

  // Java patterns
  if (/^(public\s+class|private\s+|protected\s+|package\s+\w+;)/.test(trimmed)) {
    return "java";
  }

  // Default to bash for short commands, javascript for longer code
  if (lines.length <= 3 && !trimmed.includes("function") && !trimmed.includes("const ")) {
    return "bash";
  }

  return "bash";
}

// Map common aliases to prism language names
function mapLanguage(lang: string): Language {
  const langMap: Record<string, Language> = {
    sh: "bash",
    shell: "bash",
    zsh: "bash",
    console: "bash",
    terminal: "bash",
    cmd: "bash",
    js: "javascript",
    ts: "typescript",
    py: "python",
    rb: "ruby",
    yml: "yaml",
    md: "markdown",
    dockerfile: "docker",
    htm: "markup",
    html: "markup",
    xml: "markup",
    vue: "markup",
    svelte: "markup",
  };

  const mapped = langMap[lang.toLowerCase()];
  if (mapped) return mapped;

  // Check if it's a supported language
  if (SUPPORTED_LANGUAGES.includes(lang.toLowerCase() as Language)) {
    return lang.toLowerCase() as Language;
  }

  return "bash";
}

function getDisplayName(lang: string): string {
  return LANGUAGE_NAMES[lang] || lang.toUpperCase();
}

export function CodeBlock({
  code,
  language,
  showLineNumbers = false,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const detectedLang = language ? mapLanguage(language) : detectLanguage(code);
  const displayName = getDisplayName(detectedLang);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("relative group rounded-xl overflow-hidden border border-gray-700/50 shadow-lg", className)}>
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-800 border-b border-gray-700/50">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-gray-500" />
          <span className="text-xs font-medium text-gray-400">
            {displayName}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className={cn(
            "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all",
            copied
              ? "bg-green-500/20 text-green-400"
              : "bg-gray-700/50 text-gray-400 hover:bg-gray-600 hover:text-white"
          )}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Đã copy!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </button>
      </div>

      {/* Code content */}
      <Highlight theme={themes.nightOwl} code={code.trim()} language={detectedLang}>
        {({ className: preClassName, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={cn(
              preClassName,
              "py-4 px-4 overflow-x-auto text-sm leading-relaxed m-0"
            )}
            style={{ ...style, margin: 0 }}
          >
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })} className="table-row">
                {showLineNumbers && (
                  <span className="table-cell pr-4 text-gray-500 text-right select-none w-8 opacity-50">
                    {i + 1}
                  </span>
                )}
                <span className="table-cell">
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </span>
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
