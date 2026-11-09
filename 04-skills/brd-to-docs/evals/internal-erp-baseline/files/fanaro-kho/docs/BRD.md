---
title: BRD — Fanaro Kho
version: 1.0
status: Baseline
scale: M
feasibility: Vàng
requester: Trần Thị Hoa — hoa.tran@fanaro.vn
created: 2026-10-20
updated: 2026-11-04
---

# BRD — Fanaro Kho

## 1. Thông tin chung
- **Người yêu cầu:** Trần Thị Hoa — hoa.tran@fanaro.vn (Trưởng kho tổng)
- **Người duyệt / stakeholder chính:** Trần Thị Hoa (nghiệp vụ); Nguyễn Minh Thuan (Technical Supporter)
- **Mốc thời gian mong muốn:** dùng thật trước 2026-12-15
- **Quy mô:** M — 6 chức năng, 3 vai trò, có duyệt 1 cấp, không tích hợp
- **Mức khả thi vibecode:** Vàng — có quy tắc tồn kho cần chính xác

## 2. Tổng quan

### 2.1 Mục tiêu
Kho tổng đang theo dõi nhập xuất bằng Excel dùng chung, hay ghi đè và lệch tồn. Hệ thống giúp thủ kho lập phiếu nhập, xuất trên một nơi, trưởng kho duyệt phiếu xuất, và ban giám đốc xem tồn kho đúng tại mọi thời điểm.

### 2.2 Chỉ số thành công
| Chỉ số | Hiện tại | Mục tiêu |
|---|---|---|
| Chênh lệch tồn khi kiểm kê cuối tháng | 15–20 mã hàng | Dưới 3 mã hàng |
| Thời gian lập báo cáo tồn cuối tháng | 1 ngày | Xem ngay trên hệ thống |

### 2.3 Người dùng
| Nhóm người dùng | Số lượng | Việc chính | Mức quen công nghệ |
|---|---|---|---|
| Thủ kho | 6 | Lập phiếu nhập, phiếu xuất | Trung bình |
| Trưởng kho | 2 | Duyệt phiếu xuất, quản lý danh mục hàng | Khá |
| Ban giám đốc | 3 | Xem báo cáo tồn | Trung bình |

### 2.4 Hồ sơ dự án
- **Phạm vi sử dụng:** Nội bộ
- **Loại sản phẩm:** Web
- **Loại hệ thống:** Quản lý kho (ERP rút gọn)

### 2.5 Phạm vi
- **Trong phạm vi:** danh mục hàng hoá, phiếu nhập, phiếu xuất có duyệt, báo cáo tồn, xuất Excel tồn kho
- **Ngoài phạm vi:** quản lý nhà cung cấp và công nợ; kết nối phần mềm kế toán; quét mã vạch
- **Phase sau:** kiểm kê định kỳ (F-06)

## 3. Quy trình hiện tại & vấn đề

### 3.1 Quy trình hiện tại
Thủ kho ghi phiếu giấy, cuối ngày nhập vào file Excel dùng chung trên Google Drive. Phiếu xuất được trưởng kho ký giấy trước khi xuất hàng.

### 3.2 Vấn đề & hạn chế
Nhiều người sửa cùng file nên ghi đè nhau; phiếu xuất ký giấy hay thất lạc; cuối tháng mất một ngày đối chiếu.

### 3.3 Kỳ vọng sau khi có hệ thống
Tồn kho luôn đúng theo phiếu đã ghi nhận; không còn phiếu xuất chưa duyệt mà hàng đã ra khỏi kho.

## 4. Yêu cầu chức năng

### 4.1 Danh sách chức năng
| ID | Chức năng | Mô tả | Ưu tiên | Phase |
|---|---|---|---|---|
| F-01 | Danh mục hàng hoá | Trưởng kho thêm, sửa, ngừng dùng mã hàng (mã, tên, đơn vị tính, mức tồn tối thiểu) | P0 | 1 |
| F-02 | Phiếu nhập kho | Thủ kho lập phiếu nhập gồm nhiều dòng hàng, số lượng; lưu là cộng tồn ngay | P0 | 1 |
| F-03 | Phiếu xuất kho có duyệt | Thủ kho lập phiếu xuất, gửi trưởng kho duyệt; chỉ trừ tồn khi đã duyệt | P0 | 1 |
| F-04 | Báo cáo tồn kho | Xem tồn hiện tại theo mã hàng, lọc theo nhóm, đánh dấu mã dưới mức tối thiểu | P0 | 1 |
| F-05 | Xuất Excel tồn kho | Ban giám đốc, trưởng kho tải báo cáo tồn ra Excel | P1 | 1 |
| F-06 | Kiểm kê định kỳ | Lập phiếu kiểm kê, ghi chênh lệch | P2 | 2 |

**Acceptance criteria:**
- **F-01:** Khi tạo mã hàng trùng mã đã có, hệ thống báo lỗi và không lưu; mã đã ngừng dùng không chọn được trong phiếu mới.
- **F-02:** Khi lưu phiếu nhập, tồn của từng mã tăng đúng số lượng; phiếu đã lưu không sửa được, chỉ huỷ được bởi trưởng kho.
- **F-03:** Khi trưởng kho duyệt, tồn giảm đúng số lượng; khi từ chối phải nhập lý do và thủ kho thấy lý do.
- **F-04:** Số tồn bằng tổng nhập trừ tổng xuất đã duyệt của mã đó.

### 4.2 Luồng xử lý chính
**UC-01 — Xuất kho** (F-03)
1. Thủ kho lập phiếu xuất, chọn mã hàng và số lượng, bấm Gửi duyệt.
2. Trưởng kho nhận thông báo, mở phiếu, Duyệt hoặc Từ chối.
3. Đã duyệt: tồn giảm, thủ kho xuất hàng.
- *Ngoại lệ:* số lượng xuất lớn hơn tồn → không gửi duyệt được (BR-02).

