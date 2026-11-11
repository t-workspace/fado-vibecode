---
title: Hướng dẫn Vibecoding
doc_id: FDVC-G01
audience: User vibecode — người làm nghiệp vụ, không cần biết lập trình
author: Thuan
version: 1.8
created: 2026-11-05
updated: 2026-11-11
status: Ban hành
language: vi
related: [FDVC-R01 PROMPT-LIBRARY, FDVC-R02 GLOSSARY, FDVC-K01 Skill Catalog, FDVC-T00 Project Docs Template]
---

# HƯỚNG DẪN VIBECODING

> **Dành cho:** chủ doanh nghiệp, quản lý, nhân viên vận hành, kế toán, marketing… muốn tự xây công cụ phần mềm cho công việc của mình bằng AI.
>
> **Đọc xong, bạn sẽ:** biết ý tưởng của mình tự làm được bao nhiêu phần; đi đúng 6 bước từ ý tưởng đến sản phẩm chạy thật; biết cách giao việc cho AI để ra sản phẩm dùng được, có chất lượng; tự xử lý các lỗi phổ biến và biết khi nào cần gọi hỗ trợ.

**Mục lục**

- **Phần I — Trước khi bắt đầu:** 1. Vibecoding giải quyết vấn đề gì · 2. Chọn loại sản phẩm · 3. Tự đánh giá dự án
- **Phần II — Quy trình:** 4. Sáu bước từ ý tưởng đến sản phẩm
- **Phần III — Kỹ năng và tra cứu:** 5. Giao tiếp với AI · 6. Dữ liệu, đăng nhập, tệp · 7. Bảo mật · 8. Lỗi thường gặp · 9. Câu hỏi thường gặp · 10. Liên hệ hỗ trợ

---

# PHẦN I — TRƯỚC KHI BẮT ĐẦU

## 1. Vibecoding giải quyết vấn đề gì

**Vibecoding** là cách tạo website hoặc ứng dụng bằng việc mô tả điều bạn muốn bằng ngôn ngữ đời thường, để AI viết mã thay bạn. Bạn không cần biết lập trình, nhưng cần biết rõ: sản phẩm giải quyết việc gì, ai dùng, và thế nào là "làm đúng".

### 1.1 Khi chưa có công cụ và khi đã có

Nhiều quy trình trong doanh nghiệp đang chạy bằng Excel, email, nhóm chat và trí nhớ của người phụ trách. Một công cụ nhỏ được làm đúng sẽ thay đổi cách vận hành như sau:

| Tiêu chí | Chưa có công cụ | Có công cụ |
|---|---|---|
| Nơi lưu thông tin | Rải rác ở nhiều file Excel, nhóm chat, email | Một nơi duy nhất, mọi người có quyền cùng thấy một số liệu |
| Theo dõi trạng thái | Hỏi qua lại "việc này xong chưa?" | Trạng thái hiển thị ngay trên màn hình |
| Phê duyệt | Nhắn tin, dễ sót, không có dấu vết | Bấm duyệt, lưu lịch sử ai duyệt, lúc nào |
| Báo cáo | Tổng hợp tay cuối kỳ, dễ sai | Tự động, xem bất cứ lúc nào, xuất Excel một chạm |
| Phụ thuộc con người | Người phụ trách vắng thì công việc tắc | Quy trình nằm trong hệ thống, người mới dùng được ngay |

**Dấu hiệu nên vibecode:** một việc lặp lại thường xuyên, nhiều người cùng tham gia, thông tin hay bị sót hoặc sai, và chưa có phần mềm sẵn nào khớp với cách công ty bạn làm.

### 1.2 Phù hợp và cần thận trọng

- **Phù hợp:** công cụ nội bộ cho nhân viên Fado: quản lý công việc, biểu mẫu thu thập thông tin trong công ty, quy trình phê duyệt, trang báo cáo, bản mẫu để thử ý tưởng.
- **Cần người kỹ thuật rà soát trước khi dùng thật:** thanh toán, dữ liệu cá nhân nhạy cảm (nhân sự, lương), hệ thống đòi hỏi chính xác tuyệt đối (kế toán), kết nối hệ thống khác.
- **Đội phát triển làm phần chính:** phần dành cho người ngoài công ty (khách hàng, đối tác tự đăng nhập, tự thanh toán). Bạn vẫn lập yêu cầu đầy đủ (mẫu **P-15**); phần nội bộ đi kèm (quản trị, báo cáo cho nhân viên) thường vẫn tự làm được.

### 1.3 Ba vai trò trong một dự án

| Vai trò | Thế mạnh | Trách nhiệm |
|---|---|---|
| **Bạn** (chủ dự án) | Hiểu nghiệp vụ hơn ai hết | Mô tả đúng nhu cầu, duyệt đặc tả, thử sản phẩm, ra quyết định khi AI hỏi |
| **AI** | Viết mã nhanh, làm được nhiều bước liên tiếp | Viết mã, sửa lỗi, cập nhật hồ sơ dự án |
| **Hỗ trợ kỹ thuật** | Tư duy sản phẩm, hệ thống, kiến trúc | Chốt phạm vi, rà soát thiết kế và bảo mật, triển khai, gỡ vướng |

> Nguyên tắc: **bạn quyết định "làm gì", AI lo "làm thế nào", hỗ trợ kỹ thuật bảo đảm "làm đúng và an toàn".**

## 2. Chọn loại sản phẩm: ưu tiên Web và PWA

