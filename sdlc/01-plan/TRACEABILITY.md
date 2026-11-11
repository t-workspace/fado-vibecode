---
title: Traceability — Truy vết yêu cầu
doc_id: FDVC-S04
audience: Product Manager, Business Analyst, Tech Lead, QA, Technical Supporter, AI agent
author: Thuan
version: 1.0
created: 2026-11-11
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-S01 Requirements Engineering, FDVC-S03 BRD, FDVC-D01 Delivery Workflow, FDVC-T03 SPEC]
---

# TRACEABILITY — TRUY VẾT YÊU CẦU

## I. Overview & Scope

Tài liệu chuẩn hoá cách **truy vết (traceability)** yêu cầu xuyên suốt vòng đời phần mềm: từ nhu cầu của stakeholder, qua yêu cầu, thiết kế, source code, tới test case và bản phát hành. Đây là bước 6 *Tracking & Change Control* của FDVC-S01 §IV và là cơ sở của ba tài liệu đang dùng:

| Nơi dùng | Nội dung truy vết | Ai lập |
|---|---|---|
| BRD §7.4 Traceability Matrix (FDVC-S03) | BO → UC → FR → BR → AC → NFR | BA / skill `brd-analyst` |
| SPEC Appendix A — BRD Coverage | Mục BRD → nơi nằm trong `docs/` | skill `brd-to-docs` |
| `AS-BUILT-vX.Y.md` (FDVC-D01 Phase 5.2) | RTM: BRD baseline → sản phẩm thật đã build | AI, Technical Supporter duyệt |

**Vì sao cần truy vết:**
- **Nhất quán (consistency):** phát hiện và loại bỏ mâu thuẫn giữa các đặc tả trong cùng một tài liệu và giữa các tài liệu của các công đoạn (yêu cầu, phân tích, thiết kế, source, test, cài đặt).
- **Chứng minh:** truy vết là hành động cơ bản để chứng minh cách làm đúng hay sai, sản phẩm thoả hay không thoả yêu cầu sử dụng.
- **Tuân thủ chuẩn:** khả năng truy vết là đặc tính bắt buộc của tài liệu đặc tả theo các chuẩn chất lượng phần mềm (CMMI RD/RM, ISO/IEC/IEEE 29148).
- **Phát triển bằng AI:** AI sinh mã rất nhanh và hay tự làm thêm. Chỉ khi mỗi đoạn code, mỗi test nối được về một yêu cầu có ID thì mới kiểm soát được AI làm đủ, làm đúng và không làm thừa.

## II. Concepts — Khái niệm

| Khái niệm | Định nghĩa |
|---|---|
| **Statement (đặc tả)** | Một phát biểu rõ ràng, có ID, trong một tài liệu: một mục tiêu, một use case, một FR, một bảng dữ liệu, một hàm, một test case |
| **Trace (vết)** | Mối quan hệ giữa một đặc tả đã biết với một đặc tả khác có liên quan mật thiết theo cách làm phần mềm. Ví dụ: một giải thuật trong bản thiết kế là giải pháp thoả mãn một chức năng trong bản phân tích, và cũng là yêu cầu bắt buộc mà source code phải tuân thủ |
| **Source / Derived** | Đặc tả **nguồn** (ở mức trên, thường là yêu cầu) và đặc tả **dẫn xuất từ nguồn** (ở mức dưới, thường là giải pháp) |
| **Traceability (khả năng truy vết)** | Theo IEEE 610.12-1990: mức độ có thể thiết lập quan hệ giữa hai hay nhiều sản phẩm của quá trình phát triển, ví dụ mức độ khớp nhau giữa yêu cầu và thiết kế của một thành phần phần mềm. **Mức độ phù hợp chính là mức độ thoả mãn yêu cầu** |
| **Tracing (dò vết)** | Xem xét các vết xuyên suốt tiến trình làm phần mềm, tức là xem xét tính liên kết của các ý từ ấn phẩm đầu tiên tới ấn phẩm sau cùng, ví dụ yêu cầu → thiết kế → source → test case. Mục đích: bảo đảm yêu cầu được hình thành và giải quyết **đúng, đủ, không dư thừa** |
| **RTM (Requirements Traceability Matrix)** | Bảng thể hiện các vết bằng ID, mỗi dòng một chuỗi từ nguồn tới đích |

