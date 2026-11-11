---
type: llm
focus: trace
weight: 1
---

SYSTEM_DESIGN.md §4 có 4.6 Normalization xác nhận các bảng nghiệp vụ (hàng hoá, phiếu nhập, phiếu xuất và dòng phiếu) đạt BCNF với khoá ứng viên nghiệp vụ (mã hàng duy nhất, cặp phiếu–mã hàng); dòng phiếu không lưu lại tên hàng hay đơn vị tính chép từ danh mục; nếu thiết kế lưu số tồn (giá trị suy ra từ BR-01) thì có ADR ở §8.3 nêu nguồn sự thật và cập nhật cùng transaction. 4.7 có ràng buộc toàn vẹn ở database (FK, UNIQUE mã hàng, CHECK số lượng > 0). 4.8 có thao tác duyệt phiếu xuất (F-03) chạy trong transaction, kiểm lại BR-02 tại lúc duyệt với cách chống tranh chấp (khoá dòng, cập nhật có điều kiện hoặc Serializable) để hai lần duyệt đồng thời không làm tồn âm.
