# Nhật ký Mini project 1

Đề đã chọn (`library`, `expenses` hoặc `room-booking`): `library`
Bản Antigravity: [CẦN BỔ SUNG]
Mô hình agent đã dùng: [CẦN BỔ SUNG]
Preset quyền (Settings > General > Global Permissions > Permission preset): [CẦN BỔ SUNG]
Hết hạn mức (nếu có, ghi từ lượt nào, phần nào tự làm): [CẦN BỔ SUNG] (không ghi nhận hết hạn mức trong hội thoại này; các hội thoại trước nếu có chưa xác minh)

## 1. Nhật ký làm việc với agent (AI-2)

Mỗi lượt gửi cho agent một dòng, đánh số 1, 2, 3... theo thứ tự gửi. Cột Bước ghi `Brainstorm`, `Plan` hoặc `Task k` (ví dụ `Task 3`). Lượt Brainstorm là các lượt hỏi đáp tới khi agent ghi spec; lượt Plan và lượt đầu của mỗi task gửi ở một hội thoại mới. Cột "Agent đáp" tóm tắt câu agent hỏi (giữ dấu ?), điều agent đề xuất, hoặc việc agent đã làm (tệp nào, lệnh nào, kết quả agent báo). Cột "Quyết định chốt" ghi điều đã chốt sau lượt đó (để trống nếu chưa chốt gì).

