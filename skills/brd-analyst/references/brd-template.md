# BRD Template

Cấu trúc BRD theo ba quy mô. Mỗi mục có nhãn: **[S]** có ở mọi quy mô, **[M]** từ cỡ vừa, **[L]** chỉ khi tiệm cận lớn. Mục không áp dụng thì **bỏ hẳn** (giữ nguyên số mục của các phần còn lại để ID không lệch), đừng để mục trống. Dự án S thường dài 1–3 trang, M 4–8 trang, L 8–15 trang.

Giữ nguyên số mục và heading: chúng được dùng để map sang `SPEC.md` và để đối chiếu với sản phẩm thật sau khi deploy.

## Mục lục
- Template
- Ghi chú điền từng mục
- Ví dụ BRD quy mô S rút gọn

---

## Template

````markdown
---
title: BRD — [Tên sản phẩm]
version: 0.1
status: Draft — chờ review
scale: S | M | L
feasibility: NN% · Xanh | Vàng | Đỏ
requester: [Tên — email]
created: [YYYY-MM-DD]
updated: [YYYY-MM-DD]
---

# BRD — [Tên sản phẩm]

## 1. Thông tin chung [S]
- **Người yêu cầu:** [Tên — email]
- **Người duyệt / stakeholder chính:** [Tên, vai trò] hoặc [Chưa xác nhận]
- **Mốc thời gian mong muốn:** [...] hoặc [Chưa xác nhận]
- **Quy mô:** [S / M / L] — [một câu lý do, ví dụ: "8 chức năng, 3 vai trò, 1 tích hợp"]
- **Khả năng làm được bằng vibecode:** [NN%] ([Xanh / Vàng / Đỏ]) — Phase 1: [NN%] · Toàn bộ: [NN%] — [một câu lý do; chi tiết ở 7.1]

## 2. Tổng quan

### 2.1 Mục tiêu [S]
[Vấn đề cần giải quyết và giá trị mang lại. S: 2–3 câu. M, L: 3–5 câu. Chỉ dựa trên thông tin thật.]

### 2.2 Chỉ số thành công [S]
| Chỉ số | Hiện tại | Mục tiêu |
|---|---|---|
| [VD: thời gian tổng hợp báo cáo tuần] | [2 ngày] | [2 giờ] |

### 2.3 Người dùng [S]
| Nhóm người dùng | Số lượng | Việc chính | Mức quen công nghệ |
|---|---|---|---|

### 2.4 Hồ sơ dự án [S]
- **Phạm vi sử dụng:** Nội bộ / Bên ngoài
- **Loại sản phẩm:** Web / PWA / Tool
- **Loại hệ thống:** [VD: Quy trình phê duyệt + Báo cáo] [M]

### 2.5 Phạm vi [S]
- **Trong phạm vi:** [...]
- **Ngoài phạm vi:** [... — chỉ những gì user xác nhận không cần; quan trọng để AI không tự làm thêm]
- **Phase sau:** [...] (nếu có — phần lớn hoặc khó đặt ở đây và vẫn được phân tích, không đẩy ra ngoài phạm vi)

## 3. Quy trình hiện tại & vấn đề
> S: gộp 3.1–3.3 thành một đoạn ngắn. M, L: viết đủ ba mục.

### 3.1 Quy trình hiện tại [M]
[Từng bước: ai làm, dùng công cụ gì.]

### 3.2 Vấn đề & hạn chế [M]
[Từng vấn đề và ảnh hưởng thực tế, kèm số liệu nếu có.]

### 3.3 Kỳ vọng sau khi có hệ thống [M]
[Kết quả nghiệp vụ: cái gì thay đổi, tiết kiệm được gì. Không mô tả thao tác ở đây.]

## 4. Yêu cầu chức năng

### 4.1 Danh sách chức năng [S]
> L: chia theo module, mỗi module một bảng.

| ID | Chức năng | Mô tả (ai làm, dữ liệu gì, kết quả gì) | Ưu tiên | Phase |
|---|---|---|---|---|
| F-01 | [...] | [...] | P0 | 1 |

**Acceptance criteria (cho mọi chức năng P0):**
- **F-01:** [Điều kiện 1 — viết theo dạng "Khi …, thì …"]; [Điều kiện 2]

### 4.2 Luồng xử lý chính [M]
> S: chỉ ghi luồng quan trọng nhất.

**UC-01 — [Tên luồng]** (chức năng liên quan: F-01, F-02)
1. [...]
2. [...]
- *Ngoại lệ:* [bị từ chối, nhập sai, quá hạn...]

### 4.3 Phân quyền [S]
| Chức năng / hành động | [Role 1] | [Role 2] |
|---|---|---|
| F-01 [...] | ✅ | ❌ |

| Role | Xem được dữ liệu của |
|---|---|
| [Role 1] | Chỉ của mình / Của team / Toàn bộ |

### 4.4 Quy tắc nghiệp vụ [S]
| ID | Quy tắc | Ví dụ | Áp dụng cho |
|---|---|---|---|
| BR-01 | [VD: Đơn trên 10 triệu phải có quản lý duyệt] | [Đơn 12 triệu → chuyển "Chờ duyệt"] | F-03 |