Đặc tả **dư thừa** là đặc tả không có vết dẫn về nguồn: không ai yêu cầu nó.

## III. Trace Levels — Vết qua các mức phát triển

### III.1 Chuỗi mức đặc tả

```
Stakeholder needs → User / System requirements → Component specification → Source code → Test → Release
     (BRD Phần 1)        (BRD Phần 2–5, SPEC)          (DESIGN)              (repo)     (test)  (AS-BUILT)
```

| Mức | Đặc tả (statement) | Tài liệu | ID |
|---|---|---|---|
| 1. Stakeholder needs | Mục tiêu, vấn đề, gap | BRD 1.3, 1.7, 1.9 | `BO-xx`, `PP-xx`, `G-xx` |
| 2. User requirements | Use case, user story | BRD 2.2, SPEC §5 | `UC-xxx`, `US-xxx` |
| 3. System requirements | Chức năng, quy tắc, phi chức năng | BRD 2.3, Phần 3, Phần 4; SPEC §6, §7, §10 | `FR-xxx`, `BR-xxx`, `NFR-xxx` |
| 4. Acceptance | Tiêu chí nghiệm thu | BRD Phần 5; SPEC §6 | `AC-xxx` |
| 5. Component specification | Bảng dữ liệu, API / server action, màn hình, quyết định | DESIGN §4–§9; DECISIONS | Tên bảng, route, `D-xxx` |
| 6. Implementation | Task, file, commit, pull request | BACKLOG; repo | `Mx-yy`, commit, PR |
| 7. Verification | Test case, kết quả test | DESIGN §12; test file | `TC-AC-xxx` hoặc tên test chứa `AC-xxx` |
| 8. Release | Trạng thái so với baseline | `AS-BUILT-vX.Y.md` | Status RTM |

### III.2 Dò vết cho chức năng và cho chất lượng

- **Chức năng, hướng đối tượng (OOAD):** stakeholders → use cases → methods (của các lớp / thành phần) → test cases. Đây là cách áp dụng mặc định trong playbook.
- **Chức năng, hướng cấu trúc (SADT):** stakeholders → context diagram → DFD mức 0 → DFD mức 1 → … Dùng khi đội phát triển mô hình hoá bằng luồng dữ liệu.
- **Chất lượng (ISO/IEC 25010, SQuaRE):** thuộc tính chất lượng bên ngoài (người dùng cảm nhận, ví dụ NFR-001 "tra cứu ≤ 3 giây") → thuộc tính chất lượng bên trong (thiết kế, mã đo được: index, cache, kích thước trang) → phép đo (SLO/SLI, fitness function, test hiệu năng).

## IV. Three Properties — Ba đặc tính của dò vết

| Đặc tính | Câu hỏi | Ý nghĩa | Kiểm tra trong RTM |
|---|---|---|---|
| **Impact (tác động)** | Nếu một đặc tả ở mức trên bị thay đổi (phát sinh, sửa, huỷ), những đặc tả nào ở mức chi tiết phải thay đổi theo? | Chỉ ra đúng phạm vi bị tác động khi yêu cầu đổi, để không sửa thừa phần không liên quan và không bỏ sót phần liên quan | Lọc RTM theo ID bị đổi, lấy mọi dòng chứa ID đó ở các cột bên phải |
| **Derivation (dẫn xuất)** | Đặc tả chi tiết (mức giải pháp) sinh ra từ đặc tả nào ở mức trên (mức yêu cầu), và vì sao nó nằm ở mức này? | Đặt mỗi đặc tả vào đúng mức và đúng tài liệu (quy tắc nghiệp vụ ở BRD, tên bảng ở DESIGN, không trộn) | Mỗi ô ở cột bên phải có ít nhất một ID nguồn ở cột bên trái |
| **Coverage (toàn diện)** | Các đặc tả ở mức chi tiết đã thoả mãn đầy đủ mọi yêu cầu ở mức trên chưa? | Phát hiện thiếu sót: yêu cầu chưa có giải pháp, chưa có test | Không có ô trống ở các cột bắt buộc; mỗi ID nguồn xuất hiện ở ít nhất một dòng |

