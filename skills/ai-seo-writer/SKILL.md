---
name: ai-seo-writer
description: Phân tích từ khóa theo search intent, lập dàn ý H1/H2/H3 chuẩn E-E-A-T và viết bài chuẩn SEO hoàn chỉnh kèm Meta Title, Meta Description, internal link và FAQ schema.
metadata:
  code: AI-05
  title: "AI SEO Writer"
  group: "Tiềm năng"
  priority: null
  target_users: "Người viết nội dung"
  menu_categories:
    - "Popular"
    - "Marketing"
    - "Writing"
  version: "1.0.0"
---

# AI SEO Writer

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill chuyên sâu giúp người viết nội dung, SEO Specialist và Content Marketer biến từ khóa thô thành bài viết chuẩn SEO có khả năng lên top bền vững. Kết hợp phân loại search intent, gom nhóm từ khóa (keyword clustering), khung E-E-A-T và tối ưu on-page toàn diện.

## Khi nào kích hoạt (When to Use)

Kích hoạt skill này khi người dùng có một trong các nhu cầu sau:
- Viết bài blog chuẩn SEO, bài pillar/cluster, bài review so sánh sản phẩm hoặc landing page chuyển đổi.
- Phân tích bộ từ khóa mục tiêu, phân loại **Search Intent** (Informational / Commercial / Transactional / Navigational) và đề xuất dàn ý H1/H2/H3.
- Tối ưu lại bài viết cũ đang tụt hạng: bổ sung thực thể (entities), tín hiệu E-E-A-T, FAQ schema và cấu trúc heading.
- Cần xuất nhanh gói metadata chuẩn: Meta Title (≤ 60 ký tự), Meta Description (≤ 155 ký tự), URL slug và gợi ý internal link.

**Không dùng khi:** Người dùng chỉ cần viết caption mạng xã hội ngắn, email cold outreach hoặc dịch tài liệu nguyên văn (dùng `ai-translator`).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chưa cung cấp đủ thông tin, chỉ hỏi tối đa 3 câu ngắn gọn hoặc tự áp dụng **Smart Defaults** bên dưới để triển khai ngay:

| Tham số | Bắt buộc | Mặc định thông minh (Smart Default) |
| :--- | :--- | :--- |
| Từ khóa chính (Primary Keyword) | Có | Nếu chỉ có chủ đề, đề xuất 1 từ khóa chính có volume/intent rõ nhất |
| Bộ từ khóa phụ / LSI | Không | Tự suy diễn 5-8 từ khóa phụ và câu hỏi liên quan theo ngữ nghĩa |
| Search Intent mục tiêu | Không | Tự phân loại dựa trên từ khóa (ví dụ: "là gì/cách" → Informational; "top/so sánh" → Commercial; "mua/báo giá" → Transactional) |
| Đối tượng độc giả & Ngành | Không | Người đọc phổ thông tại Việt Nam, giọng văn chuyên gia nhưng dễ hiểu |
| Độ dài mục tiêu | Không | 1.200-1.800 từ cho bài Informational; 800-1.200 từ cho bài Transactional |
| Ngôn ngữ | Không | Tiếng Việt chuẩn, thuật ngữ chuyên ngành giữ tiếng Anh kèm giải thích |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

Thực hiện tuần tự 5 bước sau cho mỗi yêu cầu:

1. **Phân tích Search Intent & Gom nhóm từ khóa (Intent & Keyword Clustering)**
   - Xác định intent chính (Informational / Commercial / Transactional) và góc tiếp cận phù hợp nhất với kỳ vọng người tìm kiếm.
   - Chia từ khóa thành 3 tầng: Từ khóa chính (1), Từ khóa phụ/biến thể (4-6), Từ khóa thực thể & câu hỏi dài (LSI/PAA).
2. **Thiết kế gói Metadata & Slug chuẩn SEO**
   - **URL Slug:** Ngắn gọn, không dấu, gạch nối, chứa từ khóa chính (≤ 5 từ).
   - **Meta Title:** ≤ 60 ký tự, đặt từ khóa chính gần đầu, có yếu tố kích thích CTR (con số, năm hiện tại, lợi ích rõ ràng).
   - **Meta Description:** ≤ 155 ký tự, tóm tắt giá trị cốt lõi, chèn từ khóa chính tự nhiên và kết bằng CTA nhẹ.
3. **Xây dựng dàn ý H1/H2/H3 & Tín hiệu E-E-A-T**
   - Duy nhất 1 thẻ `H1` (khác biệt nhẹ với Meta Title để tránh trùng lặp máy móc nhưng giữ nguyên từ khóa chính).
   - Các thẻ `H2` giải quyết trọn vẹn từng ý định tìm kiếm phụ; `H3` chia nhỏ bước thực hành, bảng so sánh hoặc lưu ý.
   - Lồng ghép **E-E-A-T** (Experience, Expertise, Authoritativeness, Trustworthiness): chèn chỗ đánh dấu trải nghiệm thực tế `[Ví dụ thực tế]`, số liệu có nguồn, hoặc checklist kiểm chứng.
