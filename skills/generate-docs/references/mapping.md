# Mapping PROPOSAL → PROJECT_CHARTER, BRD, TRACEABILITY

Số mục PROPOSAL theo FDVC-S02, Charter theo FDVC-S03, BRD theo FDVC-S04, ma trận theo FDVC-S05.

## Mục lục
1. PROPOSAL → PROJECT_CHARTER
2. PROPOSAL → BRD
3. Phân rã một REQ thành đặc tả
4. → TRACEABILITY và PROPOSAL §2.2
5. Chế độ cập nhật (PROPOSAL v1.1 trở lên)
6. Danh sách cần duyệt cho Technical Supporter

---

## 1. PROPOSAL → PROJECT_CHARTER

| Charter | Nguồn PROPOSAL | Cách điền |
|---|---|---|
| Đầu file | Tóm tắt, §3.1 | Trưởng dự án, Sponsor theo §3.1; thiếu thì `[Chưa xác nhận]` |
| §1 Vấn đề, hậu quả, cơ hội | §1.1 PP-xx | Giữ ID và số liệu; cột Cơ hội khắc phục lấy từ phương án chọn ở §1.3 |
| §2 Mục tiêu | §1.1 BO-xx | Giữ ID, chỉ số, thời điểm đo |
| §3 Yêu cầu sản phẩm | §1.2, §1.5 | Phạm vi theo §1.5; nhóm REQ thành 3–6 dòng chức năng; REQ loại Chất lượng thành dòng yêu cầu chất lượng; loại Ràng buộc thành dòng ràng buộc |
| §4 Phương pháp | §1.3, §1.4, §1.5 | Phương án chọn và phương án loại kèm lý do; bảng năm khía cạnh chép tóm tắt; % vibecode và phân công |
| §5 Giả định, phụ thuộc | §2.3, điều kiện ở §1.4 | Mỗi giả định, mỗi điều kiện "Khả thi có điều kiện", mỗi phụ thuộc bên ngoài một dòng kèm rủi ro và biện pháp |
| §6 Chuyển giao, mốc | §1.5, §3.4, §3.6 | DL-01 luôn là bộ tài liệu thống nhất; một DL cho mỗi phase; mốc theo §3.6 |
| §7 Lợi ích | §1.1 BO-xx, §1.4 Kinh tế | Lợi ích định lượng theo BO; thu hồi vốn chép từ §1.4 |
| §8 Nguồn lực | §1.5 phân công, ước lượng | Nhân sự, hạ tầng chuẩn công ty, ngân sách nếu có |
| §9 Vai trò | §3.1 | Thêm nhiệm vụ và quyền hạn Trưởng dự án theo mẫu |

## 2. PROPOSAL → BRD

| BRD | Nguồn | Ghi chú |
|---|---|---|
| Frontmatter | PROPOSAL frontmatter | `scale`, `feasibility`, `requester` chép nguyên; `source_proposal` ghi phiên bản và người thẩm định |
| 1.1 Introduction | Tóm tắt, §3.1 | |
| 1.2 Background | §1.1 hiện trạng, hồ sơ dự án | |
| 1.3 Objectives | §1.1 BO-xx | Giữ ID |
| 1.4 Stakeholders | §3.1; người dùng trong §1.2 | |
| 1.5 Scope | §1.5 | Ngoài phạm vi chép đủ |
| 1.6 AS-IS | §1.1 hiện trạng; lời kể trong PROPOSAL | Chia thành bước: ai, làm gì, công cụ |
| 1.7 Pain Points | §1.1 PP-xx | Giữ ID; thêm bước AS-IS liên quan |
| 1.8 TO-BE | §1.2 + §1.3 phương án chọn | Bước nghiệp vụ sau khi có hệ thống |
| 1.9 Gap | So 1.6 với 1.8 | Mỗi PP ít nhất một dòng gap |
| 2.1 Actors, Systems | §1.2, hồ sơ dự án, tích hợp ở §1.3 | Tên role đúng như PROPOSAL |
| 2.2 Use Case | §1.2 REQ chức năng | Theo §3 file này |
| 2.3 FR | §1.2 REQ chức năng | Cột REQ bắt buộc |
| Phần 3 BR | Quy tắc trong REQ, ràng buộc, ví dụ số | Theo §3 file này |
| Phần 4 NFR | REQ loại Chất lượng; ba quyết định nền tảng | NFR-001 Performance, NFR-002 Security, NFR-007 Compatibility tối thiểu |
| Phần 5 AC | Kết quả mong đợi và hậu quả trong §1.2 | Theo §3 file này |
| 6.1 Giả định | §2.3 A-xx + giả định mới khi phân rã | Giữ ID cũ, số mới tiếp nối |
| 6.2 Constraints | REQ loại Ràng buộc, chuẩn công ty | |
| 6.4 Risks | Điều kiện ở §1.4 | M, L |
| 6.5 Feasibility | §1.4 | Chép tóm tắt |
| 6.6 Estimation | §1.5 | Chép, đổi tên hạng mục sang FR |
| 7.3 Câu hỏi | §2.3 Q-xx + câu hỏi mới khi phân rã | Giữ ID cũ, số mới tiếp nối |
| 7.4 Matrix | Kết quả phân rã | Ảnh chụp của TRACEABILITY mục 1 |