**Trạng thái và chuyển trạng thái:** [Đối tượng: Nháp → Chờ duyệt → Đã duyệt / Từ chối; ai chuyển, điều kiện] [M]

### 4.5 Dữ liệu vào & ra [M]
> S: chỉ liệt kê dữ liệu chính và trường bắt buộc.

| Dữ liệu | Trường chính | Bắt buộc | Ràng buộc |
|---|---|---|---|

**Đầu ra:** [màn hình, báo cáo, xuất file]

### 4.6 Thông báo [M]
| Sự kiện | Người nhận | Kênh | Nội dung chính |
|---|---|---|---|

## 5. Ba quyết định nền tảng [S]
| Quyết định | Lựa chọn | Ghi chú |
|---|---|---|
| Lưu dữ liệu | Có / Không | |
| Đăng nhập | Fado SSO / Tự đăng ký / Không cần | |
| Lưu ảnh, tệp | Có (loại, dung lượng) / Không | |

## 6. Yêu cầu phi chức năng
> S: chỉ giữ bảng 6.0. M: 6.1–6.5. L: 6.1–6.5, mục 6.1 mỗi hệ thống một dòng chi tiết.

### 6.0 Tóm tắt [S]
| Hạng mục | Yêu cầu |
|---|---|
| Thiết bị | |
| Người dùng đồng thời | |
| Dữ liệu nhạy cảm | |
| Tích hợp | Không có / [tên hệ thống] |

### 6.1 Tích hợp hệ thống [M]
| Hệ thống | Mục đích | Dữ liệu | Chiều | Tần suất | Có API? | Đầu mối |
|---|---|---|---|---|---|---|

### 6.2 Bảo mật & nhật ký [M]
### 6.3 Hiệu năng & mở rộng [M]
### 6.4 Khả năng sử dụng (ngôn ngữ, thiết bị, UX đặc biệt) [M]
### 6.5 Dữ liệu cũ, sao lưu & lưu trữ [M]

## 7. Ước lượng, rủi ro, giả định

### 7.0 Đánh giá khả thi: pháp lý & giá trị dự án [S]
> Theo references/feasibility.md §0–1. S: mỗi dòng SWOT 1 ý, thu hồi vốn một dòng. M, L: đủ bảng.

- **Gate pháp lý:** Đạt — [một câu: mục đích hợp pháp, dữ liệu xử lý có căn cứ] (BRD chỉ được ghi khi Đạt)
- **Vai trò & MOV:**

| Vấn đề | Cải tiến | Chỉ số MOV | Hiện tại → Mục tiêu | Đo khi nào | Chuyển giao & deadline |
|---|---|---|---|---|---|
| [từ 3.2] | [từ 3.3] | [từ 2.2] | [2 ngày → 2 giờ] | [sau 1 tháng chạy thật] | [Phase 1 — ngày] hoặc [Chưa xác nhận] |

- **SWOT** (mỗi ý kèm căn cứ trong ngoặc):

| | Nội dung |
|---|---|
| S — Điểm mạnh | [...] ([căn cứ]) |
| W — Điểm yếu | [...] ([căn cứ]) |
| O — Cơ hội, lợi ích quy đổi | [giờ tiết kiệm / tháng, sai sót giảm…] |
| T — Chi phí, thời gian, độ phức tạp, rủi ro | [công sức từ 7.1, rủi ro từ 7.2] |

- **Mức hữu dụng:** [Cao / Trung bình / Thấp] — [lý do theo quy tắc]
- **Thu hồi vốn:** [N tháng — Nhanh / Trung bình / Chậm] hoặc [Chưa xác nhận — cần đơn giá từ Supporter]; ghi phép tính nếu có số

### 7.1 Ước lượng sơ bộ & khả năng làm được [S]
[Theo references/estimation.md và references/feasibility.md. Bảng breakdown có cột Mức (A–E) và % vibecode làm được; dòng tổng Phase 1 và Toàn bộ phạm vi; mức tự tin; câu nhắc ước tính.]

- **Phần vibecode làm được:** [...]
- **Phần cần Technical Supporter / đội phát triển:** [hạng mục — ai làm] hoặc "Không có"
- **Cách nâng khả năng:** [1–3 đề xuất kèm % sau khi đổi] hoặc "Không cần"

### 7.2 Rủi ro & hướng xử lý [M]
| Rủi ro | Mức độ | Nguyên nhân | Hướng xử lý |
|---|---|---|---|

### 7.3 Giả định & phụ thuộc [S]
[Liệt kê TOÀN BỘ nội dung gắn [Giả định] trong BRD, cùng các yếu tố bên ngoài dự án phụ thuộc.]

## 8. Câu hỏi còn mở [S]
| ID | Câu hỏi | Liên quan | Ai trả lời | Ảnh hưởng nếu chưa rõ |
|---|---|---|---|---|
| Q-01 | | F-03 | | |

[Không còn câu hỏi thì ghi "Không có".]

