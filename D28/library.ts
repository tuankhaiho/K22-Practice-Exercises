type BookStatus = "available" | "borrowed";

interface Book {
  readonly id: number;
  title: string;
  author: string;
  status: BookStatus;
  year?: number;
}

interface EBook extends Book {
  fileSize: number;
}

type Member = {
  name: string;
  contact: {
    email: string;
    phone?: string;
  };
};

type BorrowRecord = readonly [bookId: number, memberName: string, days: number];

const ebook: EBook = {
  id: 4,
  title: "Clean Code",
  author: "Robert C. Martin",
  status: "available",
  year: 2008,
  fileSize: 5.2,
};

const books: Book[] = [
  {
    id: 1,
    title: "Dế Mèn phiêu lưu ký",
    author: "Tô Hoài",
    status: "available",
    year: 1941,
  },
  {
    id: 2,
    title: "Số đỏ",
    author: "Vũ Trọng Phụng",
    status: "available",
    year: 1936,
  },
  { id: 3, title: "Tắt đèn", author: "Ngô Tất Tố", status: "borrowed" },
  ebook,
];

const member: Member = {
  name: "Nguyễn Văn An",
  contact: { email: "an@example.com" },
};

const records: BorrowRecord[] = [];

function fail(message: string): never {
  throw new Error(message);
}

function addBooks(...newBooks: Book[]): void {
  const ids = new Set<number>(books.map((book) => book.id));
  for (const book of newBooks) {
    if (ids.has(book.id)) {
      fail(`Không thể thêm "${book.title}": id ${book.id} đã tồn tại.`);
    }
    ids.add(book.id);
  }
  books.push(...newBooks);
}

function findByTitle(keyword: string): Book[] {
  const normalized = keyword.toLowerCase();
  return books.filter((book) => book.title.toLowerCase().includes(normalized));
}

function formatBook(book: Book, prefix: string = "Sách"): string {
  return `${prefix}: ${book.title} (${book.author}) - ${book.status}`;
}

function borrowBook(bookId: number, member: Member, days: number = 7): boolean {
  const book = books.filter((item) => item.id === bookId)[0];
  if (!book || book.status !== "available") {
    return false;
  }
  book.status = "borrowed";
  records.push([bookId, member.name, days]);
  return true;
}

async function loadBooks(): Promise<Book[]> {
  return new Promise<Book[]>((resolve) => {
    setTimeout(() => resolve([...books]), 500);
  });
}

async function main(): Promise<void> {
  console.log("--- 1. Mượn cùng một sách hai lần ---");
  console.log("Lần 1:", borrowBook(1, member));
  console.log("Lần 2:", borrowBook(1, member));
  console.log("Phiếu mượn:", records);

  console.log("\n--- 2. Mượn sách không tồn tại ---");
  console.log("Kết quả:", borrowBook(999, member));

  console.log("\n--- 3. Tìm bằng chữ in hoa ---");
  findByTitle("DẾ MÈN").forEach((book) => console.log(formatBook(book)));

  console.log("\n--- 4. Thêm sách trùng id ---");
  try {
    addBooks({
      id: 1,
      title: "Lão Hạc",
      author: "Nam Cao",
      status: "available",
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.log("Lỗi:", message);
  }
  console.log("Chương trình vẫn chạy tiếp.");

  console.log("\n--- 5. Gán lại id  ---");
  // books[0].id = 100;

  console.log("\n--- Danh sách sách  ---");
  const loaded = await loadBooks();
  loaded.forEach((book) => console.log(formatBook(book)));
}

main();
