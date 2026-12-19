**Spec:** `docs/specs/library.md`

# Implementation Plan: Quản lý thư viện sách (`library`)

## 1. Phân tích hiện trạng & Kiến trúc triển khai

### Hiện trạng repo
- `package.json`: Node.js thuần CommonJS, `"test": "node --test"`, không có dependency ngoài.
- `src/store.js`: đã hoàn thiện (`readData(name)`, `writeData(name, data)` tôn trọng `APP_DATA`). **Giữ nguyên.**
- `src/dates.js`: đã hoàn thiện (`today()`, `isDate()`, `addDays()`, `daysBetween()`, `formatDate()`, `weekday()` tính theo UTC, tôn trọng `TODAY`). **Giữ nguyên.**
- `src/app.js`: mới có khung `USAGE` (4 dòng lệnh hợp đồng) và `run(params)` luôn trả `{ code: 1, errors: USAGE }`. **Cần triển khai.**
- `scripts/try.js`: đã hoàn thiện (chạy nối lệnh bằng `+` trên bản sao `data/`, mặc định `TODAY=2026-12-18`). **Giữ nguyên.**
- `test/contract.test.js`: 18 ca test hợp đồng cố định (hiện 2/18 pass, 16/18 fail do chưa có lệnh). **Giữ nguyên tuyệt đối; không thêm hoặc sửa file nào trong `test/`.**
- `data/`: `books.json` (8 sách `S01`–`S08`), `readers.json` (5 bạn đọc `BD01`–`BD05`), `loans.json` (9 phiếu `PM001`–`PM009`). **Giữ nguyên tuyệt đối.**
- `docs/contract.md`, `docs/specs/library.md`, `AGENTS.md`: **Giữ nguyên tuyệt đối.**

### Kiến trúc tối giản (Node thuần CommonJS)
- `src/helpers.js` *(tạo mới)*: các hàm thuần dùng chung (`findByCode`, `countAvailable`, `formatBookLine`, `normalizeQuery`, `normalizeText`).
- `src/app.js` *(chỉnh sửa)*: điều phối `run(params)` cho 5 lệnh `books`, `borrow`, `return`, `overdue`, `search`, giữ nguyên export `{ run, USAGE }` và entry point CLI.
- Không tạo hoặc chỉnh sửa bất kỳ tệp nào trong `test/`; việc kiểm chứng hồi quy và các trường hợp biên ở Task 6 thực hiện trực tiếp qua `npm test`, `node scripts/try.js` và các lệnh `node -e` cô lập `APP_DATA`.

### Sơ đồ phụ thuộc giữa các task

```text
Task 1 (helpers + books)
   ├──> Task 2 (borrow)
   │       └──> Task 3 (return)
   │               └──> Task 4 (overdue + 18/18 contract)
   └──> Task 5 (search + USAGE)   [khuyến nghị làm sau Task 4 để giữ diff tuần tự gọn]
           └──> Task 6 (Final Verification & Regression)  [phụ thuộc Task 1–5]
```

> **Quy tắc chung cho mọi task:** Không tạo hoặc sửa bất kỳ file nào trong `test/`, `data/`, và không sửa `docs/contract.md`, `docs/specs/library.md`, `package.json`, `AGENTS.md`, `src/store.js`, `src/dates.js`, `scripts/try.js`. Không cài npm package. Không tự commit — dừng ở bước cuối để người duyệt đọc diff.

---

### Task 1: Tạo helper dùng chung và triển khai lệnh `books`

**Mục tiêu:** Xây dựng các hàm helper thuần dùng chung trong `src/helpers.js` và triển khai lệnh `books` cùng khung điều phối `switch (cmd)` trong `src/app.js`.

