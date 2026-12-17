import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-seo-writer",
  "title": "AI SEO Writer - Analyze keywords and write SEO-optimized articles | Phân tích từ khóa và viết bài chuẩn SEO",
  "description": "Analyze keywords and write SEO-optimized articles. Phân tích từ khóa và viết bài chuẩn SEO. Target: Content Writers / Người viết nội dung.",
  "prompts": [
    "Viết bài blog chuẩn SEO, bài pillar/cluster, bài review so sánh sản phẩm hoặc landing page chuyển đổi",
    "Phân tích bộ từ khóa mục tiêu, phân loại Search Intent (Informational / Commercial / Transactional / Navigational) và đề xuất dàn ý H1/H2/H3",
    "Tối ưu lại bài viết cũ đang tụt hạng: bổ sung thực thể (entities), tín hiệu E-E-A-T, FAQ schema và cấu trúc heading"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
