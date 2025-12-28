let myLibrary = [];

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

function handleNewBook (e) {
    console.log('New book pressed');
    newBookModal.showModal();
}

function handleNewBookForm (e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const title = formData.get('title');
    const author = formData.get('author');
    const pages = formData.get('pages');
    const read = formData.get('read') ? true : false;
    const newBook = new Book(title, author, pages, read);
    addBookToLibrary(newBook);
    bookList.appendChild(createBookCard(newBook))
    e.target.reset();
    newBookModal.close();
}

function handleDeleteBook (book, card) {
    myLibrary = myLibrary.filter(b => b.id !== book.id);
    bookList.removeChild(card);
}

function handleReadClicked (book, btn) {
    myLibrary.map(curr => {
        if(curr === book) {
            curr.read = !book.read;
            btn.setAttribute('class', curr.read ? 'green' : 'red');
            btn.textContent = curr.read ? 'Read' : 'Unread';
        }
    });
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
    const btnDiv = document.createElement('div');
    const deleteBtn = document.createElement('button');
    const readBtn = document.createElement('button');

    card.classList.add('book-card');
    card.setAttribute('id', book.id);
    btnDiv.setAttribute('class', 'card-btns')
    


    title.textContent = `"${book.title}"`;
    author.textContent = book.author;
    pages.textContent = `${book.pages} pages`;
    deleteBtn.textContent = `Delete`;
    

    card.appendChild(title);
    card.appendChild(author);
    card.appendChild(pages);
    card.appendChild(btnDiv);
    btnDiv.appendChild(readBtn);
    btnDiv.appendChild(deleteBtn);

    readBtn.addEventListener('click', () => handleReadClicked(book, readBtn))
    deleteBtn.addEventListener('click', () => handleDeleteBook(book, card));
    
    readBtn.setAttribute('class', book.read ? 'green' : 'red')
    readBtn.textContent = book.read ? 'Read' : 'Unread';

    return card;
}

const bookList = document.getElementById('book-list');
const addNewBook = document.getElementById('new-book');
const newBookModal = document.getElementById('book-dialog');
const newBookForm = document.getElementById('add-book');
const cancelBtn = document.getElementById('cancel');


addNewBook.addEventListener('click', handleNewBook);
newBookForm.addEventListener('submit', handleNewBookForm);
cancelBtn.addEventListener('click', () => newBookModal.close());


myLibrary.map((book) => {
    bookList.appendChild(createBookCard(book));
})