const allBooks = [
    {
        title: "Harry Potter",
        author: "J.K. Rowling",
        image: "https://covers.openlibrary.org/b/isbn/9780747532743-L.jpg",
        alreadyRead: true
    },
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        image: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg",
        alreadyRead: false
    }
];

const section = document.querySelector(".listBooks");

allBooks.forEach(book => {
    const div = document.createElement("div");

    const details = document.createElement("p");
    details.textContent = `${book.title} written by ${book.author}`;
    if (book.alreadyRead) {
        details.style.color = "red";
    }

    const img = document.createElement("img");
    img.src = book.image;
    img.style.width = "100px";

    div.appendChild(details);
    div.appendChild(img);
    section.appendChild(div);
});