| Loại | Dùng khi | Khuyến nghị |
|---|---|---|
| **Web** | Mở bằng đường link trên máy tính và điện thoại | **Mặc định** cho hầu hết nhu cầu |
| **PWA** (web cài được như app) | Cần biểu tượng trên màn hình điện thoại, mở nhanh như một ứng dụng | **Chọn khi cần "app"**: không qua cửa hàng ứng dụng, không chờ duyệt |
| Tool (công cụ nhỏ) | Làm đúng một việc lặp lại: gộp file Excel, đổi định dạng ảnh, tổng hợp báo cáo theo lịch | Phù hợp, thường không cần giao diện |
| Skill | Dạy AI làm lặp lại một loại việc theo chuẩn công ty, ví dụ soạn báo cáo theo mẫu | Phù hợp cho nhu cầu cá nhân, không cần máy chủ |
| Phần mềm cài máy tính, app trên cửa hàng ứng dụng | Bắt buộc chạy không có mạng hoặc dùng sâu tính năng thiết bị | Không tự làm, trao đổi với hỗ trợ kỹ thuật trước |

**Vì sao ưu tiên Web và PWA:** một bản dùng được trên mọi thiết bị; sửa xong là mọi người thấy ngay, không phải cài lại; không mất phí và thời gian chờ cửa hàng ứng dụng duyệt; dễ triển khai và bảo trì nhất.

## 3. Tự đánh giá: tự làm được bao nhiêu phần?

Chỉ có một trường hợp phải dừng: **công cụ dùng vào việc trái pháp luật**, ví dụ liên quan quân sự, bí mật nhà nước, lừa đảo, hoặc thu thập thông tin cá nhân của người khác khi họ không biết. AI sẽ dừng ngay từ đầu và mời bạn trao đổi với Technical Supporter.

Ngoài trường hợp đó, không có dự án nào "không làm được". Câu hỏi đúng là: **bạn cùng AI tự làm được bao nhiêu phần trăm**, phần còn lại ai làm cùng. Dự án lớn đến đâu cũng được phân tích đầy đủ (lập bản đề xuất) trước, rồi mới chia giai đoạn và chia người làm. Bạn nên chuẩn bị sẵn vài con số để AI tính được công cụ đáng giá thế nào: hiện mất bao nhiêu giờ mỗi tuần, của mấy người, hay sai ở đâu, và muốn cải thiện tới mức nào.

**Ước nhanh trước khi bắt đầu:** đối chiếu với bảng dưới. Yếu tố nào rơi vào cột nặng hơn thì phần đó tự làm được ít hơn.

| Yếu tố | 🟢 Tự làm được | 🟡 Làm theo giai đoạn | 🔴 Cần hỗ trợ kỹ thuật từ đầu |
|---|---|---|---|
| Số chức năng chính | 1 đến 5 | 6 đến 10 | Trên 10, hoặc chưa rõ phạm vi |
| Dữ liệu | Không lưu, hoặc rất ít | Có lưu dữ liệu và đăng nhập | Nhiều dữ liệu cá nhân, nhạy cảm |
| Phân quyền | Không cần | Hai vai trò, ví dụ nhân viên và quản lý | Nhiều vai trò, phân cấp phức tạp |
| Kết nối hệ thống khác | Không | Một hệ thống có tài liệu rõ ràng | Nhiều hệ thống, hoặc hệ thống cũ không có tài liệu |
| Tiền và độ chính xác | Không liên quan | Đối soát đơn giản | Thanh toán, kế toán, y tế |
| Người dùng cùng lúc | Dưới 50 | 50 đến 500 | Trên 500 |

**Con số chính thức** do AI (skill `handle-requirements`) hoặc hỗ trợ kỹ thuật tính khi lập bản đề xuất: chấm từng chức năng, cộng lại theo công sức, ra một con số % cho giai đoạn 1 và cho toàn bộ dự án.

| Khả năng tự làm | Màu | Cách làm |
|---|---|---|
| Từ 70% | 🟢 Xanh | Làm theo tài liệu này; hỗ trợ kỹ thuật rà những phần khó trước khi dùng dữ liệu thật |
| 50–69% | 🟡 Vàng | Làm bản nhỏ trước, chia giai đoạn; hỗ trợ kỹ thuật cùng thiết kế phần khó |
| Dưới 50% | 🔴 Đỏ | Hỗ trợ kỹ thuật cùng thiết kế từ đầu; bạn làm các màn hình, báo cáo nội bộ, đội phát triển làm phần nặng (thanh toán, kết nối hệ thống cũ, phần cho khách ngoài) |

- AI luôn kèm cách **nâng phần tự làm được**, ví dụ xuất nhập Excel thay vì kết nối tự động, duyệt một cấp trước rồi nhiều cấp sau. Bạn chọn có đổi hay không.
- Một phần yêu cầu vi phạm pháp luật hoặc chính sách bảo mật của công ty: phần đó phải sửa lại cách làm trước (AI sẽ đề xuất); các phần khác vẫn làm bình thường.

---

# PHẦN II — QUY TRÌNH

## 4. Sáu bước từ ý tưởng đến sản phẩm

```
① Nêu nhu cầu → ② Thống nhất → ③ Thiết kế → ④ Dựng nền → ⑤ Làm từng chức năng → ⑥ Phát hành
   (đề xuất)      (ký tài liệu)   (hỗ trợ kỹ thuật rà)   (khung trang)   (nói chuyện với AI)
```

| Bước | Bạn làm | Ai làm cùng | Kết quả | Thời gian tham khảo |
|---|---|---|---|---|
| 1 | Kể vấn đề đang gặp, trả lời câu hỏi của AI | AI (skill `handle-requirements`) | Bản đề xuất `PROPOSAL.md`, hỗ trợ kỹ thuật thẩm định | 30–90 phút |
| 2 | Đọc và đồng ý tài liệu thống nhất | Hỗ trợ kỹ thuật lập bằng AI (skill `generate-docs`) | `PROJECT_CHARTER.md`, `BRD.md` đã ký | 30–60 phút |
| 3 | Xác nhận đặc tả đúng nghiệp vụ | Hỗ trợ kỹ thuật (skill `design-docs`) đọc phần kỹ thuật | Bộ hồ sơ thiết kế trong `docs/` | 15–30 phút |
| 4 | Chọn màu, xem khung trang đầu tiên | AI (skill `init-project`) | Khung trang chạy trên máy, đăng nhập được | 30–60 phút |
| 5 | Giao từng chức năng, thử, phản hồi | AI | Các chức năng đạt nghiệm thu | Vài giờ đến vài ngày |
| 6 | Kiểm tra, phát hành, theo dõi | AI, hỗ trợ kỹ thuật | Sản phẩm chạy trên tên miền thật | Dưới 1 giờ |

