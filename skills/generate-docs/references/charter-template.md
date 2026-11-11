# PROJECT CHARTER Template

Cấu trúc theo chuẩn FDVC-S03 (`sdlc/01-plan/PROJECT_CHARTER.md`), 9 mục. Charter xác định trách nhiệm và quyền hạn của dự án và các bên, thể hiện chuỗi **vấn đề → mục tiêu → giải pháp → lợi ích → nguồn lực**. Giữ mức tổng quát: chi tiết yêu cầu ở BRD, chi tiết kế hoạch ở BACKLOG.

Nhãn: **[S]** mọi quy mô, **[M]** từ cỡ vừa, **[L]** chỉ khi tiệm cận lớn. Độ dài tham khảo: S 1 trang (mỗi mục 1–3 dòng hoặc một bảng ngắn), M 2–3 trang, L 3–5 trang (bảng theo từng phase). Nguồn từng ô ở [mapping.md](mapping.md) §1.

````markdown
---
title: PROJECT CHARTER — [Tên sản phẩm]
version: 0.1
status: Draft — chờ phê duyệt
source_proposal: "PROPOSAL.md v1.0 — Verified [ngày] bởi [Technical Supporter]"
created: [YYYY-MM-DD]
updated: [YYYY-MM-DD]
standard: FDVC-S03
---

# PROJECT CHARTER — [Tên sản phẩm]

> Trưởng dự án: [...] | Sponsor: [...] | Trạng thái: Draft / Approved

## 1. Vấn đề, hậu quả và cơ hội khắc phục của tổ chức thụ hưởng [S]
- **Tổ chức thụ hưởng:** [một câu]

| ID | Vấn đề | Hậu quả (định lượng) | Cơ hội khắc phục |
|---|---|---|---|
| PP-01 | [...] | [...] | [...] |

## 2. Mục tiêu của dự án [S]
| ID | Mục tiêu | MOV: hiện tại → mục tiêu | Thời điểm đo | Nguồn số liệu | Giải quyết |
|---|---|---|---|---|---|
| BO-01 | [...] | [...] | [...] | [...] / [Chưa xác nhận] | PP-01 |

## 3. Yêu cầu đối với sản phẩm của dự án [S]
| Trong phạm vi | Ngoài phạm vi |
|---|---|
| REQ-01 [mô tả ngắn] | [...] |

- **Yêu cầu chức năng chính:** [nhóm chức năng + REQ-xx; chi tiết ở BRD §2.3]
- **Yêu cầu chất lượng:** [đo được; chi tiết ở BRD Phần 4]
- **Ràng buộc:** [công nghệ chuẩn công ty, pháp lý, thời hạn, ngân sách]
- **Phase sau:** [REQ-xx] [M]

## 4. Phương pháp giải quyết yêu cầu [S]
- **Giải pháp:** [2–3 câu]
- **Phương án đã cân nhắc:** [M] (S: một dòng "Phương án chọn: …, lý do …")

| Yêu cầu | Phương án | Lý do chọn / loại |
|---|---|---|

- **Phương pháp triển khai:** phát triển lặp theo phase; mỗi chức năng làm theo use case, nghiệm thu theo acceptance criteria; [NN%] làm được bằng vibecode, phần còn lại do [...]
- **Đánh giá khả thi:**

| Khía cạnh | Phía tổ chức thụ hưởng | Phía dự án | Đánh giá |
|---|---|---|---|
| Kinh tế | | | |
| Vận hành | | | |
| Kỹ thuật | | | |
| Kế hoạch | | | |
| Chính trị – xã hội (gồm pháp lý) | | | |
| **Kết luận** | | | **Triển khai được** — điều kiện: [...] |

## 5. Giả định và phụ thuộc của phương pháp [S]
| ID | Giả định / phụ thuộc | Loại | Rủi ro nếu sai hoặc trễ | Biện pháp | Người theo dõi |
|---|---|---|---|---|---|
| A-01 | [...] | Giả định | [...] | [...] | [...] |
| DP-01 | [...] | Phụ thuộc | [...] | [...] | [...] |

## 6. Các chuyển giao và mốc chuyển giao [S]
| ID | Chuyển giao | Mô tả | Người nhận | Tiêu chí nghiệm thu |
|---|---|---|---|---|
| DL-01 | Bộ tài liệu thống nhất | PROJECT_CHARTER, BRD | Sponsor, Product Owner | Hai bên phê duyệt |
| DL-02 | Phase 1 | [FR-001…] | [...] | Mọi AC của FR P0 đạt; UAT đạt với từng vai trò |