## 9. Lộ trình phase [L]
| Phase | Chức năng | Điều kiện bắt đầu | Ghi chú |
|---|---|---|---|
| 1 (MVP) | F-01…F-05 | BRD v1.0 được duyệt | |
| 2 | F-06… | Phase 1 chạy ổn trên Production | |

## 10. Lịch sử phiên bản [S]
| Version | Ngày | Người sửa | Thay đổi |
|---|---|---|---|
| 0.1 | [YYYY-MM-DD] | brd-analyst | Bản Draft đầu tiên |
````

---

## Ghi chú điền từng mục

- **Frontmatter `scale` và `feasibility`:** `feasibility` ghi % khả năng làm được của Phase 1 kèm màu, ví dụ `85% · Xanh`. Màu quy đổi từ % theo references/feasibility.md §4 (Xanh từ 70%, Vàng 50–69%, Đỏ dưới 50%), không suy từ quy mô; quy mô S vẫn có thể là Vàng nếu có hạng mục nặng (ví dụ dữ liệu lương). Không bao giờ ghi "không khả thi": phần khó nhất cũng có % và người làm. Dự án không qua Gate pháp lý (feasibility.md §0) thì không có BRD.
- **Mục 7.0:** không bịa số liệu MOV hay đơn giá; mục hữu dụng Thấp hoặc thu hồi Chậm vẫn ghi BRD đầy đủ.
- **ID:** không đánh lại số khi xoá hoặc sắp xếp lại. Chức năng bị bỏ thì để nguyên ID, ghi "Bỏ — [lý do]" ở cột mô tả.
- **Acceptance criteria:** viết được kiểm tra bằng tay, ví dụ *"Khi nhân viên gửi đơn nghỉ, quản lý trực tiếp nhận thông báo trong ứng dụng"*. Tránh câu mơ hồ kiểu *"hệ thống chạy nhanh"*.
- **Mục 4.3:** ghi tên role đúng như user gọi (VD "Trưởng ca", không tự đổi thành "Manager").
- **Mục 7.3** là nơi kiểm tra cuối: đếm số nhãn `[Giả định]` trong BRD, mục này phải có đủ.

---

## Ví dụ BRD quy mô S rút gọn

Trích đoạn minh hoạ mức chi tiết của quy mô S (đăng ký nghỉ phép, 1 phòng 15 người):

```markdown
## 4.1 Danh sách chức năng
| ID | Chức năng | Mô tả | Ưu tiên | Phase |
|---|---|---|---|---|
| F-01 | Gửi đơn nghỉ | Nhân viên chọn ngày, loại nghỉ, lý do → đơn ở trạng thái "Chờ duyệt" | P0 | 1 |
| F-02 | Duyệt đơn | Trưởng phòng xem đơn chờ duyệt, bấm Duyệt hoặc Từ chối kèm lý do | P0 | 1 |
| F-03 | Xem ngày phép còn lại | Nhân viên xem số ngày đã nghỉ và còn lại trong năm | P0 | 1 |
| F-04 | Xuất Excel tháng | Trưởng phòng xuất danh sách nghỉ theo tháng | P1 | 1 |

**Acceptance criteria:**
- **F-01:** Khi gửi đơn trùng ngày với đơn đã duyệt, hệ thống báo lỗi và không cho gửi.
- **F-02:** Khi từ chối, bắt buộc nhập lý do; nhân viên thấy lý do trong đơn của mình.
- **F-03:** Số ngày còn lại = 12 [Giả định] − tổng ngày của đơn đã duyệt trong năm.

## 4.4 Quy tắc nghiệp vụ
| ID | Quy tắc | Ví dụ | Áp dụng cho |
|---|---|---|---|
| BR-01 | Không gửi đơn nghỉ quá số ngày còn lại | Còn 2 ngày, xin 3 ngày → báo lỗi | F-01 |

## 7.1 Ước lượng sơ bộ & khả năng làm được
| Hạng mục | Chi tiết | Phiên | Mức | Vibecode làm được |
|---|---|---|---|---|
| Khởi tạo | Next.js, Fado SSO, database | 1–2 | A | 95% |
| F-01 Gửi đơn nghỉ | Form + chặn trùng ngày | 1–2 | A | 95% |
| F-02 Duyệt đơn | Duyệt / từ chối kèm lý do | 1 | A | 95% |
| F-03 Ngày phép còn lại | Công thức BR-01 | 1 | B | 75% |
| F-04 Xuất Excel | Theo tháng | 1 | A | 95% |
| Thử nghiệm & chỉnh sửa | ~40% | 2–3 | A | 95% |
| **Tổng** | | **7–10 phiên ≈ 2–3 tuần** | | **95%** (🟢 Xanh) |

- **Phần vibecode làm được:** toàn bộ; Supporter rà công thức F-03 trước khi dùng dữ liệu thật.
- **Phần cần Technical Supporter / đội phát triển:** Không có.
```

(Tổng % có trọng số theo điểm giữa số phiên: (7,5×95 + 1×75) / 8,5 ≈ 93% → làm tròn 95%.)