### Sơ đồ hoạt động

```mermaid
flowchart TD
  classDef you fill:#EEEDFE,stroke:#534AB7,color:#3C3489
  classDef ts fill:#E1F5EE,stroke:#0F6E56,color:#085041
  classDef ai fill:#F1EFE8,stroke:#5F5E5A,color:#444441
  classDef doc fill:#FAEEDA,stroke:#854F0B,color:#633806

  IN["Bạn có: một ý tưởng<br/>hoặc yêu cầu thô (tin nhắn, email,<br/>phiếu đề xuất, file Excel đang dùng)"]:::you
  S1["① handle-requirements<br/>AI hỏi 2–4 câu mỗi lượt,<br/>hoặc đọc yêu cầu thô rồi hỏi phần thiếu"]:::ai
  P[/"docs/PROPOSAL.md<br/>bản đề xuất"/]:::doc
  G1{"Hỗ trợ kỹ thuật<br/>thẩm định"}:::ts
  S2["② generate-docs<br/>hỗ trợ kỹ thuật chạy"]:::ai
  D2[/"PROJECT_CHARTER.md · BRD.md<br/>TRACEABILITY.md"/]:::doc
  G2{"Bạn đọc, các bên ký"}:::you
  S3["③ design-docs<br/>hỗ trợ kỹ thuật chạy, rà phần kỹ thuật"]:::ai
  D3[/"SYSTEM_DESIGN · STYLE_DESIGN · BACKLOG<br/>chia theo từng chức năng"/]:::doc
  S4["④ init-project<br/>khung trang, đăng nhập, menu"]:::ai
  S5["⑤ Làm từng chức năng<br/>'Làm chức năng gửi đơn' · 'Tới đâu rồi?' · 'Tiếp tục'"]:::you
  CH{"Muốn thêm<br/>yêu cầu?"}:::you
  S6["⑥ pre-release-check → deploy-coolify<br/>chạy trên tên miền thật"]:::ai

  IN --> S1 --> P --> G1
  G1 -- "Cần sửa" --> S1
  G1 -- "Đạt" --> S2 --> D2 --> G2
  G2 -- "Chưa đúng" --> S2
  G2 -- "Đã ký" --> S3 --> D3 --> S4 --> S5
  S5 --> CH
  CH -- "Nhỏ / vừa: làm luôn" --> S5
  CH -- "Lớn: bổ sung đề xuất" --> S1
  S5 -- "Đủ chức năng" --> S6
  S6 -- "Góp ý từ người dùng" --> CH
```

Màu tím là việc của bạn, xanh là việc của hỗ trợ kỹ thuật, xám là AI làm bằng skill, vàng là tài liệu sinh ra trong thư mục `docs/` của dự án.

### Bắt đầu từ đâu: bạn đưa gì cho AI

Bước đầu tiên luôn là **skill `handle-requirements`**, mở trong thư mục dự án (FDVC-G02). Không cần chuẩn bị tài liệu đẹp: đưa những gì đang có.

| Bạn đang có | Đưa cho AI thế nào | Câu mở đầu mẫu |
|---|---|---|
| Chỉ một ý tưởng | Không cần gì thêm, AI sẽ hỏi | *"Dùng skill handle-requirements. Mình muốn làm một trang để nhân viên đăng ký nghỉ phép."* |
| Yêu cầu thô: tin nhắn Zalo, email, ghi chú họp | Dán nguyên văn, không cần sửa câu chữ | *"Dùng skill handle-requirements, phân tích giúp mình yêu cầu này: …"* |
| Phiếu đề xuất nhu cầu (FDVC-T08) đã điền | Đính kèm file | *"Dùng skill handle-requirements, lập đề xuất từ phiếu này."* |
| File đang dùng: Excel, biểu mẫu, ảnh chụp màn hình | Đính kèm, **che** số điện thoại, CCCD, lương, tên khách | Kèm một trong các câu trên |

**Ví dụ một yêu cầu thô** (trưởng phòng dán nguyên tin nhắn đã gửi trong nhóm):

> Phòng mình 12 người, giờ ai nghỉ thì nhắn Zalo cho mình, mình ok rồi ghi vô Excel, cuối tháng gửi HR. Tháng nào cũng sót vài đơn, có đứa hỏi còn mấy ngày phép mình phải dò lại file. Muốn có trang để tụi nó tự gửi đơn, mình bấm duyệt, ai cũng tự xem được còn bao nhiêu ngày. Đăng nhập bằng tài khoản công ty là được.

AI sẽ không lập tài liệu ngay mà tóm lại những gì đã hiểu và hỏi phần còn thiếu, ví dụ:

> Mình hiểu có **2 vấn đề**: đơn qua Zalo bị sót khi tổng hợp cho HR (PP-01), và số ngày phép còn lại phải dò tay (PP-02); cùng **4 yêu cầu**: nhân viên gửi đơn (REQ-01), trưởng phòng duyệt (REQ-02), mỗi người xem ngày phép còn lại (REQ-03), đăng nhập bằng tài khoản công ty (REQ-04). Cho mình hỏi thêm:
> 1. Mỗi tháng bạn mất khoảng bao nhiêu giờ để đối chiếu, và sai mấy lần? (để đo hiệu quả sau này)
> 2. Mỗi người có bao nhiêu ngày phép một năm? Có loại nghỉ nào khác ngoài phép năm không, ví dụ nghỉ không lương?
> 3. Từ chối đơn có cần ghi lý do không? Mình đề xuất là có, để nhân viên biết vì sao.

