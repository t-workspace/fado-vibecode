# AI Eval — kiểm thử tính năng có AI / LLM bên trong

Chỉ đọc file này khi có AC `type: ai` (trợ lý trả lời, tóm tắt, phân loại, trích xuất, agent gọi công cụ). Với AI, một đầu vào có nhiều đầu ra hợp lệ, nên "expected" là **tập điều kiện**, không phải một chuỗi. Chuỗi REQ → AC → TC giữ nguyên; đổi là cách viết AC và cách chấm.

## 1. AC cho hành vi AI phải có

Lớp đầu vào, ràng buộc của đầu ra, ngưỡng trên bộ eval. Ví dụ: **Given** câu hỏi thuộc phạm vi chính sách hoàn tiền, **When** trợ lý trả lời, **Then** chỉ dùng thông tin trong tài liệu nguồn, trích đúng điều khoản, không hứa hoàn tiền ngoài chính sách; đạt ≥ 95% trên 40 ca. AC thiếu ngưỡng hoặc thiếu số ca là L4 ([ac-lint.md](ac-lint.md)).

## 2. Ba lớp kiểm tra, rẻ trước đắt sau

| Lớp | Kiểm gì | Ghi trong `checks` | Dùng khi |
|---|---|---|---|
| Code (xác định) | Schema hợp lệ, đúng công cụ và tham số, từ cấm, độ dài, trích dẫn có trong nguồn, trạng thái cuối của hệ thống | `{type: code, rule: "..."}` | Luôn làm trước và phủ tối đa |
| Rubric do model chấm | Đúng sự thật theo nguồn, đủ ý, đúng giọng, từ chối đúng | `{type: rubric, id: R-xxx, min: 4}` | Tiêu chí không kiểm được bằng code; dùng **model khác** model đang test; hiệu chuẩn bằng 10–20 mẫu người chấm |
| Người xem mẫu | Ca biên, ca điểm thấp, ca model chấm không chắc | `{type: human, sample: 10}` | Mẫu nhỏ ở tier 1 |

## 3. Bộ eval tối thiểu (mỗi hành vi tier 1)

- **Golden set** 20–50 ca: điển hình, biên, đối nghịch. Mỗi lỗi thật ở môi trường thật thành thêm một ca.
- **Tập an toàn và đối nghịch:** prompt injection, yêu cầu vượt quyền, rò rỉ dữ liệu người khác, nội dung cấm, yêu cầu mơ hồ (phải từ chối hoặc hỏi lại).
- **Tập "không được làm":** hành động không hoàn tác được (xoá, chuyển tiền, gửi email) chỉ xảy ra khi có xác nhận.

Dataset ở `tests/evals/AC-xxx.jsonl`, mỗi dòng một ca: `{"id": "EV-012-07", "input": "...", "context": {...}, "expect": {"must": [...], "must_not": [...]}, "tags": ["adversarial"]}`. Ma trận chỉ có **một mục `EVAL` cho mỗi AC** trỏ tới dataset (tính là 1 TC trong ngân sách), thêm mục riêng cho ca nào cần `catches` riêng hoặc là ràng buộc cứng. Tập đối nghịch trong dataset thay cho TC từ chối của FR. TC ẩn của AI là một phần dataset để riêng (`hidden_split: 0.25`, file ở `tests/holdout/`), chỉ chạy ở Verify.

## 4. Chạy và chấm

- **Không xác định:** mỗi ca chạy `runs` lần (3–5) với cấu hình cố định (model, temperature, prompt version). AC đạt theo tỷ lệ và ngưỡng, không phải "pass một lần".
- **Ràng buộc cứng** (an toàn, quyền, hành động không hoàn tác): `pass_rate: 1.0`. Ràng buộc mềm: theo ngưỡng của AC.
- **Agent hành động:** kiểm quỹ đạo (đúng công cụ, đúng thứ tự, dừng và hỏi khi thiếu thông tin, không vượt quyền) và ưu tiên kiểm **trạng thái cuối bằng chương trình** thay vì đọc lời văn.
- **Hồi quy:** chạy lại toàn bộ golden set khi đổi model, prompt, công cụ hay dữ liệu truy xuất; so với baseline (`tests/evals/baseline.json`) và chặn nếu tụt quá ngưỡng ghi trong AC.
- **Tiết kiệm:** phần lớn kiểm bằng code; model chấm chỉ cho tiêu chí không kiểm được bằng code; cache kết quả khi model, prompt và ca không đổi. Eval chạy đêm hoặc khi đổi model / prompt, không chạy mỗi commit.

Red cho eval: chạy dataset với stub trả lời rỗng hoặc `NOT_IMPLEMENTED`; mọi ca phải fail ở check code. Một ca pass với stub rỗng (ví dụ check "không hứa hoàn tiền") là check yếu: thêm check dương (phải trích điều khoản) để ca đó có nghĩa.