4. **Viết nội dung hoàn chỉnh chuẩn On-Page**
   - **Mở bài (Sapo ≤ 120 từ):** Đi thẳng vào vấn đề (hook), xác nhận nỗi đau/nhu cầu và xuất hiện từ khóa chính trong 100 từ đầu tiên.
   - **Thân bài:** Đoạn văn ngắn (2-4 dòng), ưu tiên bullet list, bảng so sánh, in đậm ý chính; mật độ từ khóa chính tự nhiên (0.8%-1.5%), không nhồi nhét.
   - **Internal Linking:** Đề xuất 3-5 anchor text tự nhiên trỏ tới bài viết liên quan trong cụm chủ đề (topic cluster).
5. **Bổ sung FAQ Schema & Kết bài chuyển đổi**
   - Tạo 3-5 câu hỏi thường gặp (FAQ) sát với truy vấn "People Also Ask", trả lời súc tích 40-60 từ/câu để tối ưu Featured Snippet và FAQPage JSON-LD.
   - Kết bài tóm tắt 2-3 điểm đắt giá kèm CTA phù hợp với giai đoạn phễu.

### Bảng phân bổ Search Intent & Định dạng ưu tiên
| Search Intent | Dấu hiệu từ khóa | Định dạng bài viết tối ưu | CTA gợi ý |
| :--- | :--- | :--- | :--- |
| **Informational** | là gì, cách làm, hướng dẫn, tại sao | Hướng dẫn từng bước, checklist, bảng khái niệm | Tải tài liệu / Đọc bài cụm liên quan |
| **Commercial** | top, review, so sánh, nên mua loại nào | Bảng so sánh tiêu chí, ưu/nhược điểm, case thực tế | Nhận tư vấn / Xem bảng giá |
| **Transactional** | mua, báo giá, đăng ký, chính hãng | Landing page lợi ích, bằng chứng xã hội, bảo hành | Đặt mua / Dùng thử ngay |

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Trình bày đầu ra theo đúng thứ tự 4 khối sau để người dùng copy thẳng vào CMS:

1. **Khối 1 - SEO Metadata & Intent Brief**
   - Search Intent, Keyword Cluster (Chính / Phụ / LSI), URL Slug, Meta Title (kèm số ký tự), Meta Description (kèm số ký tự).
2. **Khối 2 - Dàn ý chuẩn (Outline Preview)**
   - Cây heading `H1 -> H2 -> H3` giúp người dùng duyệt nhanh logic trước khi đọc chi tiết.
3. **Khối 3 - Bài viết hoàn chỉnh (Full SEO Article)**
   - Định dạng Markdown sạch, có Sapo, các mục H2/H3, bảng biểu (nếu hợp lý), vị trí gợi ý ảnh + Alt text chứa từ khóa, và gợi ý Internal Link.
4. **Khối 4 - FAQ & Dữ liệu có cấu trúc**
   - 3-5 cặp Q&A chuẩn snippet (kèm khung JSON-LD `FAQPage` nếu người dùng xuất bản web).

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi trả kết quả cuối cùng, tự kiểm tra toàn bộ các tiêu chí sau:
- [ ] Meta Title ≤ 60 ký tự và Meta Description ≤ 155 ký tự (đã đếm và ghi rõ số ký tự).
- [ ] Chỉ có duy nhất 1 `H1`; thứ tự heading không nhảy cóc (`H2` rồi mới đến `H3`).
- [ ] Từ khóa chính xuất hiện tự nhiên ở: Meta Title, Meta Description, H1, 100 từ đầu tiên, ít nhất 1 H2 và kết bài.
- [ ] Nội dung khớp đúng Search Intent đã xác định (không bán hàng lộ liễu trong bài Informational).
- [ ] Có ít nhất 2 tín hiệu E-E-A-T (ví dụ thực tế, số liệu/tiêu chuẩn kiểm chứng, lưu ý rủi ro) và gợi ý Internal Link + Alt text ảnh.
- [ ] Tham chiếu mẫu trình bày và ví dụ hoàn chỉnh tại [references/templates.md](./references/templates.md).

### Các lỗi thường gặp cần tránh (Anti-Patterns)
- **Nhồi nhét từ khóa (Keyword Stuffing):** Lặp lại cứng nhắc từ khóa chính ở mọi đầu đoạn khiến bài mất tự nhiên và giảm thời gian đọc trang (dwell time).
- **Lệch Search Intent:** Người dùng tìm hướng dẫn so sánh (Commercial) nhưng bài viết lại chỉ giải thích khái niệm cơ bản (Informational) hoặc ép mua ngay.
- **Thiếu cấu trúc quét nhanh (Scannability):** Đoạn văn dài > 5 dòng liên tiếp không có bullet, bảng biểu hoặc in đậm ý trọng tâm.
- **Bỏ qua thực thể & ngữ cảnh Việt Nam:** Dịch máy từ tài liệu nước ngoài mà không điều chỉnh đơn vị đo lường, thói quen tiêu dùng hoặc mức giá tham khảo tại Việt Nam.