Ba đặc tính trả lời ba câu hỏi quản lý: **đổi cái này ảnh hưởng gì** (impact), **cái này từ đâu ra** (derivation), **đã đủ chưa** (coverage).

## V. Trace Directions — Các kiểu dò vết

Khi xem xét một tài liệu ở mức giữa, ví dụ đặc tả hệ thống (SPEC), có bốn hướng dò:

```
   Stakeholder needs (BRD Phần 1)
        │  ▲
   (2)  │  │ (4)
        ▼  │
   System requirements (SPEC)   ← tài liệu đang xem xét
        │  ▲
   (1)  │  │ (3)
        ▼  │
   Component specification (DESIGN)
```

| # | Hướng | Câu hỏi khi dò | Phát hiện |
|---|---|---|---|
| 1 | **Forward to** (xuôi xuống mức dưới) | Mọi ý trong SPEC đã được đưa vào DESIGN chưa? | Yêu cầu chưa có giải pháp |
| 2 | **Forward from** (xuôi từ mức trên) | Mọi ý mà BRD đòi hỏi đã có trong SPEC chưa? | Yêu cầu bị rơi khi chuyển tài liệu |
| 3 | **Backward from** (ngược từ mức dưới) | Các ý trong DESIGN có đòi hỏi SPEC phải có ý nào để SPEC đúng và đủ? | SPEC thiếu yêu cầu mà giải pháp ngầm giả định |
| 4 | **Backward to** (ngược về mức trên) | Mỗi ý trong SPEC có dẫn chứng ở BRD không? | Yêu cầu dư thừa, AI hoặc người tự thêm |

Forward bảo đảm **đủ**; backward bảo đảm **đúng và không thừa**. Một lần review phải dò cả hai chiều.

## VI. Trace Link Types — Các kiểu vết

| Kiểu vết | Nghĩa | Ví dụ | Đánh giá |
|---|---|---|---|
| **Dependency** | Phụ thuộc vào gốc | FR-003 "tính ngày phép còn lại" phụ thuộc BR-001 | Hợp lệ |
| **Generalisation / Refinement** | Tổng quát hoá hoặc chi tiết hoá gốc | UC-001 chi tiết hoá BO-01; FR-001 chi tiết hoá một bước của UC-001 | Hợp lệ |
| **Satisfiability** | Làm thoả mãn gốc | Bảng `leave_requests` và action `submitLeave` thoả mãn FR-001; AC-002 kiểm chứng BR-001 | Hợp lệ, là loại vết chính của RTM |
| **Evolution** | Cập nhật, hiệu chỉnh gốc | BR-003 v1.1 đổi ngưỡng duyệt 10 triệu → 20 triệu theo CR-02 | Hợp lệ khi có change request và ghi version |
| **Contribution** | Đóng góp thêm cho gốc | NFR-006 "tối đa 3 bước" góp phần đạt BO-01 | Hợp lệ |
| **Rationalisation** | Giải thích thêm cho vết | D-004 giải thích vì sao FR-007 dùng xuất Excel thay vì tích hợp tự động | Hợp lệ, nên ghi ở DECISIONS |
| **Overlap** | Trùng lặp với gốc hoặc với đặc tả khác | FR-004 và FR-009 cùng mô tả "xuất danh sách nghỉ tháng" | Cần gộp hoặc phân rõ |
| **Conflict** | Mâu thuẫn với gốc | BR-002 "không sửa đơn đã duyệt" trong khi UC-003 cho HR sửa đơn đã duyệt | Phải giải quyết trước khi duyệt |

## VII. Tracing Situations — Các tình huống khi dò vết