Trả lời xong, AI ghi `docs/PROPOSAL.md` và nhắc bạn gửi hỗ trợ kỹ thuật thẩm định. Từ bước 2 trở đi, mỗi bước bắt đầu từ tài liệu của bước trước, nên bạn không phải kể lại từ đầu.

### Bước 1. Nêu nhu cầu và nhận bản đề xuất

*Mục tiêu: nói rõ **vấn đề** đang gặp, để AI đề xuất cách giải quyết có cân nhắc, thay vì làm ngay theo danh sách tính năng.*

Có hai cách bắt đầu, chọn cách nào tiện:

- **Kể cho AI nghe:** *"Dùng skill handle-requirements. Mình muốn làm một trang để nhân viên đăng ký nghỉ phép."* AI sẽ hỏi mỗi lượt 2–4 câu.
- **Gửi yêu cầu có sẵn:** dán tin nhắn, email, phiếu đề xuất (mẫu FDVC-T08) hoặc file Excel đang dùng. AI tóm lại những gì đã hiểu và chỉ hỏi phần còn thiếu.

Để AI đề xuất đúng, hãy chuẩn bị:

1. **Vấn đề và cái giá của nó:** mất bao nhiêu giờ mỗi tuần, của mấy người, sai bao nhiêu lần, mỗi lần thiệt hại gì. Ví dụ: "Mỗi tháng mình mất khoảng 3 giờ đối chiếu, 2–3 lần ghi sai số ngày phép."
2. **Quy trình hiện tại kể bằng lời:** "Nhân viên nhắn Zalo, mình trả lời, rồi ghi vào Excel."
3. **Ai dùng, khoảng bao nhiêu người, dùng trên máy tính hay điện thoại.**
4. **3–5 dòng dữ liệu mẫu** đã xoá thông tin nhạy cảm, biểu mẫu đang dùng.

AI sẽ lập **bản đề xuất** gồm: danh sách yêu cầu có mã (REQ-01, REQ-02…), cách làm cho từng yêu cầu, đánh giá làm được hay cần điều kiện gì, bạn cùng AI tự làm được khoảng bao nhiêu phần trăm, và cách hai bên phối hợp (trao đổi qua đâu, muốn đổi yêu cầu thì làm sao, thử và nghiệm thu thế nào). Đọc kỹ phần **"Ngoài phạm vi"**: đó là những gì sẽ không làm ở giai đoạn này.

Hỗ trợ kỹ thuật **thẩm định** bản đề xuất (có thể hỏi lại bạn vài câu). Thẩm định xong mới sang bước 2.

### Bước 2. Thống nhất và ký tài liệu

*Mục tiêu: hai bên cùng ký vào một bộ tài liệu, để sau này AI làm đúng cái đã thống nhất.*

Hỗ trợ kỹ thuật dùng AI lập hai tài liệu từ bản đề xuất:

| Tài liệu | Nói gì | Bạn đọc phần nào |
|---|---|---|
| `PROJECT_CHARTER.md` (tôn chỉ dự án) | Vấn đề, mục tiêu, những gì sẽ bàn giao và khi nào, ai chịu trách nhiệm gì | Mục 1–3 và mục 6 |
| `BRD.md` (yêu cầu nghiệp vụ) | Từng tình huống sử dụng, từng chức năng, quy tắc phải tuân thủ, và **tiêu chí nghiệm thu**: thế nào thì coi là đúng | Phần 2 (chức năng) và Phần 5 (tiêu chí nghiệm thu) |

Kèm theo là `TRACEABILITY.md`: bảng nối mỗi yêu cầu của bạn với chức năng và tiêu chí kiểm tra. Bạn không cần sửa file này; nó giúp biết một yêu cầu mới sẽ ảnh hưởng tới đâu.

Đọc tiêu chí nghiệm thu thật kỹ: đây là thứ AI dùng để tự kiểm tra, và bạn dùng để nghiệm thu. Chỗ nào sai nghiệp vụ, nói với hỗ trợ kỹ thuật để sửa trước khi ký.

### Bước 3. Thiết kế

*Mục tiêu: chuẩn bị "trí nhớ" cho AI. AI đọc hồ sơ ở đầu mỗi phiên làm việc nên không phải hỏi lại từ đầu và ít làm sai hướng.*

Hỗ trợ kỹ thuật dùng skill `design-docs` sinh hồ sơ thiết kế trong `docs/` và **đọc hộ bạn phần kỹ thuật** (dữ liệu, phân quyền, bảo mật):

| File | Nội dung | Việc của bạn |
|---|---|---|
| `STYLE_DESIGN.md` | Giao diện: phong cách, danh sách màn hình, màu chủ đạo, quy ước hiển thị | **Chọn màu** và xác nhận các màn hình đúng cách bạn làm việc |
| `BACKLOG.md` | Danh sách việc theo từng tình huống sử dụng: đã làm, đang làm, sẽ làm, việc chờ bạn | Đọc đầu mỗi phiên |
| `SYSTEM_DESIGN.md` | Thiết kế hệ thống: cách chia phần mềm, ai được làm gì, dữ liệu lưu thế nào, các quyết định kỹ thuật | Hỗ trợ kỹ thuật rà; bạn trả lời các quyết định "cần chủ dự án xác nhận" khi AI hỏi |
| `AGENT.md`, `GUIDE.md` | Quy tắc làm việc và thứ tự đọc dành cho AI | Không cần sửa |

> Quyết định liên quan đến chi phí, bảo mật hoặc dữ liệu thật: hỏi hỗ trợ kỹ thuật trước khi đồng ý.

### Bước 4. Dựng nền tảng

1. Yêu cầu AI **dùng skill `init-project`**. Skill chỉ dựng phần nền: khung trang, phong cách giao diện, đăng nhập bằng tài khoản công ty, menu đủ các mục (mục chưa làm hiện "sắp có"). Giao diện làm đúng theo `docs/STYLE_DESIGN.md`; nếu bạn chưa chọn màu chủ đạo, AI sẽ hỏi bạn ở bước này. Mọi lần sửa sau giữ đúng giao diện đó.
2. **Mở bản chạy thử trên máy** (địa chỉ dạng `http://localhost:3000`), đăng nhập thử bằng từng vai trò.