**Files:**
- Create: `src/helpers.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `src/store.js` (`readData`), `src/dates.js` (`today`, `addDays`, `daysBetween`, `formatDate`).
- Produces:
  - `src/helpers.js`:
    - `findByCode(items, rawCode)` → `{ trimmed: string, item: object | undefined }` (bỏ khoảng trắng hai đầu, so khớp `code` không phân biệt hoa thường; trả kèm `trimmed` nguyên bản hoa/thường để dùng trong lỗi `"Không có ..."`).
    - `countAvailable(book, loans)` → `number` (`book.copies` trừ số phiếu có `loan.book === book.code && loan.return_date === null`).
    - `formatBookLine(book, loans)` → `string` (`"${book.code} | ${book.name} | ${book.author} | còn ${countAvailable(book, loans)}/${book.copies}"`).
    - `normalizeQuery(args)` → `string` (`args.join(' ').trim().replace(/\s+/g, ' ')`).
    - `normalizeText(text)` → `string` (`.trim().replace(/\s+/g, ' ').normalize('NFD').replace(/\p{M}/gu, '').replace(/[đĐ]/g, 'd').toLowerCase()`).
  - `src/app.js`: `run(params)` xử lý lệnh `'books'`, lệnh lạ/trống trả `{ code: 1, errors: USAGE }`; giữ nguyên export `{ run, USAGE }`.

**Các bước thực hiện:**
1. Tạo `src/helpers.js` với 5 hàm thuần nêu trên, xuất qua `module.exports`.
2. Trong `src/app.js`, require `readData` từ `./store` và `formatBookLine` từ `./helpers`.
3. Viết hàm `cmdBooks()` đọc `readData('books')` và `readData('loans')`, map qua `formatBookLine(book, loans)`, trả `{ code: 0, lines }`.
4. Cập nhật `run(params)` tách `const [cmd, ...args] = params;`, điều phối `'books'` → `cmdBooks()`, mặc định trả `{ code: 1, errors: USAGE }`. Giữ `USAGE` gồm 4 dòng lệnh hợp đồng (dòng `search` sẽ thêm ở Task 5 khi lệnh sẵn sàng).
5. Chạy lệnh kiểm tra, xác nhận kết quả và **dừng lại để người duyệt đọc diff (không commit)**.

**Tiêu chí hoàn thành:**
- Bao phủ **AC #1**.
- `books` in đúng 8 dòng theo thứ tự `books.json` và đúng số bản còn.
- Không sửa `data/`, `test/contract.test.js`, `src/store.js`, `src/dates.js`.

**Lệnh kiểm tra/test:**
- Run: `node scripts/try.js books`
  Expected: In đúng 8 dòng (`S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` … `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2`) và dòng cuối `mã thoát 0`.
- Run: `npm test`
  Expected: `test/contract.test.js` tăng từ 2/18 lên 3/18 pass (`books` và 2 ca `USAGE` pass; 15 ca `borrow`/`return`/`overdue` fail đúng như kỳ vọng ở bước này).

**Commit message đề xuất:** `feat(library): add shared helpers and books command`

---

### Task 2: Triển khai lệnh `borrow`

**Mục tiêu:** Cài đặt đầy đủ lệnh `borrow <mã sách> <mã bạn đọc>` tuân thủ chính xác thứ tự 6 bước validation trong `docs/contract.md`, chuẩn hóa mã không phân biệt hoa thường/bỏ khoảng trắng hai đầu, giữ nguyên casing đã trim trong câu lỗi `"Không có ..."`, và ghi phiếu mới qua `writeData`.

**Files:**
- Modify: `src/app.js`

**Interfaces:**
- Consumes: Task 1 (`src/helpers.js`: `findByCode`, `countAvailable`; `src/app.js`: `run`); `src/store.js` (`readData`, `writeData`); `src/dates.js` (`today`, `addDays`, `formatDate`).
- Produces: Nhánh `'borrow'` trong `run(params)` và helper nội bộ `nextLoanCode(loans)` (`PM` + số lớn nhất + 1, tối thiểu 3 chữ số; mảng rỗng → `PM001`).

**Các bước thực hiện:**
1. Require thêm `writeData` từ `./store`, `{ today, addDays, formatDate }` từ `./dates`, và `{ findByCode, countAvailable }` từ `./helpers` trong `src/app.js`.
2. Viết hàm nội bộ `nextLoanCode(loans)` tách phần số sau `PM` (không phân biệt hoa thường), lấy `max + 1`, đệm `'0'` đủ 3 chữ số.
3. Viết `cmdBorrow(args)` kiểm tra lỗi theo **đúng thứ tự 1 → 6**:
   1. Thiếu tham số hoặc tham số chỉ gồm khoảng trắng (`!trimmedBook || !trimmedReader`) → `{ code: 1, errors: ['Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>'] }`.
   2. Không tìm thấy sách → `{ code: 1, errors: ['Không có sách ' + trimmedBook] }`.
   3. Không tìm thấy bạn đọc → `{ code: 1, errors: ['Không có bạn đọc ' + trimmedReader] }`.
   4. Bạn đọc có ít nhất 1 phiếu chưa trả và `loan.due_date < currentDate` (đúng hôm nay `due_date === currentDate` **chưa** quá hạn) → `{ code: 1, errors: [reader.code + ' có sách quá hạn, cần trả trước khi mượn'] }`.
   5. Bạn đọc đang giữ `>= 3` phiếu chưa trả → `{ code: 1, errors: [reader.code + ' đang mượn 3 cuốn, không mượn thêm được'] }`.
   6. `countAvailable(book, loans) <= 0` → `{ code: 1, errors: ['Sách ' + book.code + ' đã hết bản'] }`.
4. Khi hợp lệ: tạo phiếu `{ code, book: book.code, reader: reader.code, borrow_date: currentDate, due_date: addDays(currentDate, 14), return_date: null }`, push vào `loans`, gọi `writeData('loans', loans)` (chỉ ghi khi mọi kiểm tra đều qua), trả `{ code: 0, lines: ['Đã tạo phiếu ' + code + ': ' + book.code + ' cho ' + reader.code + ', hạn trả ' + formatDate(dueDate)] }`.
5. Gắn nhánh `'borrow'` vào `run(params)`.
6. Chạy toàn bộ lệnh kiểm AC #2–#13, và **dừng lại để người duyệt đọc diff (không commit)**.

**Tiêu chí hoàn thành:**
- Bao phủ **AC #2, #3, #4, #5, #6, #7, #8, #9, #10, #11, #12, #13**.
- Không gọi `writeData` trong mọi nhánh lỗi.
- Câu in thành công luôn dùng `book.code` và `reader.code` viết hoa từ dữ liệu; câu lỗi `"Không có ..."` dùng `trimmedBook` / `trimmedReader`.

**Lệnh kiểm tra/test:**
- Run: `node scripts/try.js borrow s03 bd05` *(AC #2)*
  Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` và `mã thoát 0`.
