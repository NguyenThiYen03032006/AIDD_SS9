# Spec: Quản lý thư viện sách (`library`)

Người duyệt: Người thực hiện · Trạng thái: đã duyệt

## User story

- Là chị Ngọc (người phụ trách thư viện câu lạc bộ Đọc sách), mình muốn có chương trình CLI thực hiện đầy đủ 4 lệnh mượn, trả, xem danh sách sách, kiểm tra phiếu quá hạn theo `docs/contract.md` và thêm lệnh `search <từ khóa>` để tìm nhanh sách theo từ khóa trong tên sách kèm số bản còn lại, để quản lý mượn trả chính xác và trả lời ngay cho các bạn đọc khi cần tìm sách theo tên.

## Tiêu chí chấp nhận

Quy ước áp dụng chung:
- Bốn lệnh hợp đồng (`books`, `borrow`, `return`, `overdue`), cách dùng `readData`/`writeData`, `today()`/`formatDate()`, kênh `console.log`/`console.error` và mã thoát tuân thủ tuyệt đối `docs/contract.md`.
- Theo `docs/contract.md`, mã sách, mã bạn đọc và mã phiếu không phân biệt hoa thường và bỏ khoảng trắng hai đầu; kết quả thành công luôn in mã viết hoa theo dữ liệu, còn câu lỗi `"Không có ..."` giữ nguyên chữ hoa/thường người dùng gõ sau khi bỏ khoảng trắng hai đầu.
- Lệnh `search <từ khóa>` chỉ tìm trong trường `name` của `books.json` (không tìm trong `author` hoặc `code`), giữ nguyên cấu trúc `data/books.json`, ghép mọi tham số sau `search` thành một chuỗi, bỏ khoảng trắng hai đầu và gom khoảng trắng liên tiếp thành 1 khoảng trắng, chuẩn hóa cả từ khóa và `book.name` theo thứ tự: Unicode `NFD` → loại bỏ ký tự dấu kết hợp thuộc nhóm `\p{M}` → chuyển `đ`/`Đ` thành `d` → chuyển chữ thường, rồi so khớp chuỗi con liền mạch.
- Mỗi sách chỉ xuất hiện tối đa 1 lần theo đúng thứ tự trong `books.json`, tái sử dụng cùng logic tính số bản còn và định dạng dòng của lệnh `books`. Nếu `books.json` rỗng (`[]`) hoặc không có sách khớp, in `Không có sách phù hợp` (`console.log`), mã thoát `0`.

Danh sách tiêu chí kiểm thử (`node scripts/try.js` chạy trên bản sao `data/` với `TODAY=2026-12-18`; các ca fixture cô lập tự tạo thư mục tạm cho `APP_DATA` và không sửa `data/`):

1. **Lệnh `books` — liệt kê toàn bộ sách theo đúng thứ tự `books.json` và số bản còn**
   - Lệnh: `node scripts/try.js books`
   - Kết quả (`console.log`):
     ```text
     S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2
     S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1
     S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3
     S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2
     S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1
     S06 | Git cho người mới | Vũ Đức Anh | còn 1/2
     S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1
     S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2
     ```
   - Mã thoát: `0`

2. **Lệnh `borrow` — mượn sách hợp lệ (chuẩn hóa mã chữ thường) tạo phiếu mới và hạn trả +14 ngày**
   - Lệnh: `node scripts/try.js borrow s03 bd05`
   - Kết quả (`console.log`): `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`
   - Mã thoát: `0`

3. **Lệnh `borrow` — mã sách và mã bạn đọc không phân biệt hoa thường, bỏ khoảng trắng hai đầu**
   - Lệnh: `node scripts/try.js borrow "  s03  " "  bd05  "`
   - Kết quả (`console.log`): `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`
   - Mã thoát: `0`