**UC-02 — Nhập kho** (F-02)
1. Thủ kho lập phiếu nhập, thêm các dòng hàng, bấm Lưu.
2. Tồn tăng ngay.

### 4.3 Phân quyền
| Chức năng / hành động | Thủ kho | Trưởng kho | Ban giám đốc |
|---|---|---|---|
| F-01 Quản lý danh mục | ❌ | ✅ | ❌ |
| F-02 Lập phiếu nhập | ✅ | ✅ | ❌ |
| F-03 Lập phiếu xuất | ✅ | ✅ | ❌ |
| F-03 Duyệt phiếu xuất | ❌ | ✅ | ❌ |
| F-04 Xem tồn | ✅ | ✅ | ✅ |
| F-05 Xuất Excel | ❌ | ✅ | ✅ |

| Role | Xem được dữ liệu của |
|---|---|
| Thủ kho | Phiếu của mình; tồn toàn bộ |
| Trưởng kho | Toàn bộ |
| Ban giám đốc | Toàn bộ (chỉ xem) |

### 4.4 Quy tắc nghiệp vụ
| ID | Quy tắc | Ví dụ | Áp dụng cho |
|---|---|---|---|
| BR-01 | Tồn = tổng nhập − tổng xuất đã duyệt | Nhập 100, xuất duyệt 30, xuất chờ duyệt 20 → tồn 70 | F-04 |
| BR-02 | Không gửi duyệt phiếu xuất vượt tồn hiện tại | Tồn 70, xuất 80 → báo lỗi | F-03 |
| BR-03 | Mã hàng dưới mức tồn tối thiểu được tô đỏ trong báo cáo | Tối thiểu 10, tồn 8 → tô đỏ | F-04 |

**Trạng thái phiếu xuất:** Nháp → Chờ duyệt → Đã duyệt / Từ chối; thủ kho chuyển Nháp → Chờ duyệt; trưởng kho duyệt hoặc từ chối.

### 4.5 Dữ liệu vào & ra
| Dữ liệu | Trường chính | Bắt buộc | Ràng buộc |
|---|---|---|---|
| Hàng hoá | mã, tên, nhóm, đơn vị tính, tồn tối thiểu, trạng thái | mã, tên, đơn vị tính | mã duy nhất |
| Phiếu nhập | số phiếu, ngày, người lập, các dòng (mã hàng, số lượng) | tất cả | số lượng > 0 |
| Phiếu xuất | số phiếu, ngày, người lập, người duyệt, trạng thái, lý do từ chối, các dòng | trừ người duyệt, lý do | số lượng > 0 |

**Đầu ra:** màn hình tồn kho, file Excel tồn kho.

### 4.6 Thông báo
| Sự kiện | Người nhận | Kênh | Nội dung chính |
|---|---|---|---|
| Phiếu xuất gửi duyệt | Trưởng kho | Trong ứng dụng | Số phiếu, người lập |
| Phiếu xuất bị từ chối | Thủ kho lập phiếu | Trong ứng dụng | Số phiếu, lý do |

## 5. Ba quyết định nền tảng
| Quyết định | Lựa chọn | Ghi chú |
|---|---|---|
| Lưu dữ liệu | Có | |
| Đăng nhập | Fado SSO | Nhân viên dùng tài khoản công ty |
| Lưu ảnh, tệp | Không | |

## 6. Yêu cầu phi chức năng

### 6.1 Tích hợp hệ thống
Không có.

### 6.2 Bảo mật & nhật ký
Ghi lại ai duyệt, huỷ phiếu và lúc nào.

### 6.3 Hiệu năng & mở rộng
Dưới 20 người dùng đồng thời; khoảng 3.000 mã hàng.

### 6.4 Khả năng sử dụng
Tiếng Việt; thủ kho dùng máy tính bảng tại kho, còn lại dùng máy tính.

### 6.5 Dữ liệu cũ, sao lưu & lưu trữ
Nhập tồn đầu kỳ từ file Excel hiện tại một lần khi bắt đầu dùng [Giả định].

## 7. Ước lượng, rủi ro, giả định

### 7.1 Ước lượng sơ bộ
Khoảng 8–10 buổi vibecode. Đây là ước tính sơ bộ.

### 7.2 Rủi ro & hướng xử lý
| Rủi ro | Mức độ | Nguyên nhân | Hướng xử lý |
|---|---|---|---|
| Tồn đầu kỳ sai | Cao | File Excel đang lệch | Kiểm kê trước ngày chuyển đổi |

### 7.3 Giả định & phụ thuộc
- Nhập tồn đầu kỳ từ Excel một lần [Giả định].

## 8. Câu hỏi còn mở
| ID | Câu hỏi | Liên quan | Ai trả lời | Ảnh hưởng nếu chưa rõ |
|---|---|---|---|---|
| Q-01 | Trưởng kho vắng thì ai duyệt thay? | F-03 | Trần Thị Hoa | Phiếu xuất bị treo |
| Q-02 | Số phiếu đánh theo quy tắc nào (theo năm, theo tháng)? | F-02, F-03 | Trần Thị Hoa | Mặc định tăng dần theo năm |

## 10. Lịch sử phiên bản
| Version | Ngày | Người sửa | Thay đổi |
|---|---|---|---|
| 0.1 | 2026-10-20 | brd-analyst | Bản Draft đầu tiên |
| 0.2 | 2026-10-28 | brd-analyst | Thêm F-05, BR-03 theo review |
| 1.0 | 2026-11-04 | Nguyễn Minh Thuan | Baseline — duyệt bởi Trần Thị Hoa và Nguyễn Minh Thuan |