- Run: `node scripts/try.js borrow "  s03  " "  bd05  "` *(AC #3)*
  Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` và `mã thoát 0`.
- Run: `node scripts/try.js borrow S03 BD05 + books` *(AC #4)*
  Expected: Lệnh cuối `books` in 8 dòng với `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 1/3` và `mã thoát 0`.
- Run: `node scripts/try.js borrow S01` *(AC #5)*
  Expected: `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>` (stderr, không stdout) và `mã thoát 1`.
- Run: `node scripts/try.js borrow S99 BD01` *(AC #6)*
  Expected: `Không có sách S99` (stderr) và `mã thoát 1`.
- Run: `node scripts/try.js borrow "  s99  " BD01` *(AC #7)*
  Expected: `Không có sách s99` (stderr) và `mã thoát 1`.
- Run: `node scripts/try.js borrow S01 BD09` *(AC #8)*
  Expected: `Không có bạn đọc BD09` (stderr) và `mã thoát 1`.
- Run: `node scripts/try.js borrow S01 "  bD09  "` *(AC #9)*
  Expected: `Không có bạn đọc bD09` (stderr) và `mã thoát 1`.
- Run: `node scripts/try.js borrow S05 BD04` *(AC #10)*
  Expected: `BD04 có sách quá hạn, cần trả trước khi mượn` (stderr) và `mã thoát 1`.
- Run: `node scripts/try.js borrow S03 BD03` *(AC #11)*
  Expected: `BD03 đang mượn 3 cuốn, không mượn thêm được` (stderr) và `mã thoát 1`.
- Run: `node scripts/try.js borrow S02 BD05` *(AC #12)*
  Expected: `Sách S02 đã hết bản` (stderr) và `mã thoát 1`.
- Run: `node scripts/try.js borrow S02 BD05 + books` *(AC #13)*
  Expected: Lệnh cuối `books` in nguyên trạng 8 dòng (`S02` vẫn `còn 0/1`, `S03` vẫn `còn 2/3`) và `mã thoát 0`.
- Run: `npm test`
  Expected: 12/18 pass trong `test/contract.test.js` (toàn bộ ca `books`, `borrow`, `USAGE` pass; còn 6 ca `return` và `overdue`).

**Commit message đề xuất:** `feat(library): implement borrow command with contract validations`

---

### Task 3: Triển khai lệnh `return`

**Mục tiêu:** Cài đặt lệnh `return <mã phiếu>` đúng thứ tự 3 bước validation trong `docs/contract.md`, ghi `return_date` là `today()`, tính số ngày trễ bằng `daysBetween`, hỗ trợ không phân biệt hoa thường/trim và giữ casing đã trim khi báo `"Không có phiếu ..."`.

**Files:**
- Modify: `src/app.js`

**Interfaces:**
- Consumes: Task 1 (`src/helpers.js`: `findByCode`; `src/app.js`: `run`); Task 2 (`src/app.js`); `src/store.js` (`readData`, `writeData`); `src/dates.js` (`today`, `daysBetween`, `formatDate`).
- Produces: Nhánh `'return'` trong `run(params)`.

**Các bước thực hiện:**
1. Require thêm `daysBetween` từ `./dates` trong `src/app.js`.
2. Viết `cmdReturn(args)` kiểm tra lỗi theo **đúng thứ tự 1 → 3**:
   1. Thiếu tham số hoặc chỉ gồm khoảng trắng (`!trimmed`) → `{ code: 1, errors: ['Cách dùng: node src/app.js return <mã phiếu>'] }`.
   2. Không tìm thấy phiếu qua `findByCode(loans, args[0])` → `{ code: 1, errors: ['Không có phiếu ' + trimmed] }`.
   3. Phiếu đã trả (`loan.return_date !== null`) → `{ code: 1, errors: ['Phiếu ' + loan.code + ' đã trả ngày ' + formatDate(loan.return_date)] }`.
3. Khi hợp lệ: lấy `const currentDate = today()`, gán `loan.return_date = currentDate`, gọi `writeData('loans', loans)`, tính `const late = daysBetween(loan.due_date, currentDate)`.
   - Nếu `late > 0`: trả `Đã trả phiếu ${loan.code}: ${loan.book} của ${loan.reader} (trễ ${late} ngày)`.
   - Ngược lại (`late <= 0`): trả `Đã trả phiếu ${loan.code}: ${loan.book} của ${loan.reader}`.
4. Gắn nhánh `'return'` vào `run(params)`.
5. Chạy toàn bộ lệnh kiểm AC #14–#20, và **dừng lại để người duyệt đọc diff (không commit)**.

**Tiêu chí hoàn thành:**
- Bao phủ **AC #14, #15, #16, #17, #18, #19, #20**.
- Trả đúng hạn không in phần `(trễ ... ngày)`; trả trễ in đúng số ngày trễ từ `due_date` đến `today()`.
- Không gọi `writeData` khi gặp lỗi.

**Lệnh kiểm tra/test:**
- Run: `node scripts/try.js return PM004` *(AC #14)*
  Expected: `Đã trả phiếu PM004: S03 của BD03` và `mã thoát 0`.
- Run: `node scripts/try.js return "  pm004  "` *(AC #15)*
  Expected: `Đã trả phiếu PM004: S03 của BD03` và `mã thoát 0`.
- Run: `node scripts/try.js return PM003` *(AC #16)*
  Expected: `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` và `mã thoát 0`.
- Run: `node scripts/try.js return` *(AC #17)*
  Expected: `Cách dùng: node src/app.js return <mã phiếu>` (stderr) và `mã thoát 1`.
- Run: `node scripts/try.js return PM999` *(AC #18)*
  Expected: `Không có phiếu PM999` (stderr) và `mã thoát 1`.
- Run: `node scripts/try.js return "  pM999  "` *(AC #19)*
  Expected: `Không có phiếu pM999` (stderr) và `mã thoát 1`.
- Run: `node scripts/try.js return PM001` *(AC #20)*
  Expected: `Phiếu PM001 đã trả ngày 02/12/2026` (stderr) và `mã thoát 1`.
- Run: `npm test`
  Expected: 16/18 pass trong `test/contract.test.js` (còn 2 ca `overdue`).

**Commit message đề xuất:** `feat(library): implement return command`

---

### Task 4: Triển khai lệnh `overdue` và hoàn tất hợp đồng 4 lệnh

**Mục tiêu:** Cài đặt lệnh `overdue` liệt kê các phiếu chưa trả có `due_date < today()`, sắp xếp hạn sớm trước (cùng hạn thì theo `code`), và hoàn tất 18/18 ca kiểm thử hợp đồng cố định.

**Files:**
- Modify: `src/app.js`

**Interfaces:**
- Consumes: Task 1 (`src/app.js`: `run`); Task 3 (`src/app.js`); `src/store.js` (`readData`); `src/dates.js` (`today`, `daysBetween`, `formatDate`).
- Produces: Nhánh `'overdue'` trong `run(params)`.

**Các bước thực hiện:**
1. Viết `cmdOverdue()` đọc `readData('loans')` và lấy `currentDate = today()`.
2. Lọc `loan.return_date === null && loan.due_date < currentDate`.
3. Sắp xếp: `a.due_date.localeCompare(b.due_date) || a.code.localeCompare(b.code)` (hoặc so sánh chuỗi `<`/`>` ASCII để không phụ thuộc locale máy).
4. Nếu rỗng, trả `{ code: 0, lines: ['Không có phiếu quá hạn'] }`.
5. Nếu có, map từng phiếu thành `${loan.code} | ${loan.book} | ${loan.reader} | hạn ${formatDate(loan.due_date)} | trễ ${daysBetween(loan.due_date, currentDate)} ngày`, trả `{ code: 0, lines }`.
6. Gắn nhánh `'overdue'` vào `run(params)`.
7. Chạy AC #21, AC #22 và `npm test`, sau đó **dừng lại để người duyệt đọc diff (không commit)**.

**Tiêu chí hoàn thành:**
- Bao phủ **AC #21, #22**.
- `npm test` pass **18/18** ca trong `test/contract.test.js`.
- Chỉ đọc dữ liệu, không gọi `writeData`.

**Lệnh kiểm tra/test:**
- Run: `node scripts/try.js overdue` *(AC #21)*
  Expected:
  ```text
  PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày
  PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày
  mã thoát 0
  ```
- Run: `node scripts/try.js return PM003 + return PM009 + overdue` *(AC #22)*
  Expected: Lệnh cuối `overdue` in `Không có phiếu quá hạn` và `mã thoát 0`.
- Run: `npm test`
  Expected: `18` pass, `0` fail trong `test/contract.test.js`.

**Commit message đề xuất:** `feat(library): implement overdue command`

---

### Task 5: Triển khai lệnh `search` và cập nhật `USAGE`

**Mục tiêu:** Cài đặt lệnh `search <từ khóa>` đúng thiết kế đã duyệt trong `docs/specs/library.md` (chỉ tìm trong `book.name`, chuẩn hóa tiếng Việt gồm `đ`/`Đ`, khoảng trắng, so khớp chuỗi con liền mạch, giữ thứ tự `books.json`, tái sử dụng định dạng và logic số bản còn của `books`, chỉ đọc dữ liệu) và bổ sung dòng `search` vào `USAGE`.

**Files:**
- Modify: `src/app.js`

**Interfaces:**
- Consumes: Task 1 (`src/helpers.js`: `normalizeQuery`, `normalizeText`, `formatBookLine`; `src/app.js`: `run`, `USAGE`); Task 4 (`src/app.js`); `src/store.js` (`readData`).
- Produces: Nhánh `'search'` trong `run(params)` và mảng `USAGE` 5 dòng (thêm dòng `  node src/app.js search <từ khóa>                tìm sách theo từ khóa trong tên sách`).

**Các bước thực hiện:**
1. Thêm đúng dòng sau vào cuối mảng `USAGE` trong `src/app.js`:
   `'  node src/app.js search <từ khóa>                tìm sách theo từ khóa trong tên sách'`
2. Require thêm `normalizeQuery`, `normalizeText` từ `./helpers`.
3. Viết `cmdSearch(args)`:
   - Tính `const query = normalizeQuery(args);`.
   - Nếu `!query`, trả `{ code: 1, errors: ['Cách dùng: node src/app.js search <từ khóa>'] }`.
   - Tính `const needle = normalizeText(query);`.
   - Đọc `books = readData('books')` và `loans = readData('loans')` (tuyệt đối không gọi `writeData`).
   - Lọc `books.filter(book => normalizeText(book.name).includes(needle))` (chỉ trường `name`, giữ nguyên thứ tự `books.json`, mỗi sách tối đa 1 lần).
   - Nếu rỗng (`books` rỗng `[]` hoặc không có sách khớp), trả `{ code: 0, lines: ['Không có sách phù hợp'] }`.
   - Ngược lại, map bằng `formatBookLine(book, loans)`, trả `{ code: 0, lines }`.
4. Gắn nhánh `'search'` vào `run(params)`.
5. Chạy toàn bộ lệnh kiểm AC #23–#37 từ thư mục gốc `submission/library/`, sau đó **dừng lại để người duyệt đọc diff (không commit)**.

**Tiêu chí hoàn thành:**
- Bao phủ **AC #23, #24, #25, #26, #27, #28, #29 (a & b), #30, #31, #32, #33, #34, #35, #36, #37**.
- `search` không sửa đổi `books.json`, `readers.json`, `loans.json` (khớp từng byte).
- `USAGE` giữ nguyên 4 dòng cũ và có đúng 1 dòng mới cho `search`.

**Lệnh kiểm tra/test:**
- Run: `node scripts/try.js delete-all` *(AC #23)*
  Expected: In khối `Cách dùng:` gồm đủ 5 dòng (dòng cuối `  node src/app.js search <từ khóa>                tìm sách theo từ khóa trong tên sách`) trên stderr và `mã thoát 1`.
- Run: `node scripts/try.js search mang` *(AC #24)*
  Expected: `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` và `mã thoát 0`.
- Run: `node scripts/try.js search MẠNG` *(AC #25)*
  Expected: `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` và `mã thoát 0`.
- Run: `node scripts/try.js search du lieu` *(AC #26)*
  Expected: `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, dòng sau `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2`, và `mã thoát 0`.
- Run: `node scripts/try.js search "  du   lieu  "` *(AC #27)*
  Expected: Giống AC #26 và `mã thoát 0`.
- Run: `node scripts/try.js search đữ` *(AC #28)*
  Expected: Giống AC #26 và `mã thoát 0`.
- Run: `node -e "const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process');const d=fs.mkdtempSync(path.join(os.tmpdir(),'lib-d-'));try{fs.writeFileSync(path.join(d,'books.json'),JSON.stringify([{code:'S01',name:'Hệ điều hành',author:'Nguyễn Văn A',copies:2}]));fs.writeFileSync(path.join(d,'readers.json'),'[]');fs.writeFileSync(path.join(d,'loans.json'),'[]');const r=spawnSync(process.execPath,['src/app.js','search','dieu hanh'],{encoding:'utf8',env:{...process.env,APP_DATA:d,TODAY:'2026-12-18'}});process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');process.exitCode=r.status;}finally{fs.rmSync(d,{recursive:true,force:true});}"` *(AC #29a)*
  Expected: `S01 | Hệ điều hành | Nguyễn Văn A | còn 2/2`, stderr rỗng, exit code `0`.
- Run: `node -e "const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process');const d=fs.mkdtempSync(path.join(os.tmpdir(),'lib-d-'));try{fs.writeFileSync(path.join(d,'books.json'),JSON.stringify([{code:'S01',name:'Hệ điều hành',author:'Nguyễn Văn A',copies:2}]));fs.writeFileSync(path.join(d,'readers.json'),'[]');fs.writeFileSync(path.join(d,'loans.json'),'[]');const r=spawnSync(process.execPath,['src/app.js','search','đieu hanh'],{encoding:'utf8',env:{...process.env,APP_DATA:d,TODAY:'2026-12-18'}});process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');process.exitCode=r.status;}finally{fs.rmSync(d,{recursive:true,force:true});}"` *(AC #29b)*
  Expected: `S01 | Hệ điều hành | Nguyễn Văn A | còn 2/2`, stderr rỗng, exit code `0`.
- Run: `node scripts/try.js borrow S03 BD05 + search mang` *(AC #30)*
  Expected: Lệnh cuối in `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 1/3` và `mã thoát 0`.
- Run: `node scripts/try.js search du lieu + books` *(AC #31 phần 1)*
  Expected: Lệnh cuối `books` in nguyên trạng 8 dòng sách và `mã thoát 0`.
- Run: `node -e "const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process');const d=fs.mkdtempSync(path.join(os.tmpdir(),'lib-int-'));try{fs.cpSync('data',d,{recursive:true});const files=['books.json','readers.json','loans.json'];const before=files.map(f=>fs.readFileSync(path.join(d,f)));const r=spawnSync(process.execPath,['src/app.js','search','du','lieu'],{encoding:'utf8',env:{...process.env,APP_DATA:d,TODAY:'2026-12-18'}});process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');const changed=files.filter((f,i)=>!before[i].equals(fs.readFileSync(path.join(d,f))));if(changed.length){console.error('CHANGED: '+changed.join(', '));process.exitCode=1;}else{console.log('UNCHANGED: books.json, readers.json, loans.json');process.exitCode=r.status;}}finally{fs.rmSync(d,{recursive:true,force:true});}"` *(AC #31 phần 2)*
  Expected: In `S02 | ...`, `S04 | ...`, `UNCHANGED: books.json, readers.json, loans.json`, stderr rỗng, exit code `0`.
- Run: `node scripts/try.js search python` *(AC #32)*
  Expected: `Không có sách phù hợp` và `mã thoát 0`.
- Run: `node -e "const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process');const d=fs.mkdtempSync(path.join(os.tmpdir(),'lib-empty-'));try{fs.writeFileSync(path.join(d,'books.json'),'[]');fs.writeFileSync(path.join(d,'readers.json'),'[]');fs.writeFileSync(path.join(d,'loans.json'),'[]');const r=spawnSync(process.execPath,['src/app.js','search','mang'],{encoding:'utf8',env:{...process.env,APP_DATA:d,TODAY:'2026-12-18'}});process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');process.exitCode=r.status;}finally{fs.rmSync(d,{recursive:true,force:true});}"` *(AC #33)*
  Expected: `Không có sách phù hợp`, stderr rỗng, exit code `0`.
- Run: `node scripts/try.js search hung` *(AC #34)*
  Expected: `Không có sách phù hợp` và `mã thoát 0`.
- Run: `node scripts/try.js search S01` *(AC #35)*
  Expected: `Không có sách phù hợp` và `mã thoát 0`.
- Run: `node scripts/try.js search` *(AC #36)*
  Expected: `Cách dùng: node src/app.js search <từ khóa>` (stderr) và `mã thoát 1`.
- Run: `node scripts/try.js search "   "` *(AC #37)*
  Expected: `Cách dùng: node src/app.js search <từ khóa>` (stderr) và `mã thoát 1`.

**Commit message đề xuất:** `feat(library): implement search command and update usage`

---

### Task 6: Final Verification & Regression Testing

**Mục tiêu:** Thực hiện kiểm chứng hồi quy toàn diện trên toàn bộ AC #1–#37 của `docs/specs/library.md`, bộ contract tests (`npm test` 18/18), các trường hợp biên rủi ro cao bằng lệnh trực tiếp (không tạo file test mới), và xác nhận không có file bị cấm nào bị thay đổi trước khi dừng để người duyệt đọc diff.

**Files:**
- Không tạo hoặc chỉnh sửa bất kỳ file nào (đặc biệt **không** tạo hoặc sửa bất kỳ file nào trong `test/`).

**Interfaces:**
- Consumes: Task 1–5 (`src/helpers.js`, `src/app.js`); các tệp cố định `test/contract.test.js`, `scripts/try.js`, `data/`, `docs/specs/library.md`, `docs/contract.md`.
- Produces: Kết quả chạy xác minh toàn bộ AC #1–#37, `npm test` (18/18), các kiểm tra biên bổ sung và `git status` (không sinh artifact mã nguồn hay file test mới).

**Các bước thực hiện:**
1. Chạy `npm test` và xác nhận 18/18 ca trong `test/contract.test.js` pass, `0` fail.
2. Chạy lại toàn bộ các lệnh kiểm cho **AC #1–#37** (từ Task 1–5) theo đúng `docs/specs/library.md`, chạy từ thư mục gốc `submission/library/`, đối chiếu từng stdout/stderr và mã thoát.
3. Chạy các lệnh kiểm trực tiếp cho các trường hợp biên bổ sung (không tạo file mới trong `test/` hoặc bất kỳ thư mục nào của repo):
   - Thứ tự ưu tiên lỗi đồng thời của `borrow`.
   - Chuẩn hóa `Đ` in hoa trong `book.name` (fixture `APP_DATA` cô lập).
   - `overdue` khi hai phiếu cùng `due_date` (sắp theo mã phiếu, fixture `APP_DATA` cô lập) và khi `TODAY=2026-12-19` (`PM008` thành quá hạn 1 ngày).
   - `search ""` (chuỗi rỗng → báo lỗi `Cách dùng: node src/app.js search <từ khóa>`, mã thoát `1`).
   - `return PM008` khi `TODAY=2026-12-18` (đúng hạn, không in `(trễ ... ngày)`) và `return PM004 + books` (số bản còn của `S03` tăng từ `2/3` lên `3/3`).
4. Chạy `git status --short` để xác nhận **không** có thay đổi nào trong `test/`, `data/`, `docs/contract.md`, `docs/specs/library.md`, `package.json`, `AGENTS.md`, `src/store.js`, `src/dates.js`, `scripts/try.js` (chỉ có các file triển khai dự kiến `src/helpers.js`, `src/app.js` và tài liệu kế hoạch `docs/plans/library.md`).
5. **Dừng lại để người duyệt kiểm tra diff và quyết định commit (không tự commit).**

**Tiêu chí hoàn thành:**
- `npm test` pass **18/18** ca trong `test/contract.test.js`, exit code `0`.
- Toàn bộ **AC #1–#37** và các ca biên bổ sung khớp đúng đầu ra và mã thoát kỳ vọng.
- `git status --short` xác nhận không tạo/sửa file nào trong `test/` và không chạm vào các file bị cấm.

**Lệnh kiểm tra/test:**
- Run: `npm test`
  Expected: `18` pass, `0` fail trong `test/contract.test.js`, exit code `0`.
- Run: Toàn bộ lệnh kiểm AC #1–#37 liệt kê tại Task 1 (AC #1), Task 2 (AC #2–#13), Task 3 (AC #14–#20), Task 4 (AC #21–#22) và Task 5 (AC #23–#37)
  Expected: Từng lệnh khớp chính xác stdout/stderr và mã thoát đã ghi ở Task 1–5 và `docs/specs/library.md`.
- Run: `node scripts/try.js borrow S99 BD09`
  Expected: `Không có sách S99` (stderr) và `mã thoát 1` (lỗi sách kiểm trước lỗi bạn đọc).
- Run: `node scripts/try.js borrow S02 BD04`
  Expected: `BD04 có sách quá hạn, cần trả trước khi mượn` (stderr) và `mã thoát 1` (lỗi quá hạn kiểm trước lỗi hết bản).
- Run: `node scripts/try.js borrow S02 BD03`
  Expected: `BD03 đang mượn 3 cuốn, không mượn thêm được` (stderr) và `mã thoát 1` (lỗi đủ 3 cuốn kiểm trước lỗi hết bản).
- Run: `node scripts/try.js return PM008`
  Expected: `Đã trả phiếu PM008: S01 của BD05` (đúng hạn, không in `(trễ ... ngày)`) và `mã thoát 0`.
- Run: `node scripts/try.js return PM004 + books`
  Expected: Lệnh cuối `books` in 8 dòng với `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 3/3` và `mã thoát 0`.
- Run: `node -e "const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process');const d=fs.mkdtempSync(path.join(os.tmpdir(),'lib-D-'));try{fs.writeFileSync(path.join(d,'books.json'),JSON.stringify([{code:'S01',name:'Đồ thị cơ bản',author:'Nguyễn Văn A',copies:1}]));fs.writeFileSync(path.join(d,'readers.json'),'[]');fs.writeFileSync(path.join(d,'loans.json'),'[]');const env={...process.env,APP_DATA:d,TODAY:'2026-12-18'};for(const q of ['do thi','ĐO THI']){const r=spawnSync(process.execPath,['src/app.js','search',q],{encoding:'utf8',env});process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');if(r.status!==0)process.exitCode=r.status;}}finally{fs.rmSync(d,{recursive:true,force:true});}"`
  Expected: In 2 dòng giống nhau `S01 | Đồ thị cơ bản | Nguyễn Văn A | còn 1/1`, stderr rỗng, exit code `0`.
- Run: `node -e "const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process');const d=fs.mkdtempSync(path.join(os.tmpdir(),'lib-od-'));try{fs.writeFileSync(path.join(d,'books.json'),'[]');fs.writeFileSync(path.join(d,'readers.json'),'[]');fs.writeFileSync(path.join(d,'loans.json'),JSON.stringify([{code:'PM012',book:'S01',reader:'BD01',borrow_date:'2026-12-01',due_date:'2026-12-15',return_date:null},{code:'PM005',book:'S02',reader:'BD02',borrow_date:'2026-12-01',due_date:'2026-12-15',return_date:null}]));const r=spawnSync(process.execPath,['src/app.js','overdue'],{encoding:'utf8',env:{...process.env,APP_DATA:d,TODAY:'2026-12-18'}});process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');process.exitCode=r.status;}finally{fs.rmSync(d,{recursive:true,force:true});}"`
  Expected: Dòng 1 `PM005 | S02 | BD02 | hạn 15/12/2026 | trễ 3 ngày`, dòng 2 `PM012 | S01 | BD01 | hạn 15/12/2026 | trễ 3 ngày`, stderr rỗng, exit code `0`.
- Run: `node -e "const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process');const d=fs.mkdtempSync(path.join(os.tmpdir(),'lib-day-'));try{fs.cpSync('data',d,{recursive:true});const r=spawnSync(process.execPath,['src/app.js','overdue'],{encoding:'utf8',env:{...process.env,APP_DATA:d,TODAY:'2026-12-19'}});process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');process.exitCode=r.status;}finally{fs.rmSync(d,{recursive:true,force:true});}"`
  Expected: In 3 dòng (`PM003` trễ 9 ngày, `PM009` trễ 4 ngày, `PM008 | S01 | BD05 | hạn 18/12/2026 | trễ 1 ngày`), stderr rỗng, exit code `0`.
- Run: `node -e "const {spawnSync}=require('child_process');const r=spawnSync(process.execPath,['src/app.js','search',''],{encoding:'utf8',env:{...process.env,TODAY:'2026-12-18'}});process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');process.exitCode=r.status;"`
  Expected: `Cách dùng: node src/app.js search <từ khóa>` (stderr, stdout rỗng), exit code `1`.
- Run: `git status --short`
  Expected: Không có bất kỳ file nào bị tạo hoặc sửa trong `test/`, `data/`, `docs/contract.md`, `docs/specs/library.md`, `package.json`, `AGENTS.md`, `src/store.js`, `src/dates.js`, `scripts/try.js`.

**Commit message đề xuất:** Không áp dụng (Task 6 chỉ kiểm chứng, không sửa file).

---

## 2. Ma trận truy vết Spec (AC 1–37)

| AC | Nội dung | Task |
|---|---|---|
| AC #1 | `books` liệt kê đúng thứ tự và số bản còn | Task 1 (triển khai), Task 6 (kiểm chứng cuối) |
| AC #2–#13 | `borrow` hợp lệ, chuẩn hóa/trim mã, giảm bản còn, 6 lỗi & giữ dữ liệu | Task 2 (triển khai), Task 6 (kiểm chứng cuối) |
| AC #14–#20 | `return` đúng/trễ hạn, chuẩn hóa/trim mã, 3 lỗi | Task 3 (triển khai), Task 6 (kiểm chứng cuối) |
| AC #21–#22 | `overdue` sắp xếp hạn sớm trước & khi rỗng | Task 4 (triển khai), Task 6 (kiểm chứng cuối) |
| AC #23 | Lệnh lạ in `USAGE` 5 dòng có `search` | Task 5 (triển khai), Task 6 (kiểm chứng cuối) |
| AC #24–#28 | `search` không dấu/có dấu/hoa/nhiều từ/khoảng trắng/`đ` trong từ khóa | Task 5 (triển khai), Task 6 (kiểm chứng cuối) |
| AC #29 | `search` chuẩn hóa `đ` trong cả từ khóa và `book.name` (fixture cô lập) | Task 5 (triển khai), Task 6 (kiểm chứng cuối) |
| AC #30 | `search` dùng chung số bản còn sau `borrow` | Task 5 (triển khai), Task 6 (kiểm chứng cuối) |
| AC #31 | `search` không sửa `books.json`, `readers.json`, `loans.json` (byte-for-byte) | Task 5 (triển khai), Task 6 (kiểm chứng cuối) |
| AC #32–#35 | `search` không khớp, `books.json` rỗng (`[]`), không tìm `author`/`code` | Task 5 (triển khai), Task 6 (kiểm chứng cuối) |
| AC #36–#37 | `search` thiếu từ khóa hoặc chỉ khoảng trắng | Task 5 (triển khai), Task 6 (kiểm chứng cuối) |

---

## 3. Rủi ro & Điểm cần chú ý khi triển khai

1. **Thứ tự validation của `borrow`:** Phải kiểm tra đúng thứ tự 1 → 6 trước khi gọi `writeData('loans', loans)`. Tuyệt đối không dùng `reader.code` hoặc `book.code` trong câu lỗi `"Không có ..."` — phải dùng bản `trimmed` từ input người dùng.
2. **So sánh ngày biên (`TODAY`):** `due_date === today()` **chưa** quá hạn (`<`, không phải `<=`). Mọi phép cộng ngày/trễ hạn phải dùng `addDays`/`daysBetween`/`formatDate` trong `src/dates.js` (UTC) để không lệch múi giờ.
3. **Chuẩn hóa tiếng Việt & khoảng trắng trong `search`:**
   - Phải ghép các tham số sau `search` bằng 1 dấu cách `' '`, rồi `.trim().replace(/\s+/g, ' ')`.
   - Phải dùng regex Unicode flag `u` (`/\p{M}/gu`) sau `.normalize('NFD')` và chuyển `[đĐ]` → `'d'` (vì `đ`/`Đ` không tách dấu trong NFD).
   - So khớp chuỗi con liền mạch (`.includes(needle)`), không tách từ rời rạc.
   - Áp dụng `normalizeText` cho cả `book.name` và `query` (bao gồm gom khoảng trắng kép nếu fixture có).
4. **Sắp xếp `overdue`:** Khi so sánh `due_date` và `code` (`YYYY-MM-DD`, `PMxxx`), dùng so sánh chuỗi ASCII (`a.due_date < b.due_date ? -1 : a.due_date > b.due_date ? 1 : ...`) để ổn định trên mọi locale.
5. **UTF-8 trên Windows:** Các lệnh CLI có ký tự tiếng Việt (`MẠNG`, `đữ`, `đieu hanh`, `ĐO THI`) cần chạy trong terminal UTF-8; các lệnh `node -e` truyền đối số trực tiếp qua mảng `argv` của `spawnSync` để tránh lỗi escaping của shell.
6. **Cô lập dữ liệu kiểm thử:** Tất cả lệnh `node -e` (AC #29, #31, #33 và các ca biên ở Task 6) chạy từ thư mục gốc `submission/library/` và luôn dọn thư mục tạm trong `finally`. Không chạy trực tiếp `node src/app.js borrow/return` mà thiếu `APP_DATA` để tránh làm bẩn `data/`.
7. **Không tạo `loans` code sai khi dữ liệu trống:** `nextLoanCode([])` nên trả `PM001` thay vì `PM-Infinity`.
