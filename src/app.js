// Thư viện câu lạc bộ đọc sách. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/contract.md.
const { readData, writeData } = require('./store');
const { today, addDays, daysBetween, formatDate } = require('./dates');
const { findByCode, countAvailable, formatBookLine, normalizeQuery, normalizeText } = require('./helpers');

const USAGE = [
  'Cách dùng:',
  '  node src/app.js books                           danh sách sách và số bản còn',
  '  node src/app.js borrow <mã sách> <mã bạn đọc>   tạo phiếu mượn, hạn trả sau 14 ngày',
  '  node src/app.js return <mã phiếu>               trả sách',
  '  node src/app.js overdue                         phiếu quá hạn chưa trả',
  '  node src/app.js search <từ khóa>                tìm sách theo từ khóa trong tên sách',
];

function nextLoanCode(loans) {
  let max = 0;
  for (const loan of loans) {
    const match = String(loan.code).trim().match(/^PM(\d+)$/i);
    if (match) {
      const num = Number(match[1]);
      if (num > max) max = num;
    }
  }
  return 'PM' + String(max + 1).padStart(3, '0');
}

function cmdBooks() {
  const books = readData('books');
  const loans = readData('loans');
  return { code: 0, lines: books.map(book => formatBookLine(book, loans)) };
}

function cmdBorrow(args) {
  const trimmedBook = String(args[0] ?? '').trim();
  const trimmedReader = String(args[1] ?? '').trim();
  if (!trimmedBook || !trimmedReader) {
    return { code: 1, errors: ['Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>'] };
  }

  const books = readData('books');
  const readers = readData('readers');
  const loans = readData('loans');

  const { item: book } = findByCode(books, trimmedBook);
  if (!book) {
    return { code: 1, errors: [`Không có sách ${trimmedBook}`] };
  }

  const { item: reader } = findByCode(readers, trimmedReader);
  if (!reader) {
    return { code: 1, errors: [`Không có bạn đọc ${trimmedReader}`] };
  }

  const currentDate = today();
  const readerOpenLoans = loans.filter(loan => loan.reader === reader.code && loan.return_date === null);
  if (readerOpenLoans.some(loan => loan.due_date < currentDate)) {
    return { code: 1, errors: [`${reader.code} có sách quá hạn, cần trả trước khi mượn`] };
  }

  if (readerOpenLoans.length >= 3) {
    return { code: 1, errors: [`${reader.code} đang mượn 3 cuốn, không mượn thêm được`] };
  }

  if (countAvailable(book, loans) <= 0) {
    return { code: 1, errors: [`Sách ${book.code} đã hết bản`] };
  }

  const code = nextLoanCode(loans);
  const dueDate = addDays(currentDate, 14);
  loans.push({
    code,
    book: book.code,
    reader: reader.code,
    borrow_date: currentDate,
    due_date: dueDate,
    return_date: null,
  });
  writeData('loans', loans);
  return { code: 0, lines: [`Đã tạo phiếu ${code}: ${book.code} cho ${reader.code}, hạn trả ${formatDate(dueDate)}`] };
}

function cmdReturn(args) {
  const trimmed = String(args[0] ?? '').trim();
  if (!trimmed) {
    return { code: 1, errors: ['Cách dùng: node src/app.js return <mã phiếu>'] };
  }

  const loans = readData('loans');
  const { item: loan } = findByCode(loans, trimmed);
  if (!loan) {
    return { code: 1, errors: [`Không có phiếu ${trimmed}`] };
  }

  if (loan.return_date !== null) {
    return { code: 1, errors: [`Phiếu ${loan.code} đã trả ngày ${formatDate(loan.return_date)}`] };
  }

  const currentDate = today();
  loan.return_date = currentDate;
  writeData('loans', loans);

  const late = daysBetween(loan.due_date, currentDate);
  const suffix = late > 0 ? ` (trễ ${late} ngày)` : '';
  return { code: 0, lines: [`Đã trả phiếu ${loan.code}: ${loan.book} của ${loan.reader}${suffix}`] };
}

function cmdOverdue() {
  const loans = readData('loans');
  const currentDate = today();
  const overdue = loans
    .filter(loan => loan.return_date === null && loan.due_date < currentDate)
    .sort((a, b) => {
      if (a.due_date !== b.due_date) return a.due_date < b.due_date ? -1 : 1;
      return a.code < b.code ? -1 : a.code > b.code ? 1 : 0;
    });

  if (overdue.length === 0) {
    return { code: 0, lines: ['Không có phiếu quá hạn'] };
  }

  return {
    code: 0,
    lines: overdue.map(loan => `${loan.code} | ${loan.book} | ${loan.reader} | hạn ${formatDate(loan.due_date)} | trễ ${daysBetween(loan.due_date, currentDate)} ngày`),
  };
}

function cmdSearch(args) {
  const query = normalizeQuery(args);
  if (!query) {
    return { code: 1, errors: ['Cách dùng: node src/app.js search <từ khóa>'] };
  }

  const needle = normalizeText(query);
  const books = readData('books');
  const loans = readData('loans');
  const matches = books.filter(book => normalizeText(book.name).includes(needle));
  if (matches.length === 0) {
    return { code: 0, lines: ['Không có sách phù hợp'] };
  }

  return { code: 0, lines: matches.map(book => formatBookLine(book, loans)) };
}

// Chạy một lệnh. params: mảng chữ sau "node src/app.js", ví dụ ['borrow', 'S03', 'BD05'].
// Trả { code: mã thoát, lines: các dòng in ra màn hình (console.log), errors: các dòng báo lỗi (console.error) }.
function run(params) {
  const [cmd, ...args] = params;
  switch (cmd) {
    case 'books':
      return cmdBooks();
    case 'borrow':
      return cmdBorrow(args);
    case 'return':
      return cmdReturn(args);
    case 'overdue':
      return cmdOverdue();
    case 'search':
      return cmdSearch(args);
    default:
      return { code: 1, errors: USAGE };
  }
}

if (require.main === module) {
  const result = run(process.argv.slice(2));
  if (result.lines) console.log(result.lines.join('\n'));
  if (result.errors) console.error(result.errors.join('\n'));
  process.exitCode = result.code;
}

module.exports = { run, USAGE };
