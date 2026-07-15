class Book {
  constructor(
    public isbn: string,
    public title: string,
    public author: string,
    public price: number
  ) {}
}

class Cart {
  private books: Book[] = [];

  constructor(public cartId: string) {}

  public addBook(book: Book): void {
    this.books.push(book);
  }

  public getTotalPrice(): number {
    return this.books.reduce((sum, book) => sum + book.price, 0);
  }

  public getInfo(): void {
    console.log("=== ใบเสร็จรับเงิน ===");
    console.log(`รหัสตะกร้า: ${this.cartId}`);
    console.log("รายการ:");
    console.log("");

    for (const book of this.books) {
      console.log(`- ${book.title} (${book.isbn}): ${book.price} บาท`);
      console.log("");
    }

    console.log(`ราคารวม: ${this.getTotalPrice()} บาท`);
  }
}

class Bookstore {
  private books: Book[] = [];

  constructor(public name: string) {}

  public addBook(book: Book): void {
    this.books.push(book);
  }

  public getBooks(): Book[] {
    return this.books;
  }
}

const b1 = new Book("978-0132350884", "Clean Code", "Robert C. Martin", 450);
const b2 = new Book("978-1234567890", "TypeScript Deep Dive", "Basarat Ali Syed", 320);

const bookstore = new Bookstore("Bookstore");
bookstore.addBook(b1);
bookstore.addBook(b2);

const cart = new Cart("C001");
cart.addBook(b1);
cart.addBook(b2);

cart.getInfo();