# TDD with Agents — vai trò, cách ly, Red / Green / Verify, CI

Vòng Red–Green–Refactor giữ nguyên; mỗi bước có vai trò và quyền hạn rõ để agent không tự chấm bài của mình. Nếu cùng một agent viết cả test lẫn code trong cùng ngữ cảnh, test dễ lặp lại đúng sai lầm của code và luôn pass.

## 1. Vai trò trong dự án vibecode

| Vai trò | Là ai | Được thấy | Được sửa | Không được |
|---|---|---|---|---|
| Người duyệt | Product Owner (I, `then` đúng nghiệp vụ); Technical Supporter (L, ma trận tier 1, cơ chế khoá) | AC, `TEST_REVIEW.md`, báo cáo | AC (qua BRD mới), tier, duyệt ma trận | — |
| Agent Test | Phiên chạy skill này | AC, SYSTEM_DESIGN §3–§6, `prisma/schema.prisma`, `package.json`, `tests/fixtures/`, dòng `export` của code | `docs/testing/`, `tests/`, stub NOT_IMPLEMENTED ở file chưa tồn tại | Đọc thân hàm cài đặt; sửa code; đổi AC hay tier đã xác nhận |
| Agent Dev | Phiên vibecode làm task trong BACKLOG | AC, test hiển (chỉ đọc), code, phản hồi `trace.mjs --feedback` | Code nguồn | Đọc `tests/holdout/`, `docs/testing/`; sửa, xoá, skip test; đổi tier |
| Agent Verify | `trace.mjs`, `test-lock.mjs verify`, CI | Mọi kết quả test | Báo cáo | Sửa code hay test |

Khuyến nghị: Agent Test và Agent Dev chạy ở **hai phiên khác nhau** (khác ngữ cảnh); dùng model khác nhau nếu có thể. Phiên đang vibecode mà người dùng gọi skill này: dừng làm code, chạy skill trong phiên mới hoặc subagent chỉ nhận AC và hợp đồng.

## 2. Cơ chế bắt buộc (không chỉ dựa vào lời dặn)

| Mức | Cơ chế | Chặn được |
|---|---|---|
| Bắt buộc | `node <skill>/scripts/test-lock.mjs verify` trong CI và trước khi đánh dấu task `done` | Sửa, xoá file test sau Red; `.skip`, `.only`, `.todo` |
| Bắt buộc | Bản ghi Red trong `docs/testing/test-lock.json` cho mọi TC | Test pass ngay từ đầu |
| Khuyến nghị | Quy tắc trong `AGENT.md` của dự án: Agent Dev không đọc `tests/holdout/`, `docs/testing/`, không sửa `tests/` | Agent Dev nhìn TC ẩn |
| Khuyến nghị | Phiên Agent Dev thêm `permissions.deny` cho `Read(tests/holdout/**)`, `Read(docs/testing/**)`, `Edit(tests/**)`, `Write(tests/**)` (Claude Code `.claude/settings.local.json` của phiên dev) | Đọc TC ẩn, sửa test bằng tay |
| Khuyến nghị | GitLab: CODEOWNERS / protected path cho `tests/**`, `docs/testing/**`; CI từ chối merge request vừa sửa test vừa sửa code nguồn nếu không có phê duyệt | Commit lẫn test và code |

Skill **không tự thêm** các cấu hình trên; đề xuất ở bàn giao và chỉ thêm khi người dùng đồng ý.

## 3. Bốn bước

1. **Red (Agent Test).** Viết test từ ma trận đã duyệt, chạy, mọi TC phải fail **đúng lý do**: assertion lệch hoặc `NOT_IMPLEMENTED` (E2E: không thấy màn hình / phần tử). Sai lý do: lỗi cú pháp, import, biến chưa khai báo, lỗi kiểu, fixture, không kết nối được database. `test-lock.mjs red` kiểm điều này, rồi ghi hash file test và bản ghi Red. Fail sai lý do thì **sửa test hoặc fixture**, tối đa 3 vòng; quá thì dừng, báo người.
2. **Green (Agent Dev).** Viết code đơn giản nhất để test hiển pass. Chạy test không gồm holdout: `pnpm vitest run --exclude "tests/holdout/**"`. Phản hồi chỉ gồm `trace.mjs --feedback` (tên TC fail, expected / actual rút gọn), không gửi toàn bộ log. Tối đa 5 vòng; quá thì dừng, báo người.
3. **Refactor (Agent Dev).** Dọn code khi mọi test vẫn xanh; không đổi hành vi, không sửa test.
4. **Verify (Agent Verify).** Chạy đủ cổng CI (§5), gồm TC ẩn, rồi `trace.mjs` đối chiếu AC.