Xem xét vết từ tài liệu **nguồn** (ví dụ SPEC) sang tài liệu **đích** (ví dụ DESIGN, phải nhất quán với SPEC):

```
   Nguồn            Đích
   A  ─────────────▶ B      ✔ Đúng: yêu cầu có giải pháp phù hợp
   C  ───────────✖           ✘ Thiếu vết: yêu cầu không có giải pháp
              ✖──────▶ D     ✘ Không dẫn chứng: giải pháp không có yêu cầu nguồn
   E  ─────────────▶ F      ✘ Mâu thuẫn: giải pháp làm trái yêu cầu
   G  ───────┬─────▶ G
             └─────▶ G      ✘ Dư thừa / trùng lặp: một ý được giải quyết nhiều lần
```

| Tình huống | Nhận biết trong RTM | Xử lý |
|---|---|---|
| **Đúng** (A → B) | Ô đích có ID, nội dung khớp, có test đạt | Giữ |
| **Thiếu vết** (C) | ID nguồn không xuất hiện ở cột đích | Bổ sung giải pháp, hoặc ghi rõ dời phase / bỏ kèm lý do và người duyệt |
| **Không dẫn chứng** (D) | Đặc tả đích không có ID nguồn (code, bảng, màn hình "mồ côi") | Hỏi Product Owner: cần thì thêm yêu cầu qua change request; không cần thì gỡ bỏ |
| **Mâu thuẫn** (E, F) | Đích làm khác điều kiện hoặc hành vi của nguồn | Không tự chọn bên đúng; ghi câu hỏi mở (`Q-xx`) cho người duyệt chốt, sửa bên sai |
| **Dư thừa, trùng lặp** (G) | Một nguồn có nhiều đích cùng nội dung, hoặc hai nguồn trùng ý | Gộp về một đặc tả, giữ ID cũ, đánh dấu ID còn lại "Bỏ — gộp vào …" |

## VIII. Example — Ví dụ Open Account

Hệ thống ngân hàng, use case **Open Account** (mở tài khoản). Use case chính *include* các use case con nhận biết khách hàng, nhận biết tài khoản và lưu vào cơ sở dữ liệu, cùng một use case *extend* cho tình huống mở rộng; mỗi use case con được giao cho một thành phần phần mềm (SW component).

**Bước 1 — Phân rã trách nhiệm bằng CRC card** (Class – Responsibility – Collaborator):

| Thành phần | Responsibility (trách nhiệm) | Collaborator (cộng tác) |
|---|---|---|
| **CM** — Customer Manager | Nhận biết khách hàng (get customer data) | BM |
| **AM** — Account Manager | Biết loại tài khoản; biết số dư ban đầu; cung cấp danh mục sản phẩm | BM |
| **DB** — Database | Lưu khách hàng, loại tài khoản, số dư ban đầu; xác nhận | CM, AM |
| **BM** | Thành phần điều phối luồng mở tài khoản, gọi CM và AM | CM, AM |

**Bước 2 — Lập vết:** use case (nguồn) → requirements → functions của từng thành phần → test cases. Mỗi mũi tên là một vết *satisfiability*: đặc tả bên phải dẫn xuất từ và thoả mãn đặc tả bên trái.

**Bước 3 — Ma trận truy vết:**

| Use case | Requirement | Function | Test case |
|---|---|---|---|
| Open Account | FR11 Customer Acknowledge | `CM.GetCustData(Cust.data)` | `FR11_Test01()` |
| | | `CM.Activate(AM, Cust)` | `FR11_Test02()` |
| | FR12 Account Acknowledge | `AM.GetAccType(Acc.type)` | `FR12_Test01()` |
| | | `AM.GetInitBalance(Acc.init)` | `FR12_Test02()` |
| | | `AM.ShowCatalog()` | `FR12_Test03()` |
| | | `AM.Activate(DB, Cust, Acc)` | `FR12_Test04()` |
| | FR13 Register to Database | `DB.Store(Cust.data)` | `FR13_Test01()` |
| | | `DB.Store(Acc.type)` | `FR13_Test02()` |
| | | `DB.Store(Acc.init)` | `FR13_Test03()` |
| | | `DB.Confirm()` | **— (trống)** |