| Lượt | Bước | Mình gửi gì (tóm tắt) | Agent đáp: hỏi gì, đề xuất gì, làm gì | Quyết định chốt |
|---|---|---|---|---|
| 0 (trước hội thoại này) | Brainstorm / Khởi tạo | `[CẦN BỔ SUNG]` — không truy xuất được hội thoại trước. Git ghi nhận `436b70a` (18:19:43 +0700, tệp phát), `aad9327` (18:19:49 +0700, thêm `AGENTS.md`), và bản nháp `docs/specs/library.md` có sẵn lúc mở hội thoại này. | `[CẦN BỔ SUNG]` | `[CẦN BỔ SUNG]` |
| 1 | Spec (Review & Refine) | Yêu cầu rà soát và tinh chỉnh `docs/specs/library.md` theo 5 mục: viết lại User Story theo tên sách, thêm AC chuẩn hóa/trim mã & giữ casing lỗi `"Không có ..."`, AC `books.json` rỗng (`[]`), AC chuẩn hóa `đ` cả từ khóa & `book.name`, tăng cường AC toàn vẹn 3 tệp JSON. Không sửa `contract.md`/code/data/test, không duyệt Spec, không commit. | Agent sửa duy nhất `docs/specs/library.md` (lên 296 dòng, AC #1–#37), kiểm cú pháp `vm.Script` 4 lệnh `node -e` (`SYNTAX OK`), kiểm timestamp chỉ có `docs/specs/library.md` đổi. Giữ nguyên trạng thái chờ duyệt. | Chưa chốt duyệt (chờ Final Review). |
| 2 | Spec (Kiểm tra Git) | Người dùng tự chạy `git add -N docs/specs/library.md`, `git diff --stat`, `git diff --check`, `git status --short` và dán kết quả (chỉ có `docs/specs/library.md`, 296 dòng, không lỗi whitespace). | Agent xác nhận output sạch (cảnh báo LF→CRLF là chuẩn Windows) và nhắc cập nhật dòng duyệt, `git add` và commit sau khi đọc xong. | Chuyển sang bước Final Review Spec. |
| 3 | Spec (Final Review) | Yêu cầu FINAL REVIEW chỉ đọc cho `docs/specs/library.md` đối chiếu `contract.md`, `AGENTS.md`, source/fixture; không sửa file, không đổi trạng thái, không commit. | Agent đọc `src/dates.js`, `docs/specs/library.md`, `docs/contract.md`; báo kết quả **PASS** (0 lỗi chặn), liệt kê một số lưu ý nhỏ không chặn (câu ghép tham số dòng 14, độ phủ phụ về ưu tiên lỗi đồng thời, `Đ` in hoa, `TODAY` khác, `search ""`). | Đủ điều kiện duyệt Spec. |
| 4 | Spec (Cập nhật trạng thái duyệt) | Yêu cầu chỉ đổi dòng 3 `docs/specs/library.md` thành `Người duyệt: Người thực hiện · Trạng thái: đã duyệt`; không sửa nội dung khác, không lập Plan, không commit. | Agent sửa đúng 1 dòng tại dòng 3 (`19988` → `20002` bytes, +14 bytes), đọc lại xác nhận. Báo `git diff` bị chặn `Access is denied` trong sandbox lúc đó; xác minh bằng timestamp chỉ `docs/specs/library.md` đổi. | Spec đã duyệt; người dùng commit thành `4cc8b4c` (18:32:54 +0700). |
| 5 | Plan | Yêu cầu lập Implementation Plan tại `docs/plans/library.md` dựa trên Spec đã duyệt, `contract.md`, `AGENTS.md`; không viết code, không commit. | Agent tạo duy nhất `docs/plans/library.md` (ban đầu có Task 1–5 + Task 6 đề xuất tạo `test/spec.test.js`), sửa mốc kỳ vọng `npm test` sau Task 2 từ 10/18 thành 12/18, kiểm cú pháp 4 lệnh `node -e` (`SYNTAX OK`). | Chưa chốt (phát hiện vấn đề tạo file trong `test/` ở lượt 6). |
| 6 | Plan (Chỉnh sửa Task 6) | Yêu cầu sửa `docs/plans/library.md`: giữ Task 1–5, bỏ `test/spec.test.js`, đổi Task 6 thành Final Verification & Regression Testing không chạm `test/`; không sửa file khác, không commit. | Agent sửa duy nhất `docs/plans/library.md` (391 dòng), loại bỏ mọi tham chiếu `spec.test.js`, bổ sung lệnh kiểm trực tiếp AC #1–#37 và các ca biên (ưu tiên lỗi đồng thời `borrow`, `Đ` in hoa, `overdue` cùng hạn, `TODAY=2026-12-19`, `search ""`, `return PM008`, `return PM004 + books`), kiểm cú pháp 8/8 lệnh `node -e` (`SYNTAX OK`). | Chốt Plan; người dùng commit thành `03071f3` (18:40:02 +0700). |
| 7 | Task 1 (Triển khai) | Yêu cầu triển khai Task 1 (`src/helpers.js` + lệnh `books` trong `src/app.js`), không làm trước Task 2–6, không sửa file bảo vệ, không commit. | Agent tạo `src/helpers.js` (5 hàm thuần) và sửa `src/app.js` (thêm `cmdBooks`, `switch (cmd)` giữ `USAGE` 4 dòng). Chạy `node scripts/try.js books` (PASS, exit 0), unit check in-memory (`HELPERS OK`), `npm test` (4/18 pass, 14 fail — nêu rõ ca `borrow: báo lỗi thì dữ liệu giữ nguyên` pass tạm). Báo `git status` bị chặn sandbox lúc đó. | Người dùng commit thành `b8a502f` (18:45:47 +0700). |
| 8 | Task 2 (Triển khai) | Yêu cầu triển khai lệnh `borrow` trong `src/app.js` (6 bước validation, `nextLoanCode`, giữ casing đã trim, không ghi khi lỗi), chạy AC #2–#13 & `npm test`, không commit. | Agent sửa duy nhất `src/app.js` (+67/-3), chạy AC #1–#13 (PASS), kiểm fixture cô lập (`PM001`, byte-for-byte unchanged khi lỗi, whitespace arg, `pm009`→`PM010` — PASS), `npm test` (12/18 pass, 6 fail `return`/`overdue`). Hiển thị diff thủ công vì `git` bị chặn sandbox. | Chờ xác minh và commit ở lượt 9. |
| 9 | Task 2 (Verify & Commit) | Yêu cầu chạy `git status`, `git diff --check`, `git diff -- src/app.js`, `npm test`, rồi commit `src/app.js` và kiểm `git status`, `git log --oneline -6`. | Agent chạy ngoài sandbox cho `git` (PowerShell): xác nhận chỉ `src/app.js` đổi, 0 lỗi whitespace; `npm test` 12/18 pass, 6 fail. Commit `2ffa828` (18:53:03 +0700), working tree clean. | Đã commit `2ffa828`. |
| 10 | Task 3 (Triển khai) | Yêu cầu triển khai `cmdReturn(args)` trong `src/app.js` (3 bước validation, `today()`, `daysBetween()`, `writeData`), chạy `git status`, `git diff --check`, `npm test` và AC #14–#20; không commit. | Agent sửa duy nhất `src/app.js` (+28/-1). Chạy AC #14–#20 + 3 ca biên (`"   "`, `PM008`, `PM004 + books`) — PASS; `git status` chỉ `src/app.js`, `git diff --check` exit 0; `npm test` 16/18 pass, 2 fail (`overdue`). | Chờ xác minh và commit ở lượt 11. |
| 11 | Task 3 (Verify & Commit) | Yêu cầu chạy `git status`, `git diff --check`, `git diff -- src/app.js`, `npm test`, rồi commit `src/app.js` và kiểm `git status`, `git log --oneline -7`. | Agent xác nhận chỉ `src/app.js` đổi, 0 lỗi whitespace, `npm test` 16/18 pass, 2 fail (`overdue`). Commit `fcc9195` (18:55:11 +0700), working tree clean. | Đã commit `fcc9195`. |
| 12 | Task 4 (Triển khai) | Yêu cầu triển khai `cmdOverdue()` trong `src/app.js` (lọc `return_date === null && due_date < currentDate`, sắp `due_date` rồi `code`, không mutate mảng gốc), chạy kiểm tra và `npm test`; không commit. | Agent sửa duy nhất `src/app.js` (+22). Chạy AC #21–#22 (PASS), fixture tie-break & loại trừ trả rồi/đến hạn (PASS), `TODAY=2026-12-19` & unchanged (PASS), `git status`/`git diff --check` (sạch), `npm test` 18/18 pass. | Chờ xác minh và commit ở lượt 13. |
| 13 | Task 4 (Verify & Commit) | Yêu cầu chạy `git status`, `git diff --check`, `git diff -- src/app.js`, `npm test`, rồi commit `src/app.js` và kiểm `git status`, `git log --oneline -8`. | Agent xác nhận chỉ `src/app.js` đổi, 0 lỗi whitespace, `npm test` 18/18 pass. Commit `6c7db74` (18:58:28 +0700), working tree clean. | Đã commit `6c7db74`. |
| 14 | Task 5 (Triển khai) | Yêu cầu triển khai `cmdSearch(args)` và cập nhật `USAGE` trong `src/app.js` (tái sử dụng `normalizeQuery`, `normalizeText`, `formatBookLine`), chạy kiểm tra và `npm test`; không commit. | Agent sửa duy nhất `src/app.js` (+21/-1). Giữ nguyên `src/helpers.js`. Chạy AC #23–#37 + 2 ca biên (`ĐO THI`, `search ""`) — PASS (lưu ý batch `try.js` exit 1 vì AC #37 kỳ vọng exit 1), `git status`/`git diff --check` (sạch), `npm test` 18/18 pass. | Chờ xác minh và commit ở lượt 15. |
| 15 | Task 5 (Verify & Commit) | Yêu cầu chạy `git status`, `git diff --check`, `git diff -- src/app.js`, `npm test`, rồi commit `src/app.js` và kiểm `git status`, `git log --oneline -9`. | Agent xác nhận chỉ `src/app.js` đổi, 0 lỗi whitespace, `npm test` 18/18 pass. Commit `de7fc12` (19:01:04 +0700), working tree clean. | Đã commit `de7fc12`. |
| 16 | Task 6 (Final Verification) | Yêu cầu kiểm chứng chỉ đọc toàn bộ dự án (Git, `npm test`, review 5 lệnh, kiểm file bảo vệ so với `436b70a`, kiểm `submission/work-log.md`). Không sửa file, không commit. | Agent xác nhận working tree clean, 5 implementation commits đúng thứ tự, không file bảo vệ nào đổi (`data/`, `test/`, `docs/contract.md`, `package.json`, `src/store.js`, `src/dates.js`, `scripts/try.js`, và `AGENTS.md` từ `aad9327`), `npm test` 18/18 pass, sweep cô lập 49/49 pass. Phát hiện `submission/work-log.md` còn là template trống → xếp loại `NOT READY` cho bài nộp tổng thể. | Cần hoàn thiện `submission/work-log.md`. |
| 17 | Work-log | Yêu cầu hoàn thiện `submission/work-log.md` trung thực từ bằng chứng thực tế, không bịa prompt hay quyết định AI-0, không sửa file khác, không commit. | Agent đọc Git log `--stat`, trích nguyên văn 17 prompt từ `transcript.jsonl` của hội thoại này và điền `submission/work-log.md`; đánh dấu `[CẦN BỔ SUNG]` / `[CHƯA XÁC MINH]` / `[KHÔNG TRUY XUẤT ĐƯỢC PROMPT GỐC]` ở các chỗ thiếu bằng chứng. | Đang chờ người dùng bổ sung thông tin còn thiếu và rà soát AI-0. |

## 2. Duyệt spec và plan (AI-0)

Mỗi chỗ đã đọc kỹ khi duyệt là một dòng: chỗ giữ nguyên vì đúng, chỗ tự sửa hoặc thêm. Cột Tài liệu ghi `Spec` hoặc `Plan`. Quyết định ghi `Giữ`, `Sửa` hoặc `Loại bỏ`. Lý do dẫn hợp đồng, dữ liệu hoặc lệnh đã chạy.

| STT | Tài liệu | Chỗ | Quyết định | Lý do |
|---|---|---|---|---|
| 1 | Spec | User Story (dòng 7), AC mã không phân biệt hoa/thường & trim & giữ casing lỗi `"Không có ..."` (#3, #7, #9, #15, #19), AC `books.json` rỗng (#33), AC chuẩn hóa `đ` cả từ khóa & `book.name` (#29), AC toàn vẹn 3 tệp JSON (#31) | Sửa | Có bằng chứng từ yêu cầu Lượt 1 do người dùng gửi để tinh chỉnh `docs/specs/library.md` cho khớp `docs/contract.md` và thiết kế `search` đã chốt. (Bản thân việc sửa tệp do Agent thực hiện theo yêu cầu.) |
| 2 | Spec | Trạng thái duyệt dòng 3 (`Người duyệt: Người thực hiện · Trạng thái: đã duyệt`) và kiểm tra `git add -N` / `git diff --stat` / `git diff --check` / `git status --short` | `[CHƯA XÁC MINH]` | Người dùng đã tự chạy kiểm tra Git ở Lượt 2 và chỉ đạo đổi trạng thái duyệt ở Lượt 4 sau báo cáo Final Review của Agent; chưa có bằng chứng độc lập người dùng đã đọc từng dòng AC #1–#37 ngoài các mục nêu trên. |
| 3 | Plan | Task 6 (đề xuất tạo `test/spec.test.js`) | Sửa | Có bằng chứng từ yêu cầu Lượt 6: người dùng phát hiện giới hạn không chỉnh sửa thư mục `test/`, yêu cầu bỏ `test/spec.test.js` và đổi Task 6 thành Final Verification & Regression Testing. (Việc sửa tệp do Agent thực hiện theo yêu cầu.) |
| 4 | Plan | Các mục còn lại của Task 1–5 và ma trận AC trong `docs/plans/library.md` | `[CHƯA XÁC MINH]` | Không có bằng chứng người dùng đã tự duyệt chi tiết từng dòng ngoài việc phát hiện vấn đề Task 6 ở Lượt 6 và commit `03071f3`. |

## 3. Kiểm từng task (AI-0)

Mỗi task của plan một dòng, ghi sau khi đã tự chạy lệnh kiểm và đọc diff, trước khi commit task đó. Cột Commit ghi 7 ký tự đầu mã commit `Task k` (`git log --oneline`). Cột Ai làm ghi `Agent` hoặc `Tự làm` (khi hết hạn mức). Cột Lệnh kiểm ghi lệnh đã chạy trong dấu `` ` ``. Quyết định ghi `Giữ` (nhận bản agent), `Sửa` (sửa tay hoặc gửi một lượt `Còn lỗi:`) hoặc `Loại bỏ` (bỏ phần agent làm thừa hoặc sai). Ghi chú nói đã sửa gì, bỏ gì, vì sao.

| Task | Commit | Ai làm | Lệnh kiểm đã chạy | Kết quả | Quyết định | Ghi chú |
|---|---|---|---|---|---|---|
| Task 1 (`helpers` + `books`) | `b8a502f` | Agent (commit do người dùng thực hiện ngoài hội thoại) | Agent chạy: `node scripts/try.js books`, `npm test`, kiểm unit in-memory cho `src/helpers.js`. Lệnh người dùng tự chạy: `[CHƯA XÁC MINH]`. | Agent báo: `books` PASS (exit 0), `HELPERS OK`, `npm test` 4/18 pass, 14 fail (`borrow`/`return`/`overdue`). | `[CẦN BỔ SUNG]` | `src/helpers.js` (+41) và `src/app.js` (+16/-2). Lưu ý: ca `borrow: báo lỗi thì dữ liệu giữ nguyên` pass tạm do `borrow` rơi vào `USAGE`. |
| Task 2 (`borrow`) | `2ffa828` | Agent (commit qua Agent theo Lượt 9) | Agent chạy: `node scripts/try.js` cho AC #1–#13, script fixture cô lập, `git status`, `git diff --check`, `git diff -- src/app.js`, `npm test`. Lệnh người dùng tự chạy: `[CHƯA XÁC MINH]`. | Agent báo: AC #1–#13 PASS, extra checks PASS, `git diff --check` exit 0, `npm test` 12/18 pass, 6 fail (`return`/`overdue`). | `[CẦN BỔ SUNG]` | `src/app.js` (+67/-3). Đã được commit `2ffa828` theo chỉ đạo Lượt 9. |
| Task 3 (`return`) | `fcc9195` | Agent (commit qua Agent theo Lượt 11) | Agent chạy: `node scripts/try.js` cho AC #14–#20 + 3 ca biên, `git status`, `git diff --check`, `git diff -- src/app.js`, `npm test`. Lệnh người dùng tự chạy: `[CHƯA XÁC MINH]`. | Agent báo: AC #14–#20 và 3 ca biên PASS, `git diff --check` exit 0, `npm test` 16/18 pass, 2 fail (`overdue`). | `[CẦN BỔ SUNG]` | `src/app.js` (+28/-1). Đã được commit `fcc9195` theo chỉ đạo Lượt 11. |
| Task 4 (`overdue`) | `6c7db74` | Agent (commit qua Agent theo Lượt 13) | Agent chạy: `node scripts/try.js` cho AC #21–#22, fixture tie-break & `TODAY=2026-12-19`, `git status`, `git diff --check`, `git diff -- src/app.js`, `npm test`. Lệnh người dùng tự chạy: `[CHƯA XÁC MINH]`. | Agent báo: AC #21–#22 và ca biên PASS, `git diff --check` exit 0, `npm test` 18/18 pass (exit 0). | `[CẦN BỔ SUNG]` | `src/app.js` (+22). Đã được commit `6c7db74` theo chỉ đạo Lượt 13. |
| Task 5 (`search` + `USAGE`) | `de7fc12` | Agent (commit qua Agent theo Lượt 15) | Agent chạy: `node scripts/try.js` cho AC #23–#28, #30–#32, #34–#37, fixture cô lập AC #29a/#29b/#31/#33 + `ĐO THI`/`search ""`, `git status`, `git diff --check`, `git diff -- src/app.js`, `npm test`. Lệnh người dùng tự chạy: `[CHƯA XÁC MINH]`. | Agent báo: AC #23–#37 và ca biên PASS, 3 tệp JSON không đổi từng byte, `git diff --check` exit 0, `npm test` 18/18 pass (exit 0). | `[CẦN BỔ SUNG]` | `src/app.js` (+21/-1). Đã được commit `de7fc12` theo chỉ đạo Lượt 15. |
| Task 6 (Final Verification) | (không commit) | Agent (chỉ kiểm chứng) | Agent chạy: `git status`, `git diff --check`, `git log --oneline --decorate -10`, `git diff --stat 436b70a..HEAD`, kiểm file bảo vệ, `npm test`, sweep cô lập 49 kiểm tra (AC #1–#37 + 11 ca biên). Lệnh người dùng tự chạy: `[CHƯA XÁC MINH]`. | Agent báo: working tree clean, file bảo vệ nguyên vẹn, `npm test` 18/18 pass, sweep 49/49 pass; phát hiện `submission/work-log.md` còn trống → `NOT READY`. | `[CHƯA XÁC MINH]` | Không sửa file nào và không commit. |

## 4. Yêu cầu đã gửi

Chép nguyên văn từng lượt đã gửi, mỗi lượt một mục `### Lượt n`.

### Lượt trước hội thoại này (tạo `AGENTS.md` và bản thảo Spec ban đầu)

[KHÔNG TRUY XUẤT ĐƯỢC PROMPT GỐC]

### Lượt 1

```text
# TASK: Review and Refine Library Spec

You are acting as a Senior Business Analyst and QA Engineer.

## Context
Review and refine the existing specification:

`docs/specs/library.md`

The fixed assignment contract is:

`docs/contract.md`

The contract is immutable and must never be modified.

## Objectives

Make only the necessary changes to `docs/specs/library.md`:

1. Rewrite the User Story so it accurately describes searching books by name, not by topic or category.
2. Add acceptance criteria verifying that book codes, reader codes, and loan codes:
   - Are case-insensitive.
   - Ignore leading and trailing whitespace.
   - Preserve the user's trimmed input casing in "Không có ..." error messages, as required by the contract.
3. Add an independent acceptance criterion for `search` when `books.json` is empty (`[]`):
   - Output: `Không có sách phù hợp`
   - Exit code: 0
   - Use an isolated APP_DATA fixture. Do not modify original data.
4. Add a search acceptance criterion verifying normalization of `đ` in both the search keyword and `book.name`.
   - Use an isolated fixture containing a book name with `đ`.
   - Do not modify original data.
5. Strengthen the data-integrity acceptance criterion:
   - Compare books.json, readers.json, and loans.json before and after search.
   - All three files must remain unchanged.

## Strict Constraints

- Modify only `docs/specs/library.md`.
- Do not modify `docs/contract.md`.
- Do not modify `src/`, `data/`, `test/`, `scripts/`, `package.json`, or `AGENTS.md`.
- Do not install npm packages.
- Do not implement application code.
- Do not run git commands or create commits.
- Preserve all existing valid acceptance criteria.
- Every new acceptance criterion must include:
  - A complete executable test command or a clearly specified fixture-based test procedure.
  - Exact expected output.
  - Expected exit code.
- Keep the specification consistent with the fixed contract.
- Do not invent behavior that is not supported by the contract or the approved search design.

## Final Verification

After editing:
1. Inspect the complete updated spec.
2. Confirm that all four original commands remain unchanged.
3. Confirm that the new `search` command remains within its approved scope.
4. Confirm that only `docs/specs/library.md` was modified.
5. Report the changes and any remaining limitations.

Do not mark the spec as approved. Leave the reviewer and approval status unchanged until the human reviewer approves it.
```

### Lượt 2

```text
PS C:\Users\nguye\Downloads\mini-project-1-session-09\session-09-mini-project\submission\library> git add -N docs/specs/library.md
PS C:\Users\nguye\Downloads\mini-project-1-session-09\session-09-mini-project\submission\library> git diff --stat
warning: in the working copy of 'docs/specs/library.md', LF will be replaced by CRLF the next time Git touches it
 docs/specs/library.md | 296 ++++++++++++++++++++++++++++++++++++++++++++++++++
 1 file changed, 296 insertions(+)  
PS C:\Users\nguye\Downloads\mini-project-1-session-09\session-09-mini-project\submission\library> git diff --check
warning: in the working copy of 'docs/specs/library.md', LF will be replaced by CRLF the next time Git touches it
PS C:\Users\nguye\Downloads\mini-project-1-session-09\session-09-mini-project\submission\library> git status
 --short
 A docs/specs/library.md
PS C:\Users\nguye\Downloads\mini-project-1-session-09\session-09-mini-project\submission\library>
```

### Lượt 3

```text
Hãy thực hiện FINAL REVIEW cho tài liệu `docs/specs/library.md` trước khi tôi duyệt Spec.

**Yêu cầu:**
1. Đọc toàn bộ `docs/specs/library.md`.
2. Đọc `docs/contract.md` để đối chiếu các yêu cầu bắt buộc.
3. Đọc `AGENTS.md` và các source/fixture liên quan để kiểm tra tính khả thi.
4. Kiểm tra:
   - User Story và phạm vi chức năng.
   - Tính đầy đủ, rõ ràng, kiểm thử được của tất cả AC 1–37.
   - Thứ tự validation và thông báo lỗi có khớp contract không.
   - Lệnh `search` có đặc tả nhất quán về chuẩn hóa tiếng Việt, khoảng trắng, tìm kiếm substring và thứ tự kết quả không.
   - Các fixture `APP_DATA`, `TODAY`, mã thoát, stdout/stderr.
   - Các AC có mâu thuẫn hoặc trùng lặp không.
   - Phần ngoài phạm vi có nhất quán không.
5. Không sửa bất kỳ file nào. Chỉ review và báo cáo.

**Đầu ra:**
- PASS hoặc NEEDS REVISION.
- Những điểm đã đạt.
- Danh sách lỗi/mâu thuẫn cụ thể (nếu có), kèm số AC.
- Những điểm còn thiếu hoặc chưa kiểm chứng được.
- Kết luận có đủ điều kiện duyệt Spec hay chưa.

Không tự ý đổi trạng thái duyệt hoặc tạo commit.
```

### Lượt 4

```text
Spec `docs/specs/library.md` đã được FINAL REVIEW với kết quả PASS.

Hãy thực hiện duy nhất các việc sau:

1. Mở `docs/specs/library.md`.
2. Tìm dòng thông tin người duyệt và trạng thái hiện tại:
   `Người duyệt: (chờ) · Trạng thái: chờ duyệt`
3. Cập nhật thành:
   `Người duyệt: Người thực hiện · Trạng thái: đã duyệt`
4. Không chỉnh sửa bất kỳ nội dung nào khác trong Spec.
5. Không sửa file khác, không tạo Plan, không chạy implementation và không commit.

Sau khi sửa:
- Đọc lại dòng thông tin duyệt.
- Kiểm tra diff để chứng minh chỉ có đúng một dòng metadata thay đổi.
- Báo cáo các file đã thay đổi.
```

### Lượt 5

```text
Bạn đóng vai trò Senior Software Engineer, hãy lập Implementation Plan cho dự án CLI quản lý thư viện `library`.

## Bối cảnh
- Spec đã được duyệt: `docs/specs/library.md`.
- Contract cố định: `docs/contract.md`.
- Quy ước dự án: `AGENTS.md`.
- Dự án sử dụng Node.js thuần, CommonJS, không cài thêm npm package.
- Chức năng gồm 4 lệnh theo contract: `books`, `borrow`, `return`, `overdue`, và chức năng mới `search`.

## Nhiệm vụ
1. Đọc toàn bộ `AGENTS.md`, `docs/contract.md`, `docs/specs/library.md`.
2. Kiểm tra cấu trúc repo và các file trong `src/`, `scripts/`, `test/`, `data/`.
3. Phân tích hiện trạng code và xác định các phần cần triển khai.
4. Tạo tài liệu `docs/plans/library.md`.

## Yêu cầu đối với Plan
- Chia thành các task nhỏ, độc lập tương đối và có thứ tự phụ thuộc rõ ràng.
- Mỗi task cần có:
  - Mục tiêu.
  - File được phép tạo hoặc chỉnh sửa.
  - Các bước thực hiện cụ thể.
  - Tiêu chí hoàn thành.
  - Lệnh kiểm tra/test.
  - Commit message đề xuất.
- Bao phủ toàn bộ AC trong Spec, không bỏ sót chức năng hoặc trường hợp lỗi.
- Ưu tiên triển khai theo từng vertical slice hoặc nhóm chức năng hợp lý.
- Có bước chạy `npm test` và kiểm tra toàn bộ AC.
- Không sửa `docs/contract.md`, `test/contract.test.js`, `data/`, `package.json`.
- Không cài npm package.
- Không triển khai code trong giai đoạn này.

## Giới hạn
- Chỉ được tạo hoặc chỉnh sửa `docs/plans/library.md`.
- Không chỉnh sửa Spec hoặc các file source.
- Không commit.
- Không tự ý thay đổi yêu cầu đã duyệt.

Sau khi hoàn thành, báo cáo:
1. Danh sách task theo thứ tự.
2. Dependency giữa các task.
3. File dự kiến thay đổi ở từng task.
4. Các rủi ro hoặc điểm cần chú ý.
5. Xác nhận chỉ có `docs/plans/library.md` được tạo hoặc chỉnh sửa.
```

### Lượt 6

```text
Hãy chỉnh sửa `docs/plans/library.md` theo yêu cầu sau.

**Vấn đề:** Task 6 hiện đề xuất tạo `test/spec.test.js`, nhưng bài tập có giới hạn không chỉnh sửa thư mục `test/`.

**Yêu cầu:**

1. Giữ nguyên Task 1–5.
2. Chỉnh Task 6 thành giai đoạn Final Verification & Regression Testing.
3. Không tạo hoặc chỉnh sửa bất kỳ file nào trong `test/`.
4. Task 6 cần:
   - Chạy toàn bộ AC #1–#37 theo `docs/specs/library.md`.
   - Chạy `npm test`, xác nhận 18/18 contract tests pass.
   - Kiểm tra các trường hợp biên đã liệt kê trong Plan bằng lệnh kiểm thử phù hợp, không tạo test file mới.
   - Kiểm tra `git status` và xác nhận các file bị cấm không thay đổi.
   - Dừng để người duyệt kiểm tra diff, không tự commit.
5. Cập nhật lại dependency, ma trận truy vết AC và danh sách file thay đổi nếu cần.
6. Không chỉnh sửa Spec, Contract, AGENTS.md hoặc source code.
7. Chỉ được chỉnh sửa `docs/plans/library.md`.
8. Không commit.

Sau khi hoàn thành, báo cáo chính xác nội dung đã thay đổi.
```

### Lượt 7

```text
Chúng ta bắt đầu **Task 1 – Implement helpers and books command** theo kế hoạch tại `docs/plans/library.md`.

Trước khi thực hiện:
1. Đọc `AGENTS.md`.
2. Đọc `docs/specs/library.md`.
3. Đọc toàn bộ phần Task 1 trong `docs/plans/library.md`.
4. Kiểm tra trạng thái Git hiện tại.

Yêu cầu thực hiện:
- Chỉ triển khai đúng Task 1, không làm trước Task 2–6.
- Tạo `src/helpers.js` theo thiết kế trong Plan.
- Triển khai các helper cần thiết cho việc đọc, chuẩn hóa và xử lý dữ liệu.
- Sửa `src/app.js` để triển khai lệnh `books` đúng Spec.
- Tuân thủ kiến trúc CommonJS hiện có.
- Chỉ đọc/ghi dữ liệu thông qua `readData` và `writeData` từ `src/store.js`.
- Sử dụng các hàm ngày tháng từ `src/dates.js` khi cần.
- Không chỉnh sửa `data/`, toàn bộ thư mục `test/`, `docs/contract.md`, `docs/specs/library.md`, `docs/plans/library.md`, `package.json`, `AGENTS.md`, `src/store.js`, `src/dates.js`, `scripts/try.js`.
- Không cài package mới.
- Không tự commit.

Sau khi hoàn thành:
1. Chạy các kiểm thử phù hợp theo Task 1 trong Plan.
2. Chạy `npm test` để kiểm tra hồi quy.
3. Báo cáo file đã tạo/sửa, chức năng đã triển khai, kết quả test và các vấn đề còn tồn tại.
4. Dừng lại để tôi kiểm tra diff trước khi commit.

Không tự ý mở rộng phạm vi Task 1.
```

### Lượt 8

```text
# TASK 2: Implement the `borrow` command

You are working on the existing Node.js CommonJS library CLI project.

## 1. Read before implementation
Read these files first:
- `AGENTS.md`
- `docs/specs/library.md`
- `docs/plans/library.md` — specifically **Task 2: Triển khai lệnh `borrow`**
- `docs/contract.md`

Follow the approved Spec, Plan, and fixed contract exactly. Do not invent or change requirements.

## 2. Current project state
Task 1 has been completed and committed:
- `src/helpers.js` contains `findByCode`, `countAvailable`, `formatBookLine`, `normalizeQuery`, `normalizeText`.
- `src/app.js` supports the `books` command.
- Latest Task 1 commit: `b8a502f`.

Preserve the existing Task 1 behavior.

## 3. Scope
Only modify:
- `src/app.js`

Do not modify or create any other files.

Strictly do NOT modify:
- `data/`
- `test/` (including `test/contract.test.js`)
- `docs/contract.md`
- `docs/specs/library.md`
- `docs/plans/library.md`
- `package.json`
- `AGENTS.md`
- `src/store.js`
- `src/dates.js`
- `src/helpers.js`
- `scripts/try.js`

Do not install npm packages. Do not commit.

## 4. Implement `borrow <book code> <reader code>`

Follow Task 2 in the approved Plan.

Required behavior:

1. Import `writeData` from `./store`.
2. Import `today`, `addDays`, and `formatDate` from `./dates`.
3. Import `findByCode` and `countAvailable` from `./helpers`.
4. Implement an internal `nextLoanCode(loans)`:
   - Find the largest numeric suffix among existing `PM` loan codes, case-insensitively.
   - Return the next code with prefix `PM` and at least 3 digits.
   - Empty loans array returns `PM001`.
5. Implement `cmdBorrow(args)` with the exact validation order from the Plan:
   1. Missing or whitespace-only book/reader arguments.
   2. Book not found.
   3. Reader not found.
   4. Reader has at least one unreturned overdue loan (`due_date < today`). A loan due today is NOT overdue.
   5. Reader already has 3 or more unreturned loans.
   6. No available copy (`countAvailable(book, loans) <= 0`).
6. Preserve trimmed input casing in the `Không có sách ...` and `Không có bạn đọc ...` errors.
7. Do not call `writeData` in any validation-error branch.
8. If all validations pass, create a loan:
   - `code`: generated by `nextLoanCode`
   - `book`: canonical `book.code`
   - `reader`: canonical `reader.code`
   - `borrow_date`: `today()`
   - `due_date`: `addDays(today(), 14)`
   - `return_date`: `null`
9. Append the loan and persist using `writeData('loans', loans)`.
10. Return the exact success message and date format specified in the Plan.
11. Add the `borrow` branch to `run(params)` without breaking `books` or the existing USAGE behavior.

## 5. Verification
Run the Task 2 verification cases from the Plan:
- AC #2 through AC #13
- `npm test`

Expected at this stage:
- All Task 2-related contract cases pass.
- `npm test` should have 12/18 passing contract tests; the remaining 6 failures relate to `return` and `overdue`, which have not been implemented yet.
- Confirm that failed borrow attempts do not modify loan data.
- Confirm that successful borrowing creates the correct loan and updates available copies.
- Confirm that the existing `books` command still works.

Do not modify tests to make them pass.

## 6. Final report
When finished:
- List the files changed.
- Explain the implementation briefly.
- Report each verification command and its actual result.
- Report any failures honestly.
- Show the Git diff for review.
- Confirm that no protected files were modified.
- Do NOT commit.
- Stop and wait for human review.
```

### Lượt 9

```text
# TASK: Verify and Commit Task 2 – Borrow Command

You are working in the existing `library` repository.

## Objective
Verify the completed Task 2 implementation (`borrow` command) using PowerShell, then commit it only if all checks pass.

## Step 1 – Inspect Git status and diff

Run these commands in the integrated PowerShell terminal:

```powershell
git status
git diff --check
git diff -- src/app.js
```

Verify:
- Only `src/app.js` is modified.
- No whitespace errors exist.
- The diff contains the intended Task 2 implementation.
- No protected files have been modified.

## Step 2 – Run tests

Run:

```powershell
npm test
```

Expected at this stage:
- 12 tests PASS.
- 6 tests FAIL because `return` and `overdue` have not been implemented yet.

Report the actual result. Do not hide or modify failing tests.

## Step 3 – Commit

Only if Step 1 and Step 2 are satisfactory, run:

```powershell
git add src/app.js
git commit -m "feat(library): implement borrow command with contract validations"
```

Do not commit any other files.

## Step 4 – Verify commit

Run:

```powershell
git status
git log --oneline -6
```

Confirm:
- The new commit exists.
- The working tree is clean.
- The previous commits remain intact.

## Restrictions
- Do not edit source code during this verification task.
- Do not edit tests, data, contract, Spec, Plan, AGENTS.md, package.json, or work-log.md.
- Do not install packages.
- Do not create additional files.
- Do not amend or rewrite previous commits.
- If any unexpected issue occurs, STOP and report it. Do not attempt to fix it automatically.

## Final report

Provide:
1. Commands executed.
2. Actual test results.
3. Files changed.
4. Commit hash, if committed.
5. Final Git status.
6. Any issue requiring my review.

Do not claim success unless PowerShell confirms it.
```

### Lượt 10

```text
# TASK 3: Implement Return Command

You are acting as a Senior JavaScript Developer.

Project: library
Repository: submission/library

## Objective

Implement the `return <mã phiếu>` command according to:
- AGENTS.md
- docs/contract.md
- docs/specs/library.md
- docs/plans/library.md

Read the relevant documents and inspect the existing implementation before making changes.

## Functional requirements

Implement `cmdReturn(args)` in `src/app.js`.

### 1. Validation order

1. Missing or whitespace-only loan code:
   - Exit code: 1
   - Error: `Cách dùng: node src/app.js return <mã phiếu>`

2. Loan does not exist:
   - Find using the existing `findByCode()` helper.
   - Exit code: 1
   - Error: `Không có phiếu <mã đã trim>`

3. Loan already returned (`return_date !== null`):
   - Exit code: 1
   - Error: `Phiếu <mã phiếu> đã trả ngày <dd/mm/yyyy>`

### 2. Successful return

- Get current date using `today()` from `src/dates.js`.
- Set `loan.return_date` to current date.
- Save using `writeData('loans', loans)`.
- Calculate late days using `daysBetween(loan.due_date, currentDate)`.

If late days > 0, output:

`Đã trả phiếu <mã phiếu>: <mã sách> của <mã bạn đọc> (trễ <n> ngày)`

Otherwise output:

`Đã trả phiếu <mã phiếu>: <mã sách> của <mã bạn đọc>`

### 3. Implementation constraints

- Only modify `src/app.js`.
- Reuse existing helpers and date functions.
- Preserve existing `books` and `borrow` behavior.
- Do not duplicate helper logic.
- Do not edit tests, data, contract, Spec, Plan, AGENTS.md, package.json, or work-log.md.
- Do not install packages.
- Do not commit changes.

## 4. Verification

Use PowerShell in the project directory.

Run:
- `git status`
- `git diff --check`
- `npm test`

Expected test result:
- 16 PASS
- 2 FAIL, both related to `overdue`, which is not implemented yet.

Also perform the return acceptance checks described in the plan.

Do not modify tests to make them pass.

## 5. Final report

Report:
1. Files changed.
2. Implementation summary.
3. Acceptance checks and actual results.
4. Actual `npm test` result.
5. Git status.
6. Any issue requiring review.

Stop after verification. Do not commit.
```

### Lượt 11

```text
# TASK 3 – Verify and Commit Return Command

The implementation of Task 3 (`return` command) is complete.

Your task is to verify the current changes and commit them using PowerShell.

## Step 1 – Inspect changes

Run:

```powershell
git status
git diff --check
git diff -- src/app.js
```

Verify:
- Only `src/app.js` is modified.
- The diff contains only the intended return implementation.
- No protected files have been changed.
- No whitespace errors exist.

## Step 2 – Run tests

Run:

```powershell
npm test
```

Expected:
- 16 PASS
- 2 FAIL, both related to `overdue`, which has not been implemented yet.

Report the actual results.

## Step 3 – Commit

If all checks match expectations, run:

```powershell
git add src/app.js
git commit -m "feat(library): implement return command"
```

Commit only `src/app.js`.

## Step 4 – Verify

Run:

```powershell
git status
git log --oneline -7
```

Confirm:
- Commit exists.
- Working tree is clean.
- Previous commits remain intact.

## Restrictions
- Do not edit source code.
- Do not edit tests, data, docs, contract, Spec, Plan, AGENTS.md, or package.json.
- Do not install packages.
- Do not amend previous commits.
- If unexpected issues occur, stop and report them.

## Final report

Provide actual command outputs or concise summaries:
1. Git diff verification.
2. Actual test results.
3. Commit hash.
4. Final Git status.
5. Recent commit history.

Do not claim success unless PowerShell confirms it.
```

### Lượt 12

```text
# TASK 4: Implement Overdue Command

You are acting as a Senior JavaScript Developer.

Project: library
Repository: submission/library

## Objective

Implement the `overdue` command according to:
- AGENTS.md
- docs/contract.md
- docs/specs/library.md
- docs/plans/library.md

Read the relevant sections and inspect the existing implementation before coding.

## Functional Requirements

Implement `cmdOverdue()` in `src/app.js`.

### 1. Read data

Read loans using `readData('loans')`.

Use `today()` from `src/dates.js` as the current date.

### 2. Filter overdue loans

A loan is overdue only when:
- `return_date === null`
- `due_date < currentDate`

Loans due today are NOT overdue.

### 3. Sort results

Sort by:
1. `due_date` ascending (earliest due date first).
2. `code` ascending when due dates are equal.

Do not mutate the original loans array while sorting.

### 4. Output

If there are no overdue loans, print exactly:

`Không có phiếu quá hạn`

Exit code: 0.

Otherwise, print one line per overdue loan using the format specified in the contract and Spec.

Do not invent or change the output format. Read the exact expected format from the documentation and fixed contract tests.

### 5. Command integration

Add:

`case 'overdue': return cmdOverdue();`

Preserve existing commands:
- books
- borrow
- return

## Constraints

- Only modify `src/app.js`.
- Reuse existing date helpers where appropriate.
- Do not edit tests, data, contract, Spec, Plan, AGENTS.md, package.json, or any protected files.
- Do not install packages.
- Do not commit changes.

## Verification

Use PowerShell in the project directory.

Run:

```powershell
git status
git diff --check
npm test
```

Expected:
- All 18 contract tests PASS.
- No test files are modified.
- Only `src/app.js` is changed.

Also execute the overdue acceptance criteria in the Plan, including:
- Multiple overdue loans sorted by earliest due date.
- Loans with equal due dates sorted by loan code.
- Returned loans excluded.
- Loans due today excluded.
- No overdue loans message.
- Original data remains unchanged when using the test runner's isolated data mechanism.

Do not modify tests to make them pass.

## Final Report

Report:
1. Files changed.
2. Implementation summary.
3. Actual acceptance test results.
4. Actual `npm test` results.
5. Git status.
6. Any issue requiring review.

Stop after verification. Do not commit.
```

### Lượt 13

```text
# TASK 4 – Verify and Commit Overdue Command

The implementation of Task 4 (`overdue` command) is complete.

Please verify the changes and commit them using PowerShell.

## Step 1 – Inspect

Run:

```powershell
git status
git diff --check
git diff -- src/app.js
```

Verify:
- Only `src/app.js` is modified.
- The diff contains only the intended overdue implementation.
- No protected files have changed.
- No whitespace errors exist.

## Step 2 – Run all contract tests

Run:

```powershell
npm test
```

Expected result: 18 tests PASS, 0 FAIL.

If the result differs, STOP and report it. Do not modify tests or source code.

## Step 3 – Commit

If all checks pass, run:

```powershell
git add src/app.js
git commit -m "feat(library): implement overdue command"
```

Commit only `src/app.js`.

## Step 4 – Verify

Run:

```powershell
git status
git log --oneline -8
```

Confirm:
- The new commit exists.
- Working tree is clean.
- Previous commits remain intact.

## Restrictions
- Do not modify source code.
- Do not edit tests, data, docs, contract, Spec, Plan, AGENTS.md, or package.json.
- Do not install packages.
- Do not amend or rewrite previous commits.
- Do not create additional files.

## Final Report

Report:
1. Actual test results.
2. Files committed.
3. Commit hash.
4. Final Git status.
5. Recent commit history.

Do not claim success unless PowerShell confirms it.
```

### Lượt 14

```text
# TASK 5: Implement Search Command and Update USAGE

You are acting as a Senior JavaScript Developer.

Project: library
Repository: submission/library

## Objective

Implement the `search <từ khóa>` command and update the command usage text according to:
- AGENTS.md
- docs/contract.md
- docs/specs/library.md
- docs/plans/library.md

Read the relevant sections before coding. Inspect the existing helpers and app.js implementation.

## 1. Search behavior

Implement `cmdSearch(args)` in `src/app.js`.

Requirements:

- Search only the `name` field of books in `books.json`.
- Do not search author, code, reader, or loan fields.
- Reuse `normalizeQuery()` and `normalizeText()` from `src/helpers.js`.
- Search must be case-insensitive and Vietnamese-diacritic-insensitive.
- Handle `đ` and `Đ` as `d`.
- Join all arguments after `search` into one keyword.
- Trim leading/trailing whitespace.
- Collapse consecutive whitespace into a single space.
- Use contiguous substring matching (`includes`).
- Preserve the original order of books in `books.json`.
- Each matching book must appear only once.
- Use the same output format and available-copy calculation as the existing `books` command.

## 2. Empty keyword

If the keyword is missing or contains only whitespace:

- Exit code: 1
- Print exactly to stderr:

`Cách dùng: node src/app.js search <từ khóa>`

## 3. No matching books

If there are no matching books, or the books list is empty:

- Print exactly:

`Không có sách phù hợp`

- Exit code: 0.

## 4. Update USAGE

Update the command usage text to include the new `search` command.

Preserve the existing usage entries and follow the exact formatting specified in the documentation.

## 5. Command integration

Add:

`case 'search': return cmdSearch(args);`

Preserve all existing commands:
- books
- borrow
- return
- overdue

## 6. Constraints

- Only modify `src/app.js`, unless the existing implementation proves a required helper is genuinely missing.
- Reuse existing helpers; do not duplicate normalization logic.
- Do not edit tests, data, contract, Spec, Plan, AGENTS.md, package.json, or protected files.
- Do not install packages.
- Do not commit changes.

If a required helper is missing or does not match the documented behavior, STOP and report the issue instead of silently changing unrelated files.

## 7. Verification

Use PowerShell in the project directory.

Run:

```powershell
git status
git diff --check
npm test
```

Also perform the search acceptance criteria in the Plan, including:

- Search with lowercase and uppercase keywords.
- Search with and without Vietnamese diacritics.
- Search words containing `đ` / `Đ`.
- Multiple arguments forming one keyword.
- Leading/trailing and repeated whitespace.
- Empty or whitespace-only keyword.
- No matching result.
- Matching result order remains identical to books.json.
- Search does not match author or book code unless the same text is present in the book name.
- Available-copy counts match the books command.
- Search does not modify any JSON data.

Do not modify tests to make them pass.

## 8. Final report

Report:
1. Files changed.
2. Implementation summary.
3. Actual acceptance test results.
4. Actual npm test result.
5. Git status.
6. Any issue requiring review.

Stop after verification. Do not commit.
```

### Lượt 15

```text
# TASK 5 – Verify and Commit Search Command

The implementation of Task 5 (`search` command and USAGE update) is complete.

Please verify the changes and commit them using PowerShell.

## Step 1 – Inspect

Run:

```powershell
git status
git diff --check
git diff -- src/app.js
```

Verify:
- Only `src/app.js` is modified.
- The diff contains only the intended search implementation and USAGE update.
- No protected files have changed.
- No whitespace errors exist.

## Step 2 – Run contract tests

Run:

```powershell
npm test
```

Expected: 18 PASS, 0 FAIL.

If the result differs, STOP and report it. Do not modify source code or tests.

## Step 3 – Commit

If all checks pass, run:

```powershell
git add src/app.js
git commit -m "feat(library): implement search command and update usage"
```

Commit only `src/app.js`.

## Step 4 – Verify

Run:

```powershell
git status
git log --oneline -9
```

Confirm:
- The new commit exists.
- Working tree is clean.
- All previous commits remain intact.

## Restrictions
- Do not modify source code.
- Do not edit tests, data, docs, contract, Spec, Plan, AGENTS.md, or package.json.
- Do not install packages.
- Do not amend previous commits.
- Do not create additional files.

## Final Report

Report:
1. Actual test results.
2. Files committed.
3. Commit hash.
4. Final Git status.
5. Recent commit history.

Do not claim success unless PowerShell confirms it.
```

### Lượt 16

```text
# TASK 6: Final Verification & Regression Testing

You are acting as a Senior QA Engineer and Code Reviewer.

Project: library  
Repository: submission/library

The implementation tasks are complete. Your responsibility is to perform a comprehensive final verification before submission.

**This is a verification-only task. Do not modify source code or project files. Do not create a commit.**

## 1. Read project instructions and documentation

Inspect:
- `AGENTS.md`
- `docs/contract.md`
- `docs/specs/library.md`
- `docs/plans/library.md`

Use these documents as the source of truth.

## 2. Git integrity verification

Run in PowerShell:

```powershell
git status
git diff --check
git log --oneline --decorate -10
git diff --stat 436b70a..HEAD
```

Verify:
- Working tree is clean.
- All expected commits exist in the correct order.
- There are at least 4 implementation task commits.
- No unexpected files were committed.
- No protected files were modified.

Expected implementation commits:
1. `feat(library): add shared helpers and books command`
2. `feat(library): implement borrow command with contract validations`
3. `feat(library): implement return command`
4. `feat(library): implement overdue command`
5. `feat(library): implement search command and update usage`

## 3. Run complete contract tests

Run:

```powershell
npm test
```

Expected:
- 18 tests total.
- 18 PASS.
- 0 FAIL.
- Exit code 0.

Do not modify tests.

## 4. Review all five commands

Inspect `src/app.js` and `src/helpers.js`.

Review:
- `books`
- `borrow`
- `return`
- `overdue`
- `search`

Check each command against its documented validation order, output format, exit codes, data persistence, and edge cases.

Pay particular attention to:
- Borrow validation order.
- Loan code generation.
- Return date and late-day calculation.
- Overdue filtering and deterministic sorting.
- Vietnamese search normalization.
- No unintended JSON data mutation.

Do not modify source code.

## 5. Check protected files

Verify that these files/directories remain unchanged from the starter commit:

- `data/`
- `test/`
- `docs/contract.md`
- `package.json`
- `AGENTS.md`
- `src/store.js`
- `src/dates.js`
- `scripts/try.js`

Use Git comparison against `436b70a` where appropriate.

Do not confuse intentionally added documentation (`docs/specs/library.md`, `docs/plans/library.md`) with protected files.

## 6. Verify work-log location

Check that `submission/work-log.md` exists outside the `library` repository.

Read it if available.

Do not create or edit it during this task.

Report whether it contains actual:
- Prompts
- Agent outputs
- User decisions
- Test results
- Commit hashes
- Important issues and resolutions

Do not fabricate missing entries.

## 7. Final report

Provide a structured report:

### A. Git verification
- Current branch
- Working tree status
- Commit history
- Implementation commit count

### B. Test verification
- Total tests
- Passed
- Failed
- Exit code

### C. Functional review
- Result for each of the five commands
- Any defects or risks discovered

### D. Protected file verification
- Confirm which files remain unchanged.

### E. Work-log verification
- Exact location
- Existence
- Completeness and missing information

### F. Submission readiness

Classify the result as:
- READY
- READY WITH MINOR ISSUES
- NOT READY

Explain every issue that prevents a READY result.

## Restrictions

- Verification only.
- Do not edit any files.
- Do not install packages.
- Do not modify tests or data.
- Do not create commits.
- Do not fabricate results.
- If a check cannot be completed, explicitly report it as NOT VERIFIED.

Stop after producing the final report.
```

### Lượt 17

```text
# TASK: Complete work-log.md for Session 09 Mini Project 1

Bạn hãy hoàn thiện file:

`C:\Users\nguye\Downloads\mini-project-1-session-09\session-09-mini-project\submission\work-log.md`

## 1. Mục tiêu

Hoàn thiện nhật ký theo đúng template hiện có, dựa trên:
- Lịch sử hội thoại và các task đã thực hiện trong Antigravity.
- Git commit history của repository `submission/library`.
- Kết quả kiểm thử và các lệnh thực tế đã chạy.
- Những quyết định thực tế trong quá trình Brainstorm, Spec, Plan và Implementation.

## 2. Yêu cầu bắt buộc

**Không được bịa thông tin.**

- Không tự tạo prompt rồi ghi là nguyên văn.
- Không ghi đã thực hiện AI-0 nếu không có bằng chứng.
- Không tự nhận tôi đã đọc diff, chạy lệnh hoặc sửa code nếu không xác minh được.
- Không tự đoán phiên bản Antigravity, model hoặc Permission preset.
- Nếu không tìm thấy dữ liệu, ghi `[CẦN BỔ SUNG]`.
- Phân biệt rõ hành động của Agent và hành động của tôi.

## 3. Nội dung cần điền

### Phần 1 – Nhật ký AI-2
- Liệt kê các lượt Brainstorm, Plan và Task theo đúng thứ tự.
- Ghi đúng nội dung tôi gửi, phản hồi của agent và quyết định cuối cùng.
- Các task triển khai cần đối chiếu với commit history.
- Không gộp các lượt nếu lịch sử cho thấy chúng là những lượt riêng.

### Phần 2 – Duyệt Spec và Plan (AI-0)
- Chỉ ghi những nội dung tôi thực sự tự duyệt.
- Nếu không có bằng chứng, ghi `[CHƯA XÁC MINH]`.
- Không biến việc agent tự tạo hoặc tự kiểm tra tài liệu thành hoạt động AI-0 của tôi.

### Phần 3 – Kiểm từng task (AI-0)
- Đối chiếu từng task với commit tương ứng.
- Ghi chính xác commit 7 ký tự đầu.
- Ghi Ai làm, lệnh kiểm, kết quả, quyết định và ghi chú.
- Phân biệt kết quả agent báo cáo với lệnh tôi thực sự tự chạy.
- Không tự điền quyết định Giữ/Sửa/Loại bỏ nếu không có bằng chứng.

### Phần 4 – Yêu cầu đã gửi
- Chép nguyên văn prompt nếu lịch sử còn truy cập được.
- Mỗi prompt là một mục `### Lượt n`.
- Nếu không truy xuất được prompt nguyên văn, ghi `[KHÔNG TRUY XUẤT ĐƯỢC PROMPT GỐC]`, không tự viết thay.

## 4. Đối chiếu Git

Repository:

`C:\Users\nguye\Downloads\mini-project-1-session-09\session-09-mini-project\submission\library`

Đối chiếu các commit đã có:
- `436b70a` – Khởi đầu: tệp phát library
- `aad9327` – Quy ước: AGENTS.md cho repo library
- `4cc8b4c` – Spec: đặc tả chức năng library
- `03071f3` – Plan: kế hoạch triển khai library
- `b8a502f` – feat(library): add shared helpers and books command
- `2ffa828` – feat(library): implement borrow command with contract validations
- `fcc9195` – feat(library): implement return command
- `6c7db74` – feat(library): implement overdue command
- `de7fc12` – feat(library): implement search command and update usage

## 5. Quy tắc chỉnh sửa

- Chỉ chỉnh sửa `submission/work-log.md`.
- Không sửa source code, test, contract, Spec, Plan hoặc bất kỳ file nào khác.
- Không tạo commit.
- Không cài package.
- Giữ nguyên cấu trúc bảng và các tiêu đề trong template.
- Sau khi điền, kiểm tra lại nội dung và báo cáo các trường còn thiếu.

## 6. Báo cáo cuối

Cho tôi biết:
1. File đã được cập nhật ở đâu.
2. Những phần nào đã điền được bằng bằng chứng.
3. Những phần nào còn `[CẦN BỔ SUNG]`.
4. Có truy xuất được prompt nguyên văn không.
5. Có phần nào của rubric chưa đáp ứng không.
```