4. **Lệnh `borrow` — sau khi mượn thành công, số bản còn của sách giảm 1**
   - Lệnh: `node scripts/try.js borrow S03 BD05 + books`
   - Kết quả (`console.log` của lệnh cuối `books`):
     ```text
     S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2
     S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1
     S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 1/3
     S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2
     S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1
     S06 | Git cho người mới | Vũ Đức Anh | còn 1/2
     S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1
     S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2
     ```
   - Mã thoát: `0`

5. **Lệnh `borrow` (lỗi) — thiếu tham số**
   - Lệnh: `node scripts/try.js borrow S01`
   - Kết quả (`console.error`, không in `console.log`): `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>`
   - Mã thoát: `1`

6. **Lệnh `borrow` (lỗi) — không có mã sách**
   - Lệnh: `node scripts/try.js borrow S99 BD01`
   - Kết quả (`console.error`, không in `console.log`): `Không có sách S99`
   - Mã thoát: `1`

7. **Lệnh `borrow` (lỗi) — không có mã sách, bỏ khoảng trắng hai đầu và giữ nguyên chữ hoa/thường người dùng gõ**
   - Lệnh: `node scripts/try.js borrow "  s99  " BD01`
   - Kết quả (`console.error`, không in `console.log`): `Không có sách s99`
   - Mã thoát: `1`

8. **Lệnh `borrow` (lỗi) — không có mã bạn đọc**
   - Lệnh: `node scripts/try.js borrow S01 BD09`
   - Kết quả (`console.error`, không in `console.log`): `Không có bạn đọc BD09`
   - Mã thoát: `1`

9. **Lệnh `borrow` (lỗi) — không có mã bạn đọc, bỏ khoảng trắng hai đầu và giữ nguyên chữ hoa/thường người dùng gõ**
   - Lệnh: `node scripts/try.js borrow S01 "  bD09  "`
   - Kết quả (`console.error`, không in `console.log`): `Không có bạn đọc bD09`
   - Mã thoát: `1`

10. **Lệnh `borrow` (lỗi) — bạn đọc đang có phiếu quá hạn**
    - Lệnh: `node scripts/try.js borrow S05 BD04`
    - Kết quả (`console.error`, không in `console.log`): `BD04 có sách quá hạn, cần trả trước khi mượn`
    - Mã thoát: `1`

11. **Lệnh `borrow` (lỗi) — bạn đọc đang giữ tối đa 3 cuốn chưa trả**
    - Lệnh: `node scripts/try.js borrow S03 BD03`
    - Kết quả (`console.error`, không in `console.log`): `BD03 đang mượn 3 cuốn, không mượn thêm được`
    - Mã thoát: `1`

12. **Lệnh `borrow` (lỗi) — sách đã hết bản**
    - Lệnh: `node scripts/try.js borrow S02 BD05`
    - Kết quả (`console.error`, không in `console.log`): `Sách S02 đã hết bản`
    - Mã thoát: `1`

13. **Lệnh `borrow` (lỗi) — báo lỗi thì dữ liệu giữ nguyên**
    - Lệnh: `node scripts/try.js borrow S02 BD05 + books`
    - Kết quả (`console.log` của lệnh cuối `books`):
      ```text
      S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2
      S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1
      S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3
      S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2
      S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1
      S06 | Git cho người mới | Vũ Đức Anh | còn 1/2
      S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1
      S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2
      ```
    - Mã thoát: `0`

14. **Lệnh `return` — trả sách đúng hạn**
    - Lệnh: `node scripts/try.js return PM004`
    - Kết quả (`console.log`): `Đã trả phiếu PM004: S03 của BD03`
    - Mã thoát: `0`

15. **Lệnh `return` — mã phiếu không phân biệt hoa thường, bỏ khoảng trắng hai đầu**
    - Lệnh: `node scripts/try.js return "  pm004  "`
    - Kết quả (`console.log`): `Đã trả phiếu PM004: S03 của BD03`
    - Mã thoát: `0`

