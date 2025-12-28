const myLibrary = [];

function Book (title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary (book) {
    myLibrary.push(book);
}

const theHobbit = new Book('The Hobbit', 'J.R.R. Tolkien', 232, true);
const theHungerGames = new Book('The Hunger Games', 'Suzanne Collins', 753, false);
const fifthSeason = new Book('Fifth Season', 'N.K. Jemisin', 675, true);

addBookToLibrary(theHobbit);
addBookToLibrary(theHungerGames);
addBookToLibrary(fifthSeason);

function createBookCard(book) {
    const card = document.createElement('div');
    const title = document.createElement('h2');
    const author = document.createElement('p');
    const pages = document.createElement('p');
    const deleteBtn = document.createElement('button');

    card.classList.add('book-card');
    card.setAttribute('id', book.id);


    title.textContent = `"${book.title}"`;
    author.textContent = book.author;
    pages.textContent = `${book.pages} pages`;
    deleteBtn.textContent = `Delete`;

    card.appendChild(title);
    card.appendChild(author);
    card.appendChild(pages);
    card.appendChild(deleteBtn);

    return card;
}

const bookList = document.getElementById('book-list');

myLibrary.map((book) => {
    bookList.appendChild(createBookCard(book));
})