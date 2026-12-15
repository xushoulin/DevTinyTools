import { promises as fs } from "node:fs";
import path from "node:path";

export const HERMES_AUDIT_RULES = {
  UNPINNED_GIT_REF: {
    severity: "high",
    title: "Unpinned git reference",
    message:
      "A mutable git ref is used. Pin the dependency to a full 40-character commit SHA so the installed code cannot change silently.",
  },
  PATH_TRAVERSAL: {
    severity: "high",
    title: "Possible path traversal",
    message:
      "The file contains a path outside the skill or plugin workspace. Resolve paths against the package root and reject '..' segments.",
  },
  DANGEROUS_SHELL: {
    severity: "critical",
    title: "Dangerous shell command",
    message:
      "The file contains a shell pattern that can download and execute code or delete broad paths. Use an explicit installer with checksum verification instead.",
  },
  OVERBROAD_PERMISSION: {
    severity: "medium",
    title: "Overbroad permission",
    message:
      "A wildcard or all-permissions grant was found. Request only the capabilities the skill actually needs.",
  },
};

const SCANNABLE_EXTENSIONS = new Set([
  ".json",
  ".md",
  ".mjs",
  ".js",
  ".cjs",
  ".ts",
  ".tsx",
  ".yml",
  ".yaml",
  ".py",
]);

const IGNORED_DIRECTORIES = new Set([
  ".git",
  ".next",
  "node_modules",
  "dist",
  "build",
  "coverage",
]);

const FULL_SHA = /^[a-f0-9]{40}$/i;

function excerpt(text, max = 160) {
  const compact = text.replace(/\s+/g, " ").trim();
  return compact.length > max ? `${compact.slice(0, max)}…` : compact;
}

function isMutableRefValue(value) {
  const trimmed = value.trim().replace(/^["']|["']$/g, "");
  return (
    /^(?:main|master|dev|develop|latest|HEAD)$/i.test(trimmed) &&
    !FULL_SHA.test(trimmed)
  );
}

function auditLine(filePath, line, lineIndex) {
  const findings = [];
  const add = (rule) => {
    const meta = HERMES_AUDIT_RULES[rule];
    findings.push({
      rule,
      severity: meta.severity,
      file: filePath,
      line: lineIndex + 1,
      title: meta.title,
      message: meta.message,
      excerpt: excerpt(line),
    });
  };

  const mutableRefPatterns = [
    /(?:github\.com\/[\w.-]+\/[\w.-]+|[\w.-]+\/[\w.-]+)@(?:main|master|dev|develop|latest|HEAD)\b/i,
    /refs\/heads\//i,
    /["']?(?:repo|ref|branch|revision|commit|source|tag)["']?\s*[:=]\s*["']?(?:main|master|dev|develop|latest|HEAD)["']?/i,
    /git\+https?:\/\/[^\s"']+\/(?:main|master|dev|develop|latest)(?:[?#"]|$)/i,
  ];

  if (mutableRefPatterns.some((pattern) => pattern.test(line))) {
    add("UNPINNED_GIT_REF");
  }

  const pathPatterns = [
    /(?:\.\.[/\\])/,
    /%2e%2e/i,
    /(?:^|[\s"'`=(])[A-Za-z]:[\\/]/,
    /(?:^|[\s"'`=(])\/(?:etc|root|var|usr)\//,
  ];

  if (pathPatterns.some((pattern) => pattern.test(line))) {
    add("PATH_TRAVERSAL");
  }

  const shellPatterns = [
    /curl[^\n|]*\|\s*(?:ba)?sh\b/i,
    /wget[^\n|]*\|\s*(?:ba)?sh\b/i,
    /bash\s+-c\s+["']?\$\(/i,
    /\beval\s*\$\(/i,
    /\brm\s+-rf\s+(\/|~|\*)/i,
    /\bsudo\s+rm\s+-rf\b/i,
    /chmod\s+777\s+(\/|~|\*)/i,
    /\bnc\s+.*-e\b/i,
  ];

  if (shellPatterns.some((pattern) => pattern.test(line))) {
    add("DANGEROUS_SHELL");
  }

  const broadPermissionPatterns = [
    /["']permissions["']\s*:\s*["']\*["']/i,
    /["']all["']\s*:\s*true/i,
    /["'](?:allow|scope|network|fs)["']\s*:\s*\[?\s*["']\*["']/i,
    /\ballowed[-_]?capabilities\s*:\s*\*/i,
  ];

  if (broadPermissionPatterns.some((pattern) => pattern.test(line))) {
    add("OVERBROAD_PERMISSION");
  }

  return findings;
}

export function auditText(filePath, text) {
  return text
    .split(/\r?\n/)
    .flatMap((line, index) => auditLine(filePath, line, index));
}

async function collectFiles(target) {
  const stat = await fs.stat(target);
  if (stat.isFile()) return [target];

  const files = [];

  async function walk(directory) {
    const entries = await fs.readdir(directory, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        if (!IGNORED_DIRECTORIES.has(entry.name)) await walk(fullPath);
        continue;
      }
      if (!entry.isFile()) continue;
      if (!SCANNABLE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) continue;
      files.push(fullPath);
    }
  }

  await walk(target);
  return files.sort();
}

export async function auditPath(target) {
  const files = await collectFiles(target);
  const findings = [];

  for (const file of files) {
    const text = await fs.readFile(file, "utf8");
    findings.push(...auditText(file, text));
  }

  return findings;
}

export function formatTextReport(findings) {
  if (findings.length === 0) {
    return "hermes-audit: no issues found";
  }

  const lines = [`hermes-audit: ${findings.length} finding${findings.length === 1 ? "" : "s"}`];
  for (const finding of findings) {
    lines.push(
      `[${finding.severity}] ${finding.rule} ${finding.file}:${finding.line}`,
      `  ${finding.title}`,
      `  ${finding.message}`,
      `  > ${finding.excerpt}`,
    );
  }
  return lines.join("\n");
}

export function shouldFail(findings, minimum = "high") {
  const ranks = {
    low: 1,
    medium: 2,
    high: 3,
    critical: 4,
  };
  return findings.some((finding) => ranks[finding.severity] >= ranks[minimum]);
}

export function isMutableLicenseRef(value) {
  return isMutableRefValue(value);
}
