# AGENTS.md — Dự án `library`

## Lệnh
- `npm test` — chạy `node --test` trên `test/contract.test.js` (18 ca hợp đồng, chạy trên bản sao `data/` với `TODAY=2026-12-18`).
- `node scripts/try.js books` — chạy thử lệnh `books` trên bản sao `data/` (`TODAY` mặc định `2026-12-18`, in kèm `mã thoát N`).
- `node scripts/try.js borrow S03 BD05 + books` — chạy nối nhiều lệnh trên cùng một bản sao dữ liệu bằng dấu `+`.
- `node src/app.js <lệnh> [tham số]` — chạy trực tiếp ứng dụng (dùng `APP_DATA` và `TODAY` nếu được đặt).

## Cấu trúc thư mục
- `src/app.js` — điểm vào CLI, xuất `run(params)` trả về `{ code, lines, errors }` và `USAGE` (`Cách dùng:`).
- `src/store.js` — xuất `readData(name)` và `writeData(name, data)` đọc/ghi JSON qua `APP_DATA` hoặc `data/`.
- `src/dates.js` — xuất `today()`, `isDate()`, `addDays()`, `daysBetween()`, `formatDate()`, `weekday()` (tính toán ngày theo UTC).
- `data/` — dữ liệu thật của thư viện: `books.json`, `readers.json`, `loans.json`.
- `docs/contract.md` — hợp đồng chuẩn quy định lệnh, dữ liệu, đầu ra, câu lỗi và mã thoát.
- `scripts/try.js` — script chạy thử lệnh trên bản sao tạm của `data/`.
- `test/contract.test.js` — bộ test hợp đồng gồm 18 ca.
- `package.json` — cấu hình dự án Node CommonJS thuần (`scripts.test`).

## Quy ước code
- Dùng Node thuần, CommonJS (`require` / `module.exports`), không cài thêm gói ngoài.
- Mọi thao tác đọc/ghi dữ liệu phải gọi `readData` và `writeData` trong `src/store.js` để tôn trọng `APP_DATA`.
- Mọi thao tác lấy ngày hiện tại phải gọi `today()` và xử lý/định dạng ngày qua các hàm trong `src/dates.js` (lưu `YYYY-MM-DD`, hiển thị `dd/mm/yyyy` bằng `formatDate()`).
- Đầu ra và hành vi phải tuân thủ chính xác `docs/contract.md`: thành công in qua `console.log` với mã thoát `0`; lỗi người dùng in đúng một dòng qua `console.error` (không in `console.log`), mã thoát `1`, dữ liệu không đổi.
- Thiếu lệnh hoặc lệnh không tồn tại phải in khối `USAGE` (dòng đầu `Cách dùng:`) qua `console.error` với mã thoát `1`.
- Tra cứu mã sách, mã bạn đọc, mã phiếu theo dạng bỏ khoảng trắng hai đầu và không phân biệt hoa thường; đầu ra thành công dùng mã viết hoa trong dữ liệu, câu lỗi `"Không có ..."` giữ đúng phần mã người dùng gõ đã bỏ khoảng trắng hai đầu.

## Không được làm
- Không sửa trực tiếp các tệp dữ liệu trong `data/` (`books.json`, `readers.json`, `loans.json`).
- Không sửa `test/contract.test.js` và `docs/contract.md`.
- Không cài thêm npm package.
- Không tự thực hiện `git commit`.
- Không đọc/ghi trực tiếp `data/*.json` bằng `fs` bỏ qua `readData`/`writeData`, và không tự lấy ngày hệ thống bỏ qua `today()`.