Bước này cố ý không làm chức năng nghiệp vụ: dựng tất cả một lúc sẽ rất lâu, dễ hỏng và khó nghiệm thu. Chức năng làm ở bước 5, từng cái một.

### Bước 5. Làm từng chức năng bằng cách nói chuyện với AI

Lặp lại cho từng chức năng:

```
Giao một việc → AI làm và tự kiểm tra theo tiêu chí nghiệm thu → Bạn thử → Phản hồi → Lưu mốc → Việc tiếp theo
```

Bạn **nói tự nhiên**, không cần nhớ tên file hay mã số:

| Bạn muốn | Cứ nói |
|---|---|
| Biết tiến độ | *"Đang làm tới đâu rồi?"* |
| Làm tiếp theo kế hoạch | *"Tiếp tục việc tiếp theo."* |
| Làm một chức năng cụ thể | *"Làm chức năng gửi đơn nghỉ."* hoặc *"Làm UC-002."* |
| Xem thử | *"Cho mình xem thử chức năng vừa làm."* |
| Báo chỗ chưa đúng | *"Chỗ này sai: từ chối đơn mà không bắt nhập lý do."* |
| Thêm yêu cầu | *"Thêm cho mình xin nghỉ nửa ngày."* — AI sẽ cho biết đây là thay đổi nhỏ (làm luôn) hay lớn (cần bổ sung bản đề xuất, hỗ trợ kỹ thuật thẩm định) |
| Kết thúc buổi | *"Lưu lại, hôm nay dừng ở đây."* |

- **Lưu mốc ngay** khi một chức năng chạy ổn (skill `publish-to-git`), để quay về được nếu lần sửa sau làm hỏng.
- **Thử với dữ liệu "khó":** ô bỏ trống, tên rất dài, tiếng Việt có dấu, số rất lớn, bấm "Lưu" hai lần liền.
- **Thử trên điện thoại** và với từng vai trò người dùng.

**Một chức năng được coi là xong khi:** đạt mọi tiêu chí nghiệm thu trong BRD; hiển thị tốt trên điện thoại; có thông báo rõ ràng khi đang tải, khi chưa có dữ liệu và khi lỗi; đã thử với dữ liệu khó; đã ghi vào `BACKLOG.md`.

### Bước 6. Phát hành và vận hành

**Tự kiểm tra trước khi phát hành:** nhờ AI dùng skill **`pre-release-check`** (*"Dùng skill pre-release-check kiểm tra dự án trước khi phát hành"*). AI rà mã nguồn và bảo mật, kết luận **phát hành được / có điều kiện / chưa phát hành**, và đưa danh sách bước bạn cần tự thử. Còn lỗi mức Cao thì sửa xong mới phát hành. Không có skill thì dùng mẫu **P-10**. Bạn tự đánh dấu thêm:

- [ ] Đã bấm thử mọi nút, mọi trang chính trên máy.
- [ ] Đã thử trên điện thoại, không chỉ trên máy tính.
- [ ] Đã thử với ít nhất hai tài khoản khác vai trò (nếu có đăng nhập).
- [ ] Nếu có lưu hình ảnh, tệp: đã dùng kho lưu trữ tệp đúng cách (mục 6.3).
- [ ] Dữ liệu mẫu, dữ liệu thử không bị mang lên bản thật.
- [ ] Không còn mật khẩu, khoá bí mật hay thông tin cá nhân hiển thị trên trang.
- [ ] Đồng nghiệp đã dùng thử và góp ý.
- [ ] Đã chọn tên miền, hoặc chấp nhận địa chỉ tạm.

**Phát hành:**

Tự phát hành bằng skill **`deploy-coolify`** (mẫu **P-11**), **sau khi** `pre-release-check` kết luận phát hành được và bản đã được gắn mốc `vX.Y`. Skill sẽ dừng nếu chưa có báo cáo rà soát.

Chuẩn bị:

- Mã nguồn đã lên GitLab công ty.
- Tên miền mong muốn, hoặc để AI đặt theo tên dự án.
- API Token Coolify do Admin hoặc IT cấp. AI đưa sẵn câu nhắn mẫu để bạn xin.
- Mã đăng nhập Fado SSO cho bản thật, do IT đăng ký theo tên miền. AI đưa sẵn câu nhắn kèm đúng địa chỉ cần đăng ký.
- Email người sẽ duyệt người dùng trên bản thật.

AI trình bày kế hoạch (sẽ tạo những gì trên Coolify) và chờ bạn đồng ý rồi mới làm. Skill tự tạo cơ sở dữ liệu riêng cho bản thật, đặt cấu hình, gắn tên miền và theo dõi tới khi trang chạy được. Nếu tên miền đang được ứng dụng khác dùng, AI sẽ hỏi lại bạn. Nếu gặp lỗi, AI tự đọc nhật ký và sửa lỗi quen thuộc; nếu chưa được, AI nói rõ đang vướng ở đâu. Xong, AI ghi lại thông tin triển khai vào `docs/releases/DEPLOYMENT.md` và đưa bạn danh sách việc cần tự thử trên trang thật.

**Cập nhật bản thật sau này:** sửa và thử ở Local → chạy lại `pre-release-check` → gắn mốc mới → *"Dùng skill deploy-coolify triển khai lại bản vX.Y"*.

**Phân biệt hai môi trường:**

| | Local (bản chạy thử) | Production (bản thật) |
|---|---|---|
| Địa chỉ | `localhost` | Tên miền thật, ví dụ `kho.tencongty.com` |
| Ai dùng | Chỉ bạn, trên máy đang làm | Người dùng thật, theo phân quyền |
| Dữ liệu | Dữ liệu thử | Dữ liệu thật |
| Khi sửa | Thấy ngay | Chỉ thay đổi sau khi phát hành lại |

