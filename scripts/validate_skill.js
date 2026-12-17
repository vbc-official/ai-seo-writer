#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
