// Các hàm helper thuần dùng chung cho CLI quản lý thư viện sách.

function findByCode(items, rawCode) {
  const trimmed = String(rawCode ?? '').trim();
  const target = trimmed.toLowerCase();
  const item = trimmed
    ? items.find(entry => String(entry.code).trim().toLowerCase() === target)
    : undefined;
  return { trimmed, item };
}

function countAvailable(book, loans) {
  const borrowed = loans.filter(loan => loan.book === book.code && loan.return_date === null).length;
  return book.copies - borrowed;
}

function formatBookLine(book, loans) {
  return `${book.code} | ${book.name} | ${book.author} | còn ${countAvailable(book, loans)}/${book.copies}`;
}

function normalizeQuery(args) {
  return (args || []).join(' ').trim().replace(/\s+/g, ' ');
}

function normalizeText(text) {
  return String(text ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();
}

module.exports = {
  findByCode,
  countAvailable,
  formatBookLine,
  normalizeQuery,
  normalizeText,
};