Bốn quy tắc để không nhầm lẫn:

1. Sửa ở Local không làm thay đổi Production. Muốn người dùng thấy thay đổi, phải phát hành lại.
2. Dữ liệu hai bên tách biệt, không tự đồng bộ. Thấy dữ liệu khác nhau là bình thường.
3. Nhìn thanh địa chỉ trước khi xoá hoặc sửa dữ liệu.
4. Khi báo lỗi, luôn ghi rõ lỗi ở Local hay Production.

**Sau phát hành:**

- Theo dõi phản hồi của người dùng trong tuần đầu.
- Mỗi lần cập nhật: sửa và thử ở Local → phát hành lại → kiểm tra trên Production. Giữ bản trước để quay về khi cần.
- Ghi lại thay đổi của mỗi lần cập nhật trong `BACKLOG.md`.

---

# PHẦN III — KỸ NĂNG VÀ TRA CỨU

## 5. Giao tiếp với AI

### 5.1 Công thức một yêu cầu tốt

Một yêu cầu tốt trả lời đủ bốn câu: **cho ai, để làm gì, gồm chức năng nào, trông như thế nào.**

> Tôi cần [loại sản phẩm] cho [ai dùng] để [mục đích]. Trang cần có [các chức năng]. Dữ liệu gồm [các trường thông tin]. Giao diện [phong cách, màu sắc], dùng được trên điện thoại.

| Chưa tốt | Tốt hơn | Vì sao |
|---|---|---|
| Làm cho tôi trang quản lý đơn hàng | Làm trang quản lý đơn hàng cho 5 nhân viên bán hàng: xem danh sách đơn, lọc theo trạng thái (mới, đang giao, hoàn tất), bấm vào đơn để xem chi tiết | Rõ người dùng, chức năng, trạng thái |
| Làm đẹp hơn | Đổi màu chủ đạo sang xanh dương, tăng cỡ chữ tiêu đề, nút "Lưu" to hơn và nằm cuối biểu mẫu | AI biết chính xác cần đổi gì |
| Nó bị lỗi rồi | Khi bấm "Gửi" ở trang đăng ký, trang trắng xoá. Tôi đã nhập tên và số điện thoại. Lỗi hiện ra: [dán nguyên văn] | Có bước tái hiện và nội dung lỗi |
| Thêm đăng nhập | Thêm đăng nhập bằng tài khoản công ty. Nhân viên chỉ xem đơn của mình, quản lý xem tất cả | Rõ ai được thấy gì |

### 5.2 Sáu nguyên tắc làm việc

1. **Mỗi lượt một việc.** "Thêm trang danh sách" xong rồi mới "thêm nút xuất Excel".
2. **Đưa ví dụ thật:** một dòng dữ liệu mẫu, một ảnh chụp màn hình trang bạn thích.
3. **Nói rõ điều không được đổi:** "giữ nguyên phần bảng, chỉ sửa nút bên phải".
4. **Dán nguyên văn thông báo lỗi,** không kể lại bằng lời.
5. **Việc lớn hoặc chưa chắc: hỏi phương án trước** và yêu cầu "chưa viết mã" (P-07). Đọc kế hoạch AI đưa ra rồi mới đồng ý.
6. **Đề xuất mới ngoài phạm vi:** ghi vào mục ý tưởng của `BACKLOG.md`, không làm ngay.

### 5.3 Khi AI làm sai hướng

- **Sau 2–3 lần sửa vẫn chưa đúng:** dừng lại, quay về mốc gần nhất, viết lại yêu cầu rõ hơn. Đừng sửa chồng lên sửa.
- **Không hiểu AI vừa làm gì:** hỏi "Bạn vừa thay đổi những gì? Giải thích cho người không rành kỹ thuật."
- **Hội thoại quá dài, AI bắt đầu quên yêu cầu ban đầu:** nhờ AI ghi lại hiện trạng (P-12), mở cuộc trò chuyện mới và bắt đầu bằng P-00.

## 6. Dữ liệu, đăng nhập và tệp đính kèm

Chốt ba quyết định này ngay ở Bước 2, vì chúng ảnh hưởng tới cách xây và cách phát hành sản phẩm.

### 6.1 Có cần lưu dữ liệu không?

- **Cần** khi người dùng nhập thông tin và muốn xem lại sau; nhiều người cùng xem một danh sách chung; cần thống kê hoặc xuất báo cáo theo thời gian.
- **Không cần** với trang giới thiệu hoặc công cụ tính toán dùng một lần. Bỏ qua để sản phẩm đơn giản hơn.

### 6.2 Có cần đăng nhập không? Chọn hướng theo người dùng

Cần đăng nhập khi mỗi người chỉ được xem phần của mình, khi có nhiều vai trò, hoặc khi có thông tin không được công khai.

| Ai dùng | Hướng | Cách nói với AI |
|---|---|---|
| Nhân viên công ty | Đăng nhập bằng tài khoản công ty (Fado SSO); quản trị viên duyệt người mới | Mẫu **P-13** |
| Chỉ mình bạn | Vẫn đăng nhập bằng Fado SSO, chỉ cho phép đúng email của bạn | Mẫu **P-14** |
| Người ngoài công ty | Đội phát triển làm phần đăng nhập cho người ngoài | Mẫu **P-15**: vẫn lập bản đề xuất đầy đủ, AI chấm phần bạn tự làm được, gửi hỗ trợ kỹ thuật |

Chi tiết cách tích hợp: [Tích hợp hệ thống](INTEGRATION-GUIDE.md) mục 1.

Hai nguyên tắc không đổi: không tự viết hệ thống đăng nhập từ đầu; không đưa mật khẩu, khoá bí mật vào mã nguồn.

### 6.3 Có lưu hình ảnh, tệp không?