| Mốc | Chuyển giao | Ngày dự kiến | Điều kiện qua mốc |
|---|---|---|---|
| M1 Thống nhất | DL-01 | [...] / [Chưa xác nhận] | Charter, BRD Approved |
| M2 Thiết kế | SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG | [...] | Technical Supporter xác nhận |
| M3 Phát hành Phase 1 | DL-02 | [...] | UAT đạt, không còn lỗi mức Cao |
| M4 Đo kết quả | Báo cáo MOV | [...] | Có số liệu BO-xx |

## 7. Lợi ích từ các chuyển giao [S]
| Chuyển giao | Lợi ích | Định lượng | Mục tiêu | Ghi nhận khi |
|---|---|---|---|---|

- **Chi phí – lợi ích:** [chi phí xây dựng; lợi ích ròng/tháng; thu hồi N tháng] / [Chưa xác nhận — thiếu đơn giá]

## 8. Nguồn lực và nơi cấp nguồn lực [S]
| Nguồn lực | Chi tiết | Khối lượng / chi phí | Nơi cấp | Người duyệt |
|---|---|---|---|---|
| Nhân sự | [...] | [...] | [...] | [...] |
| Hạ tầng | Coolify, PostgreSQL, RustFS, Fado SSO | [...] | Hạ tầng công ty | [...] |
| Ngân sách | [...] / [Chưa xác nhận] | | [...] | [...] |

## 9. Vai trò và trách nhiệm của stakeholders [S]
| Vai trò | Họ tên | Nhiệm vụ | Quyền hạn |
|---|---|---|---|
| Sponsor | [...] | Cấp nguồn lực, gỡ vướng | Phê duyệt charter, phạm vi, ngân sách; nghiệm thu cuối |
| Trưởng dự án | [...] | Xem bên dưới | Xem bên dưới |
| Product Owner (người yêu cầu) | [...] | Nghiệp vụ, ưu tiên, thử, nghiệm thu từng chức năng | Quyết định nghiệp vụ |
| Technical Supporter | [...] | Thẩm định, rà thiết kế, bảo mật, hỗ trợ hạng mục khó | Quyết định kỹ thuật, phát hành |

**Trưởng dự án — [họ tên]:**
- **Nhiệm vụ:** giữ kế hoạch §6; điều phối các bên; theo dõi tiến độ, rủi ro §5; kiểm soát thay đổi yêu cầu theo PROPOSAL §3.3; báo cáo Sponsor ở mỗi mốc.
- **Quyền hạn:** phân công trong dự án; duyệt thay đổi Nhỏ, Vừa; đề xuất thay đổi phạm vi, mốc, nguồn lực lên Sponsor; tạm dừng chuyển giao chưa đạt tiêu chí.

## Phê duyệt
| Họ tên | Vai trò | Chữ ký | Ngày |
|---|---|---|---|
| [...] | Sponsor | | |
| [...] | Trưởng dự án | | |
| [...] | Technical Supporter | | |

| Phiên bản | Ngày | Người sửa | Nội dung |
|---|---|---|---|
| 0.1 | [YYYY-MM-DD] | generate-docs | Bản Draft, sinh từ PROPOSAL v[1.0] |
````

## Ghi chú điền

- **Không thêm nội dung mới.** Charter tổng hợp lại PROPOSAL; điều PROPOSAL chưa có (tên Sponsor, ngân sách, ngày mốc) ghi `[Chưa xác nhận]` và đưa vào danh sách cần duyệt khi bàn giao, không tự đặt.
- **Trưởng dự án** mặc định là người yêu cầu hoặc trưởng bộ phận của họ `[Giả định]`; dự án L nhiều bộ phận thường do Technical Supporter hoặc PM đảm nhận. Hỏi nếu PROPOSAL §3.1 không ghi.
- **§5** là danh mục rủi ro của dự án: gom giả định (PROPOSAL §2.3), điều kiện của yêu cầu "Khả thi có điều kiện" (PROPOSAL §1.4) và phụ thuộc bên ngoài (SSO client, dữ liệu cũ, tài liệu API).
- **§6 tiêu chí nghiệm thu** lấy từ PROPOSAL §3.4 và §3.6; tham chiếu AC của BRD, không chép lại từng AC.
- **§7** chỉ ghi lợi ích có căn cứ từ BO-xx; lợi ích định tính ghi ngắn.
- **Quy mô S:** gộp §7 vào một câu nếu không có số; §8 một dòng nhân sự và hạ tầng chuẩn; §9 bỏ dòng Sponsor nếu người yêu cầu cũng là người duyệt (ghi rõ "Người yêu cầu kiêm Sponsor").