**Bước 4 — Đọc ma trận theo ba đặc tính:**
- **Coverage:** `DB.Confirm()` không có test case → thiếu vết ở mức kiểm thử. Bước xác nhận mở tài khoản chưa được chứng minh là đúng.
- **Impact:** nếu FR12 đổi (ví dụ thêm loại tài khoản tiết kiệm có kỳ hạn), phạm vi phải xem lại là 4 hàm của AM và 4 test `FR12_Test01–04`, cộng `DB.Store(Acc.type)` vì DB cộng tác với AM.
- **Derivation:** `AM.ShowCatalog()` nằm ở FR12 vì người dùng cần chọn loại tài khoản từ danh mục; nếu không tìm được yêu cầu nào đòi hỏi danh mục thì đó là chức năng dư thừa.

## IX. RTM Template — Mẫu ma trận truy vết

### IX.1 Ma trận xuôi (forward RTM)

Mỗi FR một dòng (FR có nhiều AC thì nhiều dòng). Các cột được điền dần theo giai đoạn; cột chưa tới giai đoạn để `—`, cột đã tới giai đoạn mà trống là lỗi coverage.

| BO | UC | FR | BR | NFR | AC | Design | Task | Code / PR | Test | Kết quả | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| BO-01 | UC-001 | FR-001 | BR-001 | NFR-001 | AC-001 | `leave_requests`; action `submitLeave` | M1-01 | `features/leave/actions.ts`; PR !12 | `submit-leave.test.ts › AC-001` | Pass | Đúng BRD |
| BO-01 | UC-001 | FR-001 | BR-001 | — | AC-002 | như trên | M1-01 | như trên | `submit-leave.test.ts › AC-002` | Pass | Đúng BRD |

| Giai đoạn | Cột điền | Người điền | Gate |
|---|---|---|---|
| BRD (FDVC-S03) | BO, UC, FR, BR, NFR, AC | BA / `brd-analyst` | BRD v1.0: mọi FR có UC, BO, AC |
| Project docs | Design, Task | `brd-to-docs`, `init-project` | SPEC Appendix A map đủ mọi mục BRD |
| Implementation | Code / PR | AI agent | Mỗi PR ghi ID FR / AC trong tiêu đề hoặc mô tả |
| Verification | Test, Kết quả | AI agent, QA | Mọi AC của FR P0 có test và Pass |
| Release | Status | AI, Technical Supporter | AS-BUILT: mỗi dòng có Status trong 5 giá trị của FDVC-D01 (`Đúng BRD`, `Thay đổi`, `Bỏ`, `Phát sinh mới`, `Hoãn`) |

### IX.2 Ma trận ngược (backward check)

Dò từ sản phẩm thật về yêu cầu để bắt phần **không dẫn chứng** (tình huống D). Liệt kê thành phần đích, rồi tìm ID nguồn:

| Thành phần đích | Loại | ID nguồn | Kết luận |
|---|---|---|---|
| Màn hình `/reports/overtime` | Màn hình | — | Không dẫn chứng → hỏi Product Owner, CR hoặc gỡ |
| Bảng `holidays` | Bảng dữ liệu | FR-003, BR-001 | Đúng |

### IX.3 Phân tích tác động khi có thay đổi (impact analysis)

Mỗi change request (CR) loại Vừa hoặc Lớn (FDVC-D01 §3.4) kèm một bảng:

| CR | ID nguồn bị đổi | Kiểu vết | Đặc tả bị tác động (theo RTM) | Việc phải làm | Người duyệt |
|---|---|---|---|---|---|
| CR-02 | BR-003 | Evolution | FR-005; AC-011, AC-012; action `approveOrder`; test `approve.test.ts` | Sửa ngưỡng, sửa 2 AC, chạy lại test | Technical Supporter |

## X. Tracing Process — Quy trình dò vết theo giai đoạn

