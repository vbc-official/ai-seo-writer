#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-seo-writer"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Viết bài blog chuẩn SEO, bài pillar/cluster, bài review so sánh sản phẩm hoặc landing page chuyển đổi"
  printf '%s\n' "2. Phân tích bộ từ khóa mục tiêu, phân loại Search Intent (Informational / Commercial / Transactional / Navigational) và đề xuất dàn ý H1/H2/H3"
  printf '%s\n' "3. Tối ưu lại bài viết cũ đang tụt hạng: bổ sung thực thể (entities), tín hiệu E-E-A-T, FAQ schema và cấu trúc heading"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