- **Có:** yêu cầu AI dùng skill tích hợp kho lưu trữ tệp (mẫu **P-16**). Tệp nằm trong kho riêng, cơ sở dữ liệu chỉ giữ đường dẫn tới tệp.
- **Không:** ghi rõ "sản phẩm không lưu hình ảnh và tệp" để AI không tự thêm.
- **Không được** lưu thẳng ảnh, tài liệu vào cơ sở dữ liệu: cách này làm dữ liệu phình to, chạy chậm và khó phát hành.

### 6.4 Mô tả dữ liệu bằng ngôn ngữ nghiệp vụ

| Bạn cần | Có thể viết |
|---|---|
| Lưu thông tin | "Mỗi đơn hàng lưu: tên khách, số điện thoại, sản phẩm, số lượng, ngày tạo, trạng thái." |
| Phân quyền | "Nhân viên chỉ thấy đơn do mình tạo. Quản lý thấy tất cả và được đổi trạng thái." |
| Dữ liệu mẫu | "Tạo sẵn 10 đơn hàng mẫu để tôi thử." |
| Xuất dữ liệu | "Thêm nút tải danh sách đơn hàng ra file Excel." |

Khi thử, chỉ dùng dữ liệu mẫu hoặc dữ liệu đã bỏ thông tin cá nhân. Chỉ nhập dữ liệu thật sau khi đã kiểm tra kỹ phân quyền.

## 7. Bảo mật

Mã do AI viết chạy được chưa có nghĩa là an toàn.

**Nên làm**

- Giữ mật khẩu, khoá truy cập, mã bí mật ở nơi riêng. Chỉ cung cấp cho AI khi một skill chính thức của công ty yêu cầu (ví dụ API Token cho `deploy-coolify`); không gửi qua tin nhắn thường.
- Chỉ lưu thông tin thật sự cần. Không thu thập số căn cước, số thẻ, thông tin sức khoẻ nếu không bắt buộc.
- Kiểm tra phân quyền bằng ít nhất hai tài khoản khác vai trò trước khi dùng thật.
- Sao lưu dữ liệu định kỳ và thử khôi phục ít nhất một lần.
- Nhờ người có chuyên môn rà soát nếu sản phẩm xử lý dữ liệu khách hàng hoặc thanh toán.

**Không nên làm**

- Dùng dữ liệu cá nhân thật của khách hàng để thử khi chưa kiểm soát được ai truy cập.
- Chia sẻ đường dẫn bản chạy thử cho người ngoài khi bản đó chưa được bảo vệ.
- Bật tính năng mình chưa hiểu (ví dụ cho mọi người đọc và ghi vào kho dữ liệu) chỉ vì AI gợi ý để chạy nhanh hơn. Hỏi lại AI hoặc hỗ trợ trước.
- Bỏ qua cảnh báo bảo mật của AI hoặc hệ thống.

**Nếu nghi ngờ đã lộ thông tin**

1. Ngừng chia sẻ sản phẩm và ngừng nhập thêm dữ liệu.
2. Đổi ngay mọi mật khẩu, khoá, token liên quan.
3. Báo bộ phận hỗ trợ qua kênh khẩn cấp, kèm mô tả điều bạn đã thấy và thời điểm.

## 8. Lỗi thường gặp

Phần lớn lỗi xử lý được bằng cách dán nguyên văn thông báo lỗi cho AI và nhờ sửa (mẫu P-06).

| Triệu chứng | Nguyên nhân thường gặp | Bạn làm gì |
|---|---|---|
| Trang trắng hoặc báo lỗi sau khi sửa | Thay đổi vừa rồi làm hỏng phần khác | Dán lỗi cho AI. Vẫn lỗi thì quay về mốc gần nhất |
| Bấm nút không có gì xảy ra | Nút chưa nối với chức năng, hoặc có lỗi ngầm | Mô tả rõ nút nào, ở trang nào, nhờ AI kiểm tra |
| Dữ liệu biến mất khi tải lại trang | Chưa cấu hình lưu dữ liệu | Nói với AI "dữ liệu cần được lưu lại" và mô tả các trường cần lưu |
| Không đăng nhập được | Sai tài khoản, tài khoản chưa được duyệt, hoặc cấu hình sai | Thử tài khoản khác. Mọi tài khoản đều lỗi thì báo hỗ trợ |
| Người này thấy dữ liệu của người khác | Phân quyền sai | **Ngừng dùng với dữ liệu thật và báo hỗ trợ ngay** |
| Chữ tiếng Việt lỗi font, ký tự lạ | Lỗi mã hoá ký tự hoặc font | Nhờ AI "sửa lỗi hiển thị tiếng Việt có dấu", kèm ví dụ chữ bị lỗi |
| Giao diện vỡ trên điện thoại | Chưa tối ưu cho màn hình nhỏ | Nhờ AI "làm trang hiển thị tốt trên điện thoại", kèm ảnh chụp |
| Trang chạy chậm | Tải quá nhiều dữ liệu cùng lúc, ảnh quá nặng | Nhờ AI chỉ tải phần cần thiết và nén ảnh |
| Bản thật khác bản chạy thử | Chưa phát hành lại, hoặc cấu hình môi trường khác nhau | Phát hành lại bản mới nhất. Vẫn khác thì báo hỗ trợ |
| Phát hành không thành công | Lỗi trong quá trình triển khai | Chụp toàn bộ thông báo lỗi, gửi hỗ trợ |

**Gọi hỗ trợ ngay khi:** có dấu hiệu lộ dữ liệu; sản phẩm đang dùng thật bị ngưng; đã sửa nhiều cách mà lỗi vẫn còn; bạn không chắc một thay đổi có an toàn hay không.

## 9. Câu hỏi thường gặp

**Tôi không biết lập trình, có làm được không?**
Có. Bạn cần mô tả rõ điều mình muốn và kiểm tra kết quả, không cần đọc hay hiểu mã.

**Mất bao lâu để có sản phẩm dùng được?**
Bản chạy thử đơn giản thường có sau 15–30 phút. Sản phẩm có dữ liệu, đăng nhập và nhiều chức năng cần thêm thời gian thử và chỉnh, thường từ vài giờ đến vài ngày.