16. **Lệnh `return` — trả sách trễ hạn (tính số ngày trễ từ `due_date` tới hôm nay)**
    - Lệnh: `node scripts/try.js return PM003`
    - Kết quả (`console.log`): `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)`
    - Mã thoát: `0`

17. **Lệnh `return` (lỗi) — thiếu mã phiếu**
    - Lệnh: `node scripts/try.js return`
    - Kết quả (`console.error`, không in `console.log`): `Cách dùng: node src/app.js return <mã phiếu>`
    - Mã thoát: `1`

18. **Lệnh `return` (lỗi) — không có mã phiếu**
    - Lệnh: `node scripts/try.js return PM999`
    - Kết quả (`console.error`, không in `console.log`): `Không có phiếu PM999`
    - Mã thoát: `1`

19. **Lệnh `return` (lỗi) — không có mã phiếu, bỏ khoảng trắng hai đầu và giữ nguyên chữ hoa/thường người dùng gõ**
    - Lệnh: `node scripts/try.js return "  pM999  "`
    - Kết quả (`console.error`, không in `console.log`): `Không có phiếu pM999`
    - Mã thoát: `1`

20. **Lệnh `return` (lỗi) — phiếu đã trả trước đó**
    - Lệnh: `node scripts/try.js return PM001`
    - Kết quả (`console.error`, không in `console.log`): `Phiếu PM001 đã trả ngày 02/12/2026`
    - Mã thoát: `1`

21. **Lệnh `overdue` — liệt kê phiếu quá hạn, hạn sớm trước**
    - Lệnh: `node scripts/try.js overdue`
    - Kết quả (`console.log`):
      ```text
      PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày
      PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày
      ```
    - Mã thoát: `0`

22. **Lệnh `overdue` — khi đã trả hết phiếu quá hạn**
    - Lệnh: `node scripts/try.js return PM003 + return PM009 + overdue`
    - Kết quả (`console.log` của lệnh cuối `overdue`): `Không có phiếu quá hạn`
    - Mã thoát: `0`

23. **Lệnh lạ (lỗi) — in khối `USAGE` có dòng `search`**
    - Lệnh: `node scripts/try.js delete-all`
    - Kết quả (`console.error`, không in `console.log`):
      ```text
      Cách dùng:
        node src/app.js books                           danh sách sách và số bản còn
        node src/app.js borrow <mã sách> <mã bạn đọc>   tạo phiếu mượn, hạn trả sau 14 ngày
        node src/app.js return <mã phiếu>               trả sách
        node src/app.js overdue                         phiếu quá hạn chưa trả
        node src/app.js search <từ khóa>                tìm sách theo từ khóa trong tên sách
      ```
    - Mã thoát: `1`

24. **Lệnh `search` — tìm bằng từ khóa không dấu, chữ thường**
    - Lệnh: `node scripts/try.js search mang`
    - Kết quả (`console.log`): `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`
    - Mã thoát: `0`

25. **Lệnh `search` — tìm bằng từ khóa có dấu và chữ hoa**
    - Lệnh: `node scripts/try.js search MẠNG`
    - Kết quả (`console.log`): `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`
    - Mã thoát: `0`

26. **Lệnh `search` — cụm từ nhiều từ không cần ngoặc kép, giữ thứ tự `books.json`, không trùng, hiển thị cả sách hết bản (`0/1`) và còn bản (`1/2`)**
    - Lệnh: `node scripts/try.js search du lieu`
    - Kết quả (`console.log`):
      ```text
      S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1
      S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2
      ```
    - Mã thoát: `0`

27. **Lệnh `search` — gom khoảng trắng liên tiếp và bỏ khoảng trắng hai đầu**
    - Lệnh: `node scripts/try.js search "  du   lieu  "`
    - Kết quả (`console.log`):
      ```text
      S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1
      S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2
      ```
    - Mã thoát: `0`

28. **Lệnh `search` — chuẩn hóa `đ`/`Đ` thành `d` và loại bỏ dấu kết hợp `\p{M}` trong từ khóa**
    - Lệnh: `node scripts/try.js search đữ`
    - Kết quả (`console.log`):
      ```text
      S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1
      S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2
      ```
    - Mã thoát: `0`

