# AI SEO Writer

> **EN:** Analyze keywords and write SEO-optimized articles | **VI:** Phân tích từ khóa và viết bài chuẩn SEO
> **Target Users / Đối tượng:** Content Writers / Người viết nội dung | **Group:** Tiềm năng | **Categories:** `Popular, Marketing, Writing`

Analyze keywords and write SEO-optimized articles. Phân tích từ khóa và viết bài chuẩn SEO.

---

## When to Use / Khi nào sử dụng

- Viết bài blog chuẩn SEO, bài pillar/cluster, bài review so sánh sản phẩm hoặc landing page chuyển đổi.
- Phân tích bộ từ khóa mục tiêu, phân loại **Search Intent** (Informational / Commercial / Transactional / Navigational) và đề xuất dàn ý H1/H2/H3.
- Tối ưu lại bài viết cũ đang tụt hạng: bổ sung thực thể (entities), tín hiệu E-E-A-T, FAQ schema và cấu trúc heading.
- Cần xuất nhanh gói metadata chuẩn: Meta Title (≤ 60 ký tự), Meta Description (≤ 155 ký tự), URL slug và gợi ý internal link.

## Workflow / Quy trình thực hiện

1. Bảng phân bổ Search Intent & Định dạng ưu tiên

## Inside This Skill / Tài liệu bên trong

- [skills/ai-seo-writer/SKILL.md](./skills/ai-seo-writer/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-seo-writer/references/templates.md](./skills/ai-seo-writer/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-seo-writer.git
```

### Antigravity (Plugin)
Copy `ai-seo-writer/` into your plugins directory / Chép thư mục `ai-seo-writer/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-seo-writer\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-seo-writer/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-seo-writer/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-seo-writer/SKILL.md` and bilingual templates in `skills/ai-seo-writer/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Viết bài blog chuẩn SEO, bài pillar/cluster, bài review so sánh sản phẩm hoặc landing page chuyển đổi"*
- *"Phân tích bộ từ khóa mục tiêu, phân loại Search Intent (Informational / Commercial / Transactional / Navigational) và đề xuất dàn ý H1/H2/H3"*
- *"Tối ưu lại bài viết cũ đang tụt hạng: bổ sung thực thể (entities), tín hiệu E-E-A-T, FAQ schema và cấu trúc heading"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