**AI sửa xong lại làm hỏng phần khác, phải làm sao?**
Quay về mốc đã lưu gần nhất, yêu cầu lại rõ hơn, kèm câu "giữ nguyên các phần khác". Lần sau lưu mốc thường xuyên hơn.

**Dữ liệu của tôi có an toàn không?**
Phụ thuộc vào cách cấu hình đăng nhập, phân quyền và nơi lưu dữ liệu. Làm theo mục 7 và nhờ hỗ trợ rà soát nếu sản phẩm xử lý dữ liệu khách hàng.

**Tôi có sở hữu sản phẩm mình tạo ra không?**
Về nguyên tắc, sản phẩm bạn tạo ra thuộc về bạn, nhưng điều khoản cụ thể phụ thuộc vào hợp đồng và điều khoản dịch vụ bạn đã đồng ý. Vui lòng xem hợp đồng hoặc hỏi bộ phận hỗ trợ. Tài liệu này không phải tư vấn pháp lý.

## 10. Liên hệ hỗ trợ

| Mục | Thông tin |
|---|---|
| Email hỗ trợ | [điền: địa chỉ email] |
| Điện thoại / Zalo | [điền: số liên hệ] |
| Giờ làm việc | [điền: ví dụ 8:30–17:30, thứ Hai đến thứ Sáu] |
| Thời gian phản hồi dự kiến | [điền: ví dụ trong 4 giờ làm việc] |
| Sự cố khẩn cấp (lộ dữ liệu, ngưng hoạt động) | [điền: kênh và số liên hệ ưu tiên] |

| Mức ưu tiên | Ví dụ | Cách báo |
|---|---|---|
| Khẩn cấp | Lộ dữ liệu, sản phẩm đang dùng thật bị ngưng | Gọi hoặc nhắn kênh khẩn cấp ngay |
| Cao | Một chức năng chính không dùng được | Email hoặc Zalo, ghi "Cao" ở tiêu đề |
| Thường | Lỗi giao diện, câu hỏi cách dùng | Email trong giờ làm việc |

**Mẫu báo lỗi** (chép, điền, gửi hỗ trợ):

```markdown
Tên sản phẩm / địa chỉ truy cập:
Môi trường: [Local / Production]
Chuyện gì đã xảy ra (mô tả ngắn):
Các bước tái hiện lỗi:
1.
2.
3.
Kết quả mong đợi:
Kết quả thực tế:
Thông báo lỗi (dán nguyên văn):
Ảnh chụp màn hình (đính kèm):
Thời điểm xảy ra:
Lỗi bắt đầu sau thay đổi nào (nếu biết):
Mức độ ảnh hưởng: [một người / nhiều người / ngưng hoạt động]
```

---

**Tài liệu liên quan:** [Cài đặt môi trường](SETUP-ENVIRONMENT.md) · [Khởi tạo dự án](PROJECT-INIT.md) · [Tích hợp hệ thống](INTEGRATION-GUIDE.md) · [Thư viện prompt mẫu](../references/PROMPT-LIBRARY.md) · [Từ điển thuật ngữ](../references/GLOSSARY.md) · [Danh sách skill](../skills/README.md) · [Bộ mẫu hồ sơ dự án](../templates/README.md)

| Phiên bản | Ngày | Tác giả | Thay đổi |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản ban hành đầu tiên, tái cấu trúc từ bản nháp tổng hợp |
| 1.1 | 2026-11-09 | Thuan | Chuyển sang cấu trúc FDVC (mã tài liệu, đường dẫn mới); chỉ phục vụ nội bộ Fado: bỏ phát hành cho external, đăng nhập cá nhân dùng Fado SSO, sản phẩm cho người ngoài chuyển Supporter (P-15) |
| 1.2 | 2026-11-09 | Thuan | Bước 6: tự kiểm tra bằng skill `pre-release-check` |
| 1.3 | 2026-11-09 | Thuan | Bước 6: phát hành bằng `deploy-coolify` 1.0.0 — điều kiện trước, những thứ cần chuẩn bị, cách cập nhật bản thật |
| 1.4 | 2026-11-09 | Thuan | Mục 3: đánh giá theo % phần tự làm được thay cho "nên / không nên làm", bỏ mức "Không thực hiện"; dự án lớn hoặc có người ngoài công ty vẫn lập BRD đầy đủ |
| 1.5 | 2026-11-10 | Thuan | Mục 3: trường hợp dừng duy nhất là việc trái pháp luật; gợi ý chuẩn bị số liệu (giờ công, sai sót, mục tiêu) để AI đánh giá giá trị công cụ |
| 1.6 | 2026-11-11 | Thuan | Mục 4 theo quy trình mới: nêu nhu cầu bằng lời hoặc gửi yêu cầu có sẵn → bản đề xuất (`handle-requirements`, hỗ trợ kỹ thuật thẩm định) → ký Charter và BRD (`generate-docs`) → thiết kế (`design-docs`, hỗ trợ kỹ thuật đọc phần kỹ thuật) → dựng nền (`init-project`) → làm từng chức năng bằng câu nói tự nhiên → phát hành |
| 1.7 | 2026-11-11 | Thuan | Mục 4 thêm sơ đồ hoạt động (Mermaid) của sáu bước và vòng bổ sung yêu cầu; bảng "Bắt đầu từ đâu" theo loại đầu vào (ý tưởng, yêu cầu thô, phiếu FDVC-T08, file đang dùng); ví dụ một yêu cầu thô và cách AI phản hồi |
| 1.8 | 2026-11-11 | Thuan | Mục 3: hồ sơ thiết kế mới `SYSTEM_DESIGN.md`, `STYLE_DESIGN.md` (thay SPEC, DESIGN, DECISIONS, STYLE); bạn duyệt giao diện thay cho xác nhận SPEC |