29. **Lệnh `search` — chuẩn hóa `đ` trong cả từ khóa và `book.name` (fixture `APP_DATA` cô lập, không sửa `data/`)**
    - Fixture cô lập (`TODAY=2026-12-18`, tạo thư mục tạm và gán vào `APP_DATA`):
      - `books.json`: `[{"code":"S01","name":"Hệ điều hành","author":"Nguyễn Văn A","copies":2}]`
      - `readers.json`: `[]`
      - `loans.json`: `[]`
    - Trường hợp (a) — từ khóa không dấu `dieu hanh` khớp `book.name` chứa `đ` (`Hệ điều hành`):
      - Lệnh: `node -e "const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process');const d=fs.mkdtempSync(path.join(os.tmpdir(),'lib-d-'));try{fs.writeFileSync(path.join(d,'books.json'),JSON.stringify([{code:'S01',name:'Hệ điều hành',author:'Nguyễn Văn A',copies:2}]));fs.writeFileSync(path.join(d,'readers.json'),'[]');fs.writeFileSync(path.join(d,'loans.json'),'[]');const r=spawnSync(process.execPath,['src/app.js','search','dieu hanh'],{encoding:'utf8',env:{...process.env,APP_DATA:d,TODAY:'2026-12-18'}});process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');process.exitCode=r.status;}finally{fs.rmSync(d,{recursive:true,force:true});}"`
      - Kết quả (`console.log`, không in `console.error`): `S01 | Hệ điều hành | Nguyễn Văn A | còn 2/2`
      - Mã thoát: `0`
    - Trường hợp (b) — từ khóa chứa `đ` (`đieu hanh`) khớp `book.name` chứa `đ` (`Hệ điều hành`):
      - Lệnh: `node -e "const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process');const d=fs.mkdtempSync(path.join(os.tmpdir(),'lib-d-'));try{fs.writeFileSync(path.join(d,'books.json'),JSON.stringify([{code:'S01',name:'Hệ điều hành',author:'Nguyễn Văn A',copies:2}]));fs.writeFileSync(path.join(d,'readers.json'),'[]');fs.writeFileSync(path.join(d,'loans.json'),'[]');const r=spawnSync(process.execPath,['src/app.js','search','đieu hanh'],{encoding:'utf8',env:{...process.env,APP_DATA:d,TODAY:'2026-12-18'}});process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');process.exitCode=r.status;}finally{fs.rmSync(d,{recursive:true,force:true});}"`
      - Kết quả (`console.log`, không in `console.error`): `S01 | Hệ điều hành | Nguyễn Văn A | còn 2/2`
      - Mã thoát: `0`

30. **Lệnh `search` — dùng chung logic số bản còn với `books` sau khi mượn sách**
    - Lệnh: `node scripts/try.js borrow S03 BD05 + search mang`
    - Kết quả (`console.log` của lệnh cuối `search mang`): `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 1/3`
    - Mã thoát: `0`

