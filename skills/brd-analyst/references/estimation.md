# Estimation

Ước lượng giúp user và Technical Supporter quyết định làm theo phase nào, phần nào vibecode làm và phần nào cần Supporter hoặc dev team. Đây là con số để **ra quyết định sơ bộ**, không phải cam kết. Bảng ước lượng cũng là cơ sở tính **% khả năng làm được** ([feasibility.md](feasibility.md)): mỗi hạng mục thêm cột Mức (A–E) và % vibecode làm được.

## 1. Chọn cách ước lượng theo quy mô

| Quy mô | Cách ước lượng | Lý do |
|---|---|---|
| S | **Công sức vibecode**: số phiên làm việc và số ngày lịch | User tự làm cùng AI, man-days của dev không có ý nghĩa với họ |
| M | Công sức vibecode + thời gian Technical Supporter review | Có các điểm cần Supporter rà soát (phân quyền, dữ liệu thật) |
| L | Công sức vibecode cho Phase 1 **và** man-days nếu chuyển dev team | Để Supporter so sánh hai hướng và quyết định |

Stack chuẩn vibecode: Next.js full-stack, Prisma, PostgreSQL, Fado SSO (internal), deploy lên Coolify. Yêu cầu nằm ngoài stack (app native, real-time nặng, AI/ML riêng, thanh toán) vẫn được ước lượng: ghi vào rủi ro, đánh dấu phần ước lượng đó là ước tính thô, và chấm mức C hoặc D ở bảng khả năng làm được.

## 2. Công sức vibecode

Một **phiên** = khoảng 1–2 giờ user làm việc cùng AI cho một việc rõ ràng (VD: một màn hình, một luồng, một lần sửa lỗi lớn).

| Hạng mục | Phiên tham khảo |
|---|---|
| Khởi tạo dự án (init app, đăng nhập, database) | 1–2 |
| Một màn hình danh sách + tìm kiếm/lọc | 1 |
| Một form tạo/sửa có validate | 1 |
| Màn hình chi tiết nhiều khối thông tin | 1–2 |
| Dashboard, biểu đồ | 2–3 |
| Phân quyền theo role, phạm vi dữ liệu | 1–3 |
| Luồng duyệt (mỗi cấp) | 1–2 |
| Thông báo (mỗi kênh) | 1 |
| Xuất Excel/PDF | 1 |
| Tích hợp hệ thống ngoài (có API tốt) | 3–6, cần Supporter |
| Import dữ liệu cũ | 1–3 |
| Thử nghiệm, sửa lỗi, chỉnh theo phản hồi | +30–50% tổng |
| Chuẩn bị phát hành, deploy | 1–2 |

**Trình bày:**

| Hạng mục | Chi tiết | Phiên (min–max) | Mức | Vibecode làm được |
|---|---|---|---|---|
| Khởi tạo | Next.js, Fado SSO, database | 1–2 | A | 95% |
| FR-001 Gửi đơn nghỉ | Form + validate trùng ngày | 1–2 | A | 95% |
| … | | | | |
| Thử nghiệm & chỉnh sửa | ~40% | … | | |
| **Tổng** | | **? – ? phiên ≈ ? – ? tuần** (giả định 3–5 phiên/tuần) | | **?%** |

Dự án nhiều phase: một dòng tổng cho Phase 1 và một dòng cho toàn bộ phạm vi. Phase sau chưa đủ chi tiết thì ước lượng theo module, ghi mức tự tin Thấp — vẫn phải có số.

## 3. Man-days dev team (chỉ quy mô L)

Breakdown theo màn hình, API, module. Mốc tham khảo — Tech lead hiệu chỉnh theo thực tế:

| Hạng mục | Man-days |
|---|---|
| Màn hình danh sách + tìm kiếm/lọc + phân trang | 1–2 |
| Form tạo/sửa, validate cơ bản | 1–2 |
| Màn hình chi tiết nhiều khối/thao tác | 2–4 |
| Dashboard, biểu đồ | 2–5 |
| API CRUD một thực thể đơn giản | 1–2 |
| API có nghiệp vụ, công thức, trạng thái | 2–4 |
| Phân quyền theo role | 2–4 |
| Luồng duyệt nhiều cấp | 3–6 |
| Thông báo (mỗi kênh) | 1–3 |
| Thiết kế schema, migration, môi trường | 2–4 |
| Tích hợp hệ thống ngoài (mỗi hệ thống, API tốt) | 3–8 (cao hơn nếu tài liệu kém hoặc đồng bộ hai chiều) |
| Import/migrate dữ liệu cũ | 2–5 |

**Hạng mục bắt buộc phải xét** (ghi 0 hoặc "không áp dụng" kèm lý do nếu không cần): thiết kế UI/UX; kiểm thử và sửa lỗi; UAT cùng user; deploy và cấu hình môi trường; chuyển đổi dữ liệu cũ; quản lý dự án, họp, tài liệu; dự phòng 15–25% tuỳ rủi ro.

Tổng Phase 1 vượt khoảng **60 man-days** → khuyến nghị chia nhỏ thêm, và dùng bảng khả năng làm được để chỉ rõ hạng mục nào giao dev team. Ước lượng cho toàn bộ phạm vi vẫn ghi đủ, không dừng ở Phase 1.

## 4. Mức độ tự tin

Luôn ghi kèm **Cao / Trung bình / Thấp** và lý do. Mức tự tin Thấp khi còn nhiều `[Chưa xác nhận]` ảnh hưởng tới phạm vi (tích hợp chưa rõ API, quy tắc tính toán chưa có ví dụ, số role chưa chốt). Nêu cụ thể: *"Còn 3 câu hỏi mở (Q-02, Q-04, Q-05) có thể làm tăng 2–4 phiên."*

## 5. Câu nhắc bắt buộc

Đặt ngay dưới bảng ước lượng:

> ⚠️ Đây là ước tính sơ bộ của AI để tham khảo. Con số thực tế có thể thay đổi sau khi Technical Supporter đánh giá.