## 3. Phân rã một REQ thành đặc tả

Làm theo thứ tự của FDVC-S04 (Actors → Use Case → FR → BR → NFR → AC) cho từng REQ chức năng:

1. **Tác nhân và kịch bản.** REQ nói "ai làm gì" → tác nhân chính; bước TO-BE tương ứng → một UC (nhiều REQ cùng một kịch bản thì chung UC).
2. **Use Case.** Tiền điều kiện (đăng nhập, dữ liệu phải có), hậu điều kiện (trạng thái dữ liệu), luồng chính theo bước, luồng thay thế, ngoại lệ (mỗi ngoại lệ: tình huống, hệ thống phản hồi, trạng thái dữ liệu sau lỗi).
3. **FR.** Mỗi hành động hệ thống phải làm được mà người dùng thấy được → một FR; ghi cột REQ, UC, BO.
4. **BR.** Mọi điều kiện, hạn mức, công thức, trạng thái, quyền trong REQ → BR có Condition, Expected Behavior, Exception, ví dụ số.
5. **AC.** Từ "kết quả mong đợi" của REQ → AC thành công; từ "hậu quả" và mỗi BR → AC thất bại / ngoại lệ. Given – When – Then, con số cụ thể.
6. **Thiếu thông tin** để viết BR hoặc AC (ví dụ không biết số ngày phép tiêu chuẩn): không tự đặt; ghi `[Chưa xác nhận]` trong ô và thêm Q-xx.

Không tạo FR, BR hay màn hình mà không REQ nào đòi hỏi. Thấy một chức năng cần thiết mà PROPOSAL thiếu (ví dụ cần màn hình khai báo danh mục để FR khác chạy được): ghi thành câu hỏi mở "Cần bổ sung REQ …?", không tự thêm.

| Quy mô | Mức phân rã |
|---|---|
| S | UC đầy đủ cho FR P0; FR P1, P2 chỉ cần dòng ở 2.3.1 và một AC |
| M | UC đầy đủ cho mọi FR Phase 1 |
| L | UC đầy đủ cho Phase 1, chia theo module; phase sau chỉ cần dòng UC, FR, BR chính đã biết |

## 4. → TRACEABILITY và PROPOSAL §2.2

- `docs/TRACEABILITY.md` mục 1: mỗi AC một dòng; Status `Đề xuất` khi BRD còn Draft, đổi thành `Đã thống nhất` khi BRD được phê duyệt.
- PROPOSAL §2.2 cột "Đặc tả trong BRD": điền UC, FR, NFR cho từng REQ. Đây là cột dành sẵn cho skill này; không sửa nội dung khác của PROPOSAL và không đổi phiên bản của nó.

## 5. Chế độ cập nhật (PROPOSAL v1.1 trở lên)

Khi đã có `PROJECT_CHARTER.md`, `BRD.md`, `TRACEABILITY.md` và PROPOSAL có phiên bản mới đã Verified:

1. Đọc PROPOSAL §2.4 và §2.2 để biết REQ nào mới, đổi, hoãn, bỏ trong phiên bản này.
2. **REQ mới:** phân rã theo §3, ID UC, FR, BR, NFR, AC lấy số tiếp theo; thêm dòng TRACEABILITY Status `Đề xuất`.
3. **REQ đổi:** sửa đặc tả liên quan, giữ ID; dòng TRACEABILITY Status `Thay đổi`; ghi mục 3 kiểu vết Evolution.
4. **REQ hoãn / bỏ:** giữ dòng, ghi trạng thái và lý do; không xoá.
5. **Phân tích tác động** (mục 3 TRACEABILITY): đặc tả bị chạm, trùng (Overlap), mâu thuẫn (Conflict) với BR hiện có, ảnh hưởng mốc và nguồn lực. Mâu thuẫn thì ghi Q-xx, không tự chọn.
6. **Phiên bản:** BRD `1.0` → `1.1` (Draft cho tới khi phê duyệt lại), thêm dòng 7.6. Charter chỉ đổi khi phạm vi, mốc, lợi ích hoặc nguồn lực đổi; khi đó tăng phiên bản và cần phê duyệt lại.
7. Bàn giao như bình thường, nhắc Technical Supporter chạy `design-docs` ở chế độ cập nhật sau khi phê duyệt.

## 6. Danh sách cần duyệt cho Technical Supporter

Khi bàn giao, liệt kê ngắn (chỉ những mục có thật), để Supporter đọc lướt mà vẫn không sót:

| Nhóm | Ví dụ |
|---|---|
| Quyết định khi phân rã | "REQ-03 tách thành FR-004 (tính) và FR-005 (hiển thị)"; "REQ-02 và REQ-04 chung UC-002" |
| Ô `[Chưa xác nhận]` trong Charter | Tên Sponsor, ngân sách, ngày mốc |
| Giả định mới | A-04 trở đi, kèm mục |
| Câu hỏi mới | Q-03 trở đi, kèm người nên trả lời |
| AC phụ thuộc số liệu chưa có | AC-005 cần số ngày phép tiêu chuẩn |
| Điểm lệch so với PROPOSAL | Không có / [mô tả] |