31. **Lệnh `search` — không làm thay đổi dữ liệu JSON (`books.json`, `readers.json`, `loans.json`)**
    - Kiểm tra danh sách sách qua `books` sau `search`:
      - Lệnh: `node scripts/try.js search du lieu + books`
      - Kết quả (`console.log` của lệnh cuối `books`):
        ```text
        S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2
        S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1
        S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3
        S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2
        S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1
        S06 | Git cho người mới | Vũ Đức Anh | còn 1/2
        S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1
        S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2
        ```
      - Mã thoát: `0`
    - So sánh nguyên vẹn nội dung từng byte của cả 3 tệp `books.json`, `readers.json` và `loans.json` trước và sau `search` (trên bản sao `APP_DATA` cô lập, không sửa `data/`):
      - Lệnh: `node -e "const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process');const d=fs.mkdtempSync(path.join(os.tmpdir(),'lib-int-'));try{fs.cpSync('data',d,{recursive:true});const files=['books.json','readers.json','loans.json'];const before=files.map(f=>fs.readFileSync(path.join(d,f)));const r=spawnSync(process.execPath,['src/app.js','search','du','lieu'],{encoding:'utf8',env:{...process.env,APP_DATA:d,TODAY:'2026-12-18'}});process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');const changed=files.filter((f,i)=>!before[i].equals(fs.readFileSync(path.join(d,f))));if(changed.length){console.error('CHANGED: '+changed.join(', '));process.exitCode=1;}else{console.log('UNCHANGED: books.json, readers.json, loans.json');process.exitCode=r.status;}}finally{fs.rmSync(d,{recursive:true,force:true});}"`
      - Kết quả (`console.log`, không in `console.error`):
        ```text
        S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1
        S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2
        UNCHANGED: books.json, readers.json, loans.json
        ```
      - Mã thoát: `0`

32. **Lệnh `search` — không tìm thấy sách phù hợp**
    - Lệnh: `node scripts/try.js search python`
    - Kết quả (`console.log`): `Không có sách phù hợp`
    - Mã thoát: `0`

33. **Lệnh `search` — khi `books.json` rỗng (`[]`) (fixture `APP_DATA` cô lập, không sửa `data/`)**
    - Fixture cô lập (`TODAY=2026-12-18`, tạo thư mục tạm và gán vào `APP_DATA`):
      - `books.json`: `[]`
      - `readers.json`: `[]`
      - `loans.json`: `[]`
    - Lệnh: `node -e "const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process');const d=fs.mkdtempSync(path.join(os.tmpdir(),'lib-empty-'));try{fs.writeFileSync(path.join(d,'books.json'),'[]');fs.writeFileSync(path.join(d,'readers.json'),'[]');fs.writeFileSync(path.join(d,'loans.json'),'[]');const r=spawnSync(process.execPath,['src/app.js','search','mang'],{encoding:'utf8',env:{...process.env,APP_DATA:d,TODAY:'2026-12-18'}});process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');process.exitCode=r.status;}finally{fs.rmSync(d,{recursive:true,force:true});}"`
    - Kết quả (`console.log`, không in `console.error`): `Không có sách phù hợp`
    - Mã thoát: `0`

34. **Lệnh `search` — không tìm trong trường `author`**
    - Lệnh: `node scripts/try.js search hung`
    - Kết quả (`console.log`): `Không có sách phù hợp`
    - Mã thoát: `0`

35. **Lệnh `search` — không tìm trong trường `code`**
    - Lệnh: `node scripts/try.js search S01`
    - Kết quả (`console.log`): `Không có sách phù hợp`
    - Mã thoát: `0`

36. **Lệnh `search` (lỗi) — thiếu từ khóa**
    - Lệnh: `node scripts/try.js search`
    - Kết quả (`console.error`, không in `console.log`): `Cách dùng: node src/app.js search <từ khóa>`
    - Mã thoát: `1`

37. **Lệnh `search` (lỗi) — từ khóa chỉ gồm khoảng trắng**
    - Lệnh: `node scripts/try.js search "   "`
    - Kết quả (`console.error`, không in `console.log`): `Cách dùng: node src/app.js search <từ khóa>`
    - Mã thoát: `1`

## Ngoài phạm vi

- Không sửa đổi dữ liệu gốc trong `data/`, `test/contract.test.js`, `docs/contract.md`, `package.json`.
- Không thêm trường `topic`, `tags` hoặc danh mục chủ đề mới vào `data/books.json`.
- Không tìm kiếm trên trường tác giả (`author`), mã sách (`code`), bạn đọc (`readers.json`) hay phiếu mượn (`loans.json`).
- Không hỗ trợ thêm/sửa/xóa sách, phân trang, sắp xếp tùy chỉnh hoặc tìm kiếm tách từ rời rạc (AND/OR).
