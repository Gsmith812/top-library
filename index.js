const myLibrary = [];

function Book (title, author, pages, read) {
    id = crypto.randomUUID();
    title = this.title;
    author = this.author;
    pages = this.pages;
    read = this.read;
}

function addBookToLibrary (title, author, pages, read) {
    myLibrary.push(new Book(title, author, pages, read));
}