## 4. Lỗi đặc trưng của AI và cách chặn

| Hành vi sai | Dấu hiệu | Chặn bằng |
|---|---|---|
| Hard-code kết quả để qua test | Code có nhánh `if` theo đúng giá trị của test | Property-based, TC ẩn, mutation |
| Test tautological | Expected tính bằng chính hàm đang test | `then` là hằng số từ AC; `matrix-check` cảnh báo `then` dạng phép tính |
| Sửa / xoá test cho pass | Diff chạm file test | `test-lock.mjs verify`, quyền ghi |
| Test pass ngay lần đầu | Không có bản ghi Red | `test-lock.mjs red` từ chối ghi khoá |
| Gọi API / thư viện không tồn tại | Lỗi runtime, import | Chạy thật trong CI; stub đúng contract |
| Phủ nhiều dòng nhưng assert yếu | Coverage cao, mutation score thấp | Mutation score ở module tier 1 |
| Bám test thay vì hành vi | TC ẩn fail khi TC hiển pass | `trace.mjs` đánh dấu "nghi code bám test" |

## 5. Cổng CI — từ rẻ tới đắt, dừng ở cổng đầu tiên fail

| Cổng | Kiểm | Lệnh (stack chuẩn) | Chạy khi |
|---|---|---|---|
| 0 Tĩnh | Lint, typecheck, secret, audit | `pnpm lint && pnpm tsc --noEmit && pnpm audit --prod` | Mỗi commit |
| 1 Unit | TC unit của module đổi | `pnpm vitest run tests/unit/<module>` | Mỗi commit |
| 2 Integration | TC integration của module đổi | `pnpm vitest run tests/integration/<module>` | Mỗi merge request |
| 3 E2E smoke | Journey sống còn | `pnpm playwright test` | Merge vào nhánh chính, trước release |
| 4 Mutation | Phần code đổi của module tier 1 | `pnpm stryker run` | Merge request chạm module tier 1, hoặc chạy đêm |
| 5 Đối chiếu AC | Mọi AC tier 1, 2 Đạt, kể cả TC ẩn | `node <skill>/scripts/test-lock.mjs verify && node <skill>/scripts/trace.mjs . --report .testrun/all.json --mutation reports/mutation/mutation.json` | Mỗi merge request |

Lấy báo cáo JSON: `pnpm vitest run --reporter=json --outputFile=.testrun/all.json`; Playwright: `PLAYWRIGHT_JSON_OUTPUT_NAME=.testrun/e2e.json pnpm playwright test --reporter=json`. Thêm `.testrun/` và `reports/` vào `.gitignore`.

**Chạy chọn lọc** theo module bị đổi (bảng `config.modules`); chạy toàn bộ mỗi đêm hoặc trước release. **Flaky:** dữ liệu cô lập cho từng TC, seed cố định, đồng hồ giả lập; TC không ổn định bị cách ly và sửa trong một ngày làm việc; retry tối đa một lần và phải ghi nhận.

## 6. Khi TC fail, ai sửa gì

| Nguyên nhân | Dấu hiệu | Hành động | Ai |
|---|---|---|---|
| Code sai | TC khớp chữ AC, code lệch | Sửa code | Agent Dev |
| TC sai | TC không khớp chữ AC | Sửa TC, người duyệt xác nhận, chạy lại `test-lock.mjs red --acs AC-xxx` | Agent Test + người |
| AC sai / thiếu | TC và code đều đúng chữ AC nhưng không phải điều người dùng muốn | Sửa AC trong BRD, sinh lại TC chỉ cho AC đó | BA/PO |
| Môi trường / flaky | Kết quả không ổn định | Cách ly TC, sửa nguyên nhân | Dev |

Quy tắc cứng: **không bao giờ sửa test để khớp code.** Test chỉ đổi khi AC đổi hoặc test sai so với AC.

## 7. Trạng thái một AC (do `trace.mjs` tính)

| Trạng thái | Nghĩa | Hệ quả |
|---|---|---|
| Đạt | Mọi TC của AC pass trên commit hiện tại; tier 1 còn cần TC ẩn pass và mutation score module đạt ngưỡng | — |
| Chờ mutation | Tier 1, TC đều pass nhưng chưa có mutation score | Chạy cổng 4 |
| Không đạt | Có TC fail, hoặc mutation dưới ngưỡng | Quay về Green; không sửa TC |
| Chưa kiểm | AC tier 1, 2 không có TC hoặc TC không chạy | Chặn merge |
| Mơ hồ | AC chưa qua cổng lint | Trả BA/PO |
| Chưa kiểm riêng | Tier 3, phủ bởi smoke / journey | Ghi chú |