| Thời điểm | Hướng dò | Việc làm | Đầu ra |
|---|---|---|---|
| Duyệt BRD | Forward from Phần 1, backward to Phần 1 | Mỗi PP có gap; mỗi FR có BO, UC; mỗi BR có FR; mỗi FR có AC | BRD §7.4 không có ô trống |
| Sinh SPEC, DESIGN | Forward from BRD, forward to DESIGN | Mọi ID BRD có trong SPEC; mỗi FR P0 có bảng, API, màn hình | SPEC Appendix A |
| Mỗi phiên vibecode | Backward to SPEC | Code mới phải gắn FR / AC; ý tưởng ngoài phạm vi vào BACKLOG Idea Parking Lot | Commit, PR có ID |
| Trước phát hành | Coverage mức test | Mọi AC của FR P0 có test Pass; NFR có phép đo | Kết quả test theo AC |
| Phát hành | Hai chiều, so với baseline | Lập RTM đầy đủ, ma trận ngược, status từng dòng | `AS-BUILT-vX.Y.md` |
| Có change request | Impact | Lọc RTM theo ID đổi, lập bảng IX.3 | CR được duyệt kèm phạm vi |

**Checklist trước khi chốt một RTM:**
- [ ] Không có ID nguồn nào thiếu vết ở cột đích của giai đoạn hiện tại (coverage).
- [ ] Không có thành phần đích nào thiếu ID nguồn (backward, không dư thừa).
- [ ] Không có cặp nguồn – đích mâu thuẫn chưa giải quyết; mâu thuẫn đã ghi `Q-xx`.
- [ ] Không có hai đặc tả trùng ý; đặc tả đã gộp ghi "Bỏ — gộp vào …".
- [ ] Vết *Evolution* có CR và version; vết *Rationalisation* có `D-xxx`.
- [ ] ID giữ nguyên qua mọi tài liệu, không đánh số lại.

## XI. Automation & AI — Tự động hoá và AI hỗ trợ

Truy vết bằng tay nhanh lỗi thời. Giữ cho vết tự sinh được bằng quy ước, rồi để AI lập và rà ma trận:

- **ID trong mọi sản phẩm:** tiêu đề PR và commit ghi ID (`feat(leave): FR-001 gửi đơn nghỉ`); tên test chứa ID AC (`it("AC-002 vượt ngày phép bị chặn")`); comment trên hàm kiểm soát BR ghi ID (`// BR-001`).
- **AI lập RTM:** đọc BRD, SPEC, BACKLOG, tìm ID trong repo và tên test, điền ma trận, đánh dấu ô trống (thiếu vết), thành phần không có ID (không dẫn chứng), và chỗ nội dung lệch nhau (mâu thuẫn).
- **Người quyết định:** AI chỉ phát hiện và đề xuất. Gỡ chức năng, chấp nhận thay đổi hay chọn bên đúng khi mâu thuẫn là quyền của Product Owner và Technical Supporter (FDVC-S01 §VI).

## Appendix: References

- IEEE 610.12-1990, *Standard Glossary of Software Engineering Terminology* — định nghĩa traceability.
- Hull, E., Jackson, K., Dick, J. *Requirements Engineering*, 2nd Edition, Springer, 2005 — impact, derivation, coverage.
- Spanoudakis, G., Zisman, A. *Software Traceability: A Roadmap*, 2005 — các kiểu vết.
- Tài liệu bài giảng *Requirements Traceability* (2011) — các kiểu dò vết, tình huống khi dò vết, ví dụ Open Account.
- ISO/IEC/IEEE 29148 (requirements engineering), ISO/IEC 25010:2023 (mô hình chất lượng).

## Changelog

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-11 | Thuan | Bản phát hành đầu tiên: khái niệm vết và dò vết, các mức đặc tả, ba đặc tính impact / derivation / coverage, bốn hướng dò, tám kiểu vết, năm tình huống, ví dụ Open Account, mẫu RTM xuôi, ngược và impact analysis, quy trình theo giai đoạn